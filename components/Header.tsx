import React from 'react';
import { ScanSearch, ExternalLink } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-brand-600 p-2 rounded-lg">
            <ScanSearch className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Contact<span className="text-brand-600">Extractor</span>
          </h1>
        </div>
        <a 
          href="https://ai.google.dev" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm font-medium text-slate-500 hover:text-brand-600 transition-colors flex items-center gap-1"
        >
          Powered by Gemini <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </header>
  );
};