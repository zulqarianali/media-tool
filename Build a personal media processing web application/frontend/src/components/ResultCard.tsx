"use client";

import React, { useState } from 'react';
import { Play, Clock, CheckCircle2 } from 'lucide-react';

interface ProcessingOption {
  id: string;
  name: string;
  description?: string;
}

export interface AnalyzeResponse {
  url: string;
  source_type: string;
  title: string;
  thumbnail?: string;
  duration?: number;
  available_options: ProcessingOption[];
}

interface ResultCardProps {
  data: AnalyzeResponse;
  onProcess: (options: string[]) => void;
  isProcessing: boolean;
}

export default function ResultCard({ data, onProcess, isProcessing }: ResultCardProps) {
  const [selectedOptions, setSelectedOptions] = useState<Set<string>>(new Set([data.available_options[0]?.id]));

  const toggleOption = (id: string) => {
    const next = new Set(selectedOptions);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedOptions(next);
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return 'Unknown duration';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full glass-panel rounded-2xl p-6 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row gap-6">
        {data.thumbnail && (
          <div className="w-full md:w-1/3 aspect-video md:aspect-square relative rounded-xl overflow-hidden shadow-lg border border-slate-700/50 flex-shrink-0 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={data.thumbnail} 
              alt={data.title}
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
               <span className="text-xs font-semibold px-2 py-1 bg-black/50 backdrop-blur-md rounded-md flex items-center gap-1">
                 <Clock size={12} /> {formatDuration(data.duration)}
               </span>
            </div>
          </div>
        )}
        
        <div className="flex-1 flex flex-col">
          <div className="mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-1 block">
              {data.source_type}
            </span>
            <h2 className="text-xl md:text-2xl font-semibold leading-tight line-clamp-2" title={data.title}>
              {data.title}
            </h2>
          </div>

          <div className="mt-4 flex-1">
            <h3 className="text-sm font-medium text-slate-300 mb-3">Processing Options</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.available_options.map((opt) => {
                const isSelected = selectedOptions.has(opt.id);
                return (
                  <button
                    key={opt.id}
                    onClick={() => toggleOption(opt.id)}
                    disabled={isProcessing}
                    className={`text-left p-3 rounded-xl border transition-all duration-200 flex items-start gap-3 ${
                      isSelected 
                        ? 'bg-blue-500/20 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]' 
                        : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-700/40'
                    }`}
                  >
                    <div className={`mt-0.5 rounded-full p-0.5 transition-colors ${isSelected ? 'text-blue-400' : 'text-slate-600'}`}>
                      <CheckCircle2 size={18} />
                    </div>
                    <div>
                      <div className={`text-sm font-medium ${isSelected ? 'text-blue-100' : 'text-slate-300'}`}>
                        {opt.name}
                      </div>
                      {opt.description && (
                        <div className="text-xs text-slate-500 mt-1 leading-relaxed">
                          {opt.description}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-700/50 flex items-center justify-between">
             <div className="text-sm text-slate-400">
               {selectedOptions.size} option{selectedOptions.size !== 1 ? 's' : ''} selected
             </div>
             <button
               onClick={() => onProcess(Array.from(selectedOptions))}
               disabled={selectedOptions.size === 0 || isProcessing}
               className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium px-6 py-2.5 rounded-xl transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-blue-500/20 flex items-center gap-2"
             >
               <Play size={18} />
               Start Processing
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
