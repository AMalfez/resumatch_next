"use client";

import { useState } from "react";
import { X, Mail, Sparkles, Gift } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import axios from "axios";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

interface EarlyAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}
interface WaitlistRequest {
  email: string;
}

interface WaitlistResponse {
  success: boolean;
  [key: string]: any;
}

interface ApiErrorShape {
  detail?: string;
}

export const EarlyAccessModal = ({
  isOpen,
  onClose,
}: EarlyAccessModalProps) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      // Call the backend API to save email
      const response = await axios.post<WaitlistResponse>(`${API}/waitlist`, {
        email: email,
      } as WaitlistRequest);

      if (response.data.success) {
        setIsSubmitted(true);
        toast.success("Welcome to early access! Check your email.");

        // Reset and close after showing success
        setTimeout(() => {
          setIsSubmitted(false);
          setEmail("");
          onClose();
        }, 2500);
      }
    } catch (error: unknown) {
      console.error("Error submitting email:", error);

      // Narrow the unknown error to the shape we expect from axios
      const axiosErr = error as {
        response?: { status?: number; data?: ApiErrorShape };
      };

      // Handle specific error messages
      if (axiosErr.response?.status === 400) {
        toast.error(
          axiosErr.response.data?.detail || "This email is already registered."
        );
      } else {
        toast.error("Failed to submit. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white">
        {!isSubmitted ? (
          <>
            <DialogHeader>
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-[#2590b1] to-[#33909e]">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <DialogTitle className="text-center text-2xl font-bold">
                Coming Soon!
              </DialogTitle>
              <DialogDescription className="text-center text-base">
                The full edited resume feature is launching soon. Get early
                access and exclusive benefits!
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              {/* Benefits */}
              <div className="rounded-xl bg-muted/50 p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2590b1]/10">
                    <Gift className="h-4 w-4 text-[#2590b1]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      50% Early Access Discount
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Limited time offer for first users
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#33909e]/10">
                    <Sparkles className="h-4 w-4 text-[#33909e]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Priority Access
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Be among the first to use this feature
                    </p>
                  </div>
                </div>
              </div>

              {/* Email Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e: any) =>
                        setEmail(e.target.value)
                      }
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-linear-to-r from-[#2590b1] to-[#33909e] hover:from-[#2590b1]/90 hover:to-[#33909e]/90 text-white font-semibold"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Get Early Access"}
                </Button>
              </form>

              <p className="text-center text-xs text-muted-foreground">
                We'll notify you as soon as it's ready. No spam, promise!
              </p>
            </div>
          </>
        ) : (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#2590b1]/10">
              <Sparkles className="h-8 w-8 text-[#2590b1] animate-pulse" />
            </div>
            <h3 className="mb-2 text-xl font-bold text-foreground">
              You're on the list!
            </h3>
            <p className="text-sm text-muted-foreground">
              Check your email for confirmation and updates.
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default EarlyAccessModal;
