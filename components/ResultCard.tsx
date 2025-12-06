import React from 'react';
import ReactMarkdown from 'react-markdown';
import { ExtractionResult } from '../types';
import { Globe, Copy, Check } from 'lucide-react';

interface ResultCardProps {
  result: ExtractionResult;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Main Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h3 className="font-semibold text-slate-900">Extracted Information</h3>
          <button
            onClick={handleCopy}
            className="text-slate-500 hover:text-brand-600 transition-colors p-2 rounded-md hover:bg-brand-50"
            title="Copy to clipboard"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
        
        <div className="p-6 sm:p-8 prose prose-slate prose-brand max-w-none">
          <ReactMarkdown
            components={{
              h1: ({node, ...props}) => <h3 className="text-xl font-bold text-slate-900 mt-0 mb-4" {...props} />,
              h2: ({node, ...props}) => <h4 className="text-lg font-bold text-slate-800 mt-6 mb-3" {...props} />,
              h3: ({node, ...props}) => <h5 className="text-base font-bold text-slate-800 mt-4 mb-2" {...props} />,
              ul: ({node, ...props}) => <ul className="space-y-2 list-disc pl-5 text-slate-700" {...props} />,
              li: ({node, ...props}) => <li className="pl-1" {...props} />,
              a: ({node, ...props}) => <a className="text-brand-600 hover:text-brand-800 underline decoration-brand-200 hover:decoration-brand-800 underline-offset-2 transition-all" target="_blank" rel="noopener noreferrer" {...props} />,
              p: ({node, ...props}) => <p className="text-slate-600 leading-relaxed mb-4" {...props} />,
              strong: ({node, ...props}) => <strong className="font-semibold text-slate-900" {...props} />,
            }}
          >
            {result.rawText}
          </ReactMarkdown>
        </div>
      </div>

      {/* Sources Section */}
      {result.sources.length > 0 && (
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Sources & Verification</h4>
          <div className="grid gap-2 sm:grid-cols-2">
            {result.sources.map((source, index) => (
              <a
                key={index}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-slate-200 group"
              >
                <Globe className="w-4 h-4 text-slate-400 mt-0.5 group-hover:text-brand-500" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700 truncate group-hover:text-brand-700">
                    {source.title || new URL(source.uri).hostname}
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    {source.uri}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};