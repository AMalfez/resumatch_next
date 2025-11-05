'use client'

import { FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-300/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2590b1]">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-foreground">ResuMatch</h1>
              <p className="text-xs text-neutral-500">AI Resume Optimizer</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Button variant="ghost" size="sm" className="text-sm font-medium">
              How it works
            </Button>
            <Button variant="ghost" size="sm" className="text-sm font-medium">
              Examples
            </Button>
            <Button size="sm" className="bg-[#2590b1] cursor-pointer hover:bg-[#2590b1]/90 text-white">
              Get Started
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;