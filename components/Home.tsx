'use client'
import { useState } from 'react';
import EarlyAccessModal from '@/components/EarlyAccessModal';
import Header from './Header';
import HeroSection from './HeroSection';
import UploadSection from './UploadSection';
import SuggestionsSection from './SuggestionsSection';

export default function HomePage() {
  const [uploadedResume, setUploadedResume] = useState(null);
  const [uploadedJobDescription, setUploadedJobDescription] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showEarlyAccessModal, setShowEarlyAccessModal] = useState(false);

  const handleAnalyze = () => {
    if (!uploadedResume || !uploadedJobDescription) {
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate AI analysis with mock suggestions
    setTimeout(() => {
      const mockSuggestions:any = [
        {
          id: 1,
          category: 'Keywords',
          priority: 'high',
          title: 'Add Key Technical Skills',
          description: 'Include specific technologies mentioned in the job description: React, Node.js, AWS, Docker.',
          impact: 'Increases ATS match score by 35%',
          section: 'Skills'
        },
        {
          id: 2,
          category: 'Experience',
          priority: 'high',
          title: 'Quantify Your Achievements',
          description: 'Add metrics to your accomplishments. Instead of "Improved system performance", use "Improved system performance by 45%, reducing load time from 3s to 1.5s".',
          impact: 'Makes achievements 70% more compelling',
          section: 'Work Experience'
        },
        {
          id: 3,
          category: 'Format',
          priority: 'medium',
          title: 'Align Job Title Format',
          description: 'The job posting uses "Senior Software Engineer" - adjust your title to match this exact phrasing if applicable.',
          impact: 'Improves keyword matching',
          section: 'Professional Title'
        },
        {
          id: 4,
          category: 'Content',
          priority: 'high',
          title: 'Highlight Leadership Experience',
          description: 'The role requires team leadership. Emphasize your experience mentoring junior developers and leading cross-functional projects.',
          impact: 'Addresses key job requirement',
          section: 'Work Experience'
        },
        {
          id: 5,
          category: 'Keywords',
          priority: 'medium',
          title: 'Add Relevant Certifications',
          description: 'Job description mentions preference for AWS certifications. If you have any cloud certifications, make them prominent.',
          impact: 'Gives competitive advantage',
          section: 'Certifications'
        },
        {
          id: 6,
          category: 'Summary',
          priority: 'medium',
          title: 'Tailor Professional Summary',
          description: 'Rewrite your summary to mirror the job description\'s language about "building scalable solutions" and "driving innovation".',
          impact: 'Creates immediate relevance',
          section: 'Professional Summary'
        }
      ];
      
      setSuggestions(mockSuggestions);
      setIsAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#f5f7f9] via-[#eff4f6]/20 to-[#f5f7f9]">
      <Header />
      <main>
        <HeroSection />
        <UploadSection
          uploadedResume={uploadedResume}
          uploadedJobDescription={uploadedJobDescription}
          setUploadedResume={setUploadedResume}
          setUploadedJobDescription={setUploadedJobDescription}
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
        />
        {suggestions.length > 0 && (
          <SuggestionsSection
            suggestions={suggestions}
            onGetFullResume={() => setShowEarlyAccessModal(true)}
          />
        )}
      </main>
      
      <EarlyAccessModal 
        isOpen={showEarlyAccessModal}
        onClose={() => setShowEarlyAccessModal(false)}
      />
    </div>
  );
}