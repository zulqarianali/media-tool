"use client";

import React, { useState } from 'react';
import UrlInput from '@/components/UrlInput';
import ResultCard, { AnalyzeResponse } from '@/components/ResultCard';
import ProgressStatus from '@/components/ProgressStatus';

export default function Home() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeData, setAnalyzeData] = useState<AnalyzeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);

  const handleAnalyze = async (url: string) => {
    setIsAnalyzing(true);
    setError(null);
    setAnalyzeData(null);
    setActiveTaskId(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const res = await fetch(`${apiUrl}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        throw new Error(errData?.detail || 'Failed to analyze URL');
      }

      const data = await res.json();
      setAnalyzeData(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleProcess = async (options: string[]) => {
    if (!analyzeData) return;
    
    setIsProcessing(true);
    setError(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const res = await fetch(`${apiUrl}/api/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: analyzeData.url,
          options,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to start processing');
      }

      const data = await res.json();
      setActiveTaskId(data.task_id);
    } catch (err: any) {
      setError(err.message || 'Failed to start processing task');
      setIsProcessing(false);
    }
  };

  const handleProcessComplete = () => {
    setIsProcessing(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <UrlInput onAnalyze={handleAnalyze} isLoading={isAnalyzing} />

      {error && (
        <div className="p-4 glass-panel border-red-500/30 bg-red-500/10 text-red-300 rounded-xl animate-in fade-in duration-300">
          {error}
        </div>
      )}

      {analyzeData && !activeTaskId && (
        <ResultCard 
          data={analyzeData} 
          onProcess={handleProcess} 
          isProcessing={isProcessing} 
        />
      )}

      {activeTaskId && (
        <ProgressStatus 
          taskId={activeTaskId} 
          onComplete={handleProcessComplete} 
        />
      )}
    </div>
  );
}
