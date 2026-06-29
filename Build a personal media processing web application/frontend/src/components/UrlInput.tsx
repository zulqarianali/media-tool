"use client";

import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface UrlInputProps {
  onAnalyze: (url: string) => Promise<void>;
  isLoading: boolean;
}

export default function UrlInput({ onAnalyze, isLoading }: UrlInputProps) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url.trim());
    }
  };

  return (
    <div className="w-full glass-panel rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-400 transition-colors">
          <Search size={20} />
        </div>
        <input
          type="url"
          required
          placeholder="Paste a media URL here (e.g., YouTube, Twitter, Instagram)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={isLoading}
          className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-4 pl-12 pr-32 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <button
          type="submit"
          disabled={isLoading || !url.trim()}
          className="absolute inset-y-2 right-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 rounded-lg transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center min-w-[100px]"
        >
          {isLoading ? <Loader2 size={20} className="animate-spin" /> : 'Analyze'}
        </button>
      </form>
    </div>
  );
}
