import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ResultCard } from './components/ResultCard';
import { extractContactsFromUrl } from './services/gemini';
import { ExtractionResult } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleExtract = async (url: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await extractContactsFromUrl(url);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        <InputForm onExtract={handleExtract} isLoading={isLoading} />

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-red-900">Extraction Failed</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
          </div>
        )}

        {result && <ResultCard result={result} />}

        {!result && !isLoading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center text-slate-400 mt-12">
            <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
              <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">📧</span>
              </div>
              <h3 className="font-medium text-slate-700">Email Addresses</h3>
              <p className="text-sm mt-1">Find support and inquiry emails.</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
              <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">📞</span>
              </div>
              <h3 className="font-medium text-slate-700">Phone Numbers</h3>
              <p className="text-sm mt-1">Extract customer service lines.</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
              <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">🔗</span>
              </div>
              <h3 className="font-medium text-slate-700">Social Links</h3>
              <p className="text-sm mt-1">Discover verified social profiles.</p>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-4xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Contact Extractor AI. Information is sourced publicly via Google Search.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;