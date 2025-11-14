from fastapi import FastAPI, APIRouter, HTTPException, Header
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Waitlist Model for Early Access
class WaitlistSubmission(BaseModel):
    email: EmailStr

class WaitlistResponse(BaseModel):
    success: bool
    message: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Waitlist endpoint for early access email submission
@api_router.post("/waitlist", response_model=WaitlistResponse)
async def add_to_waitlist(submission: WaitlistSubmission):
    """
    Add an email to the waitlist collection.
    Validates email format and prevents duplicates.
    """
    try:
        # Check if email already exists
        existing_email = await db.waitlist.find_one({"email": submission.email})
        
        if existing_email:
            raise HTTPException(
                status_code=400,
                detail="This email is already registered for early access."
            )
        
        # Create document with email and timestamp
        waitlist_doc = {
            "email": submission.email,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "source": "early_access_modal"
        }
        
        # Insert into database
        await db.waitlist.insert_one(waitlist_doc)
        
        logger.info(f"New waitlist signup: {submission.email}")
        
        return WaitlistResponse(
            success=True,
            message="Successfully added to waitlist!"
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error adding to waitlist: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Failed to add email to waitlist. Please try again."
        )

# Simple API key authentication
def verify_admin_key(x_api_key: Optional[str] = Header(None)):
    """Verify admin API key from environment variable"""
    admin_key = os.environ.get('ADMIN_API_KEY')
    if not admin_key or x_api_key != admin_key:
        raise HTTPException(
            status_code=401,
            detail="Invalid or missing API key"
        )
    return True

# Get all waitlist emails (admin only)
@api_router.get("/waitlist")
async def get_waitlist(x_api_key: Optional[str] = Header(None)):
    """
    Get all waitlist emails - requires admin API key in x-api-key header.
    Usage: curl -H "x-api-key: your-secret-key" http://localhost:8000/api/waitlist
    """
    verify_admin_key(x_api_key)
    try:
        waitlist_entries = await db.waitlist.find({}, {"_id": 0}).to_list(1000)
        return {"emails": waitlist_entries}
    except Exception as e:
        logger.error(f"Error retrieving waitlist: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve waitlist."
        )

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()