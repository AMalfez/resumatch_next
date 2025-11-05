'use client'

import { useState, useRef } from 'react';
import { Upload, FileText, Briefcase, CheckCircle2, Loader2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export const UploadSection = ({
  uploadedResume,
  uploadedJobDescription,
  setUploadedResume,
  setUploadedJobDescription,
  onAnalyze,
  isAnalyzing
}:any) => {
  const resumeInputRef = useRef<HTMLInputElement>(null);
  const jobDescInputRef = useRef<HTMLInputElement>(null);

  const handleResumeUpload = (e:any) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size should be less than 5MB');
        return;
      }
      setUploadedResume(file);
      toast.success('Resume uploaded successfully!');
    }
  };

  const handleJobDescUpload = (e:any) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size should be less than 5MB');
        return;
      }
      setUploadedJobDescription(file);
      toast.success('Job description uploaded successfully!');
    }
  };

  const handleAnalyzeClick = () => {
    if (!uploadedResume) {
      toast.error('Please upload your resume first');
      return;
    }
    if (!uploadedJobDescription) {
      toast.error('Please upload the job description');
      return;
    }
    toast.success('Analyzing your resume...');
    onAnalyze();
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          {/* Section Header */}
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-3">
              Get Started in 3 Simple Steps
            </h2>
            <p className="text-base text-neutral-500">
              Upload your documents and let AI do the magic
            </p>
          </div>

          {/* Upload Cards */}
          <div className="grid gap-6 md:grid-cols-2 mb-8">
            {/* Resume Upload Card */}
            <Card className="group border-2 border-neutral-300 hover:border-[#2590b1]/50 transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <input
                  ref={resumeInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeUpload}
                  className="hidden"
                />
                
                <div className="flex flex-col items-center text-center">
                  <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 ${
                    uploadedResume 
                      ? 'bg-[#2590b1] text-white' 
                      : 'bg-[#2590b1]/10 text-[#2590b1] group-hover:bg-[#2590b1]/20'
                  }`}>
                    {uploadedResume ? (
                      <CheckCircle2 className="h-8 w-8" />
                    ) : (
                      <FileText className="h-8 w-8" />
                    )}
                  </div>
                  
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    Your Resume
                  </h3>
                  
                  {uploadedResume ? (
                    <div className="w-full">
                      <p className="text-sm text-neutral-500 mb-3 truncate max-w-full px-4">
                        {uploadedResume.name}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => resumeInputRef.current?.click()}
                        className="w-full"
                      >
                        Change File
                      </Button>
                    </div>
                  ) : (
                    <>
                      <p className="mb-4 text-sm text-neutral-500">
                        PDF, DOC, or DOCX (Max 5MB)
                      </p>
                      <Button
                        onClick={() => resumeInputRef.current?.click()}
                        className="w-full bg-[#2590b1] hover:bg-[#2590b1]/90 text-white"
                      >
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Resume
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Job Description Upload Card */}
            <Card className="group border-2 border-neutral-300 hover:border-[#33909e]/50 transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <input
                  ref={jobDescInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleJobDescUpload}
                  className="hidden"
                />
                
                <div className="flex flex-col items-center text-center">
                  <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 ${
                    uploadedJobDescription 
                      ? 'bg-[#33909e] text-white' 
                      : 'bg-[#33909e]/10 text-[#33909e] group-hover:bg-[#33909e]/20'
                  }`}>
                    {uploadedJobDescription ? (
                      <CheckCircle2 className="h-8 w-8" />
                    ) : (
                      <Briefcase className="h-8 w-8" />
                    )}
                  </div>
                  
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    Job Description
                  </h3>
                  
                  {uploadedJobDescription ? (
                    <div className="w-full">
                      <p className="text-sm text-neutral-500 mb-3 truncate max-w-full px-4">
                        {uploadedJobDescription.name}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => jobDescInputRef.current?.click()}
                        className="w-full"
                      >
                        Change File
                      </Button>
                    </div>
                  ) : (
                    <>
                      <p className="mb-4 text-sm text-neutral-500">
                        PDF, DOC, DOCX, or TXT (Max 5MB)
                      </p>
                      <Button
                        onClick={() => jobDescInputRef.current?.click()}
                        className="w-full bg-[#33909e] hover:bg-[#33909e]/90 text-white"
                      >
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Job Description
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Analyze Button */}
          <div className="flex justify-center">
            <Button
              onClick={handleAnalyzeClick}
              disabled={!uploadedResume || !uploadedJobDescription || isAnalyzing}
              size="lg"
              className="bg-linear-to-r from-[#2590b1] to-[#33909e] hover:from-[#2590b1]/90 hover:to-ac[#33909e]cent/90 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-5 w-5" />
                  Analyze Resume
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UploadSection;