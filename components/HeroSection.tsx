
'use client'
import { Sparkles, TrendingUp, Target } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-[#2590b1]/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-[#33909e]/5 blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex animate-fade-in-up">
            <Badge className="bg-[#2590b1]/10 text-[#2590b1] border-[#2590b1]/20 hover:bg-[#2590b1]/15 px-4 py-1.5 text-sm font-medium">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              AI-Powered Resume Optimization
            </Badge>
          </div>
          
          {/* Main heading */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Land Your Dream Job with a
            <span className="block mt-2 bg-linear-to-r from-[#2590b1] via-[#2590b1]-light to-[#33909e] bg-clip-text text-transparent">
              Perfect Resume Match
            </span>
          </h1>
          
          {/* Subheading */}
          <p className="mx-auto mb-8 max-w-2xl text-base sm:text-lg text-neutral-500 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Upload your resume and job description. Our AI analyzes both and provides tailored suggestions to make employers think: <span className="font-semibold text-neutral-700">"This is exactly who we need!"</span>
          </p>
          
          {/* Feature highlights */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card p-4 shadow-sm border border-neutral-300/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2590b1]/10">
                <Target className="h-5 w-5 text-[#2590b1]" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">ATS Optimized</p>
                <p className="text-xs text-neutral-500">Beat the bots</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card p-4 shadow-sm border border-neutral-300/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#33909e]/10">
                <TrendingUp className="h-5 w-5 text-[#33909e]" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">35% More Interviews</p>
                <p className="text-xs text-neutral-500">Proven results</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card p-4 shadow-sm border border-neutral-300/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2590b1]/10">
                <Sparkles className="h-5 w-5 text-[#2590b1]" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">AI-Powered</p>
                <p className="text-xs text-neutral-500">Smart analysis</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;