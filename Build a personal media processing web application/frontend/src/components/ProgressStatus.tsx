"use client";

import React, { useEffect, useState } from 'react';
import { Download, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

export interface TaskStatus {
  task_id: string;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  progress: number;
  message: string;
  result_url?: string;
  error?: string;
}

interface ProgressStatusProps {
  taskId: string;
  onComplete?: () => void;
}

export default function ProgressStatus({ taskId, onComplete }: ProgressStatusProps) {
  const [status, setStatus] = useState<TaskStatus | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    const checkStatus = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
        const res = await fetch(`${apiUrl}/api/status/${taskId}`);
        if (!res.ok) throw new Error('Failed to fetch status');
        const data: TaskStatus = await res.json();
        
        setStatus(data);

        if (data.status === 'completed' || data.status === 'failed') {
          clearInterval(interval);
          if (data.status === 'completed' && onComplete) {
            onComplete();
          }
        }
      } catch (err) {
        console.error(err);
      }
    };

    // Initial check
    checkStatus();
    // Poll every 1 second
    interval = setInterval(checkStatus, 1000);

    return () => clearInterval(interval);
  }, [taskId, onComplete]);

  if (!status) {
    return (
      <div className="w-full glass-panel rounded-2xl p-6 flex items-center justify-center min-h-[120px] animate-pulse">
        <div className="flex items-center gap-3 text-slate-400">
          <Loader2 className="animate-spin" size={24} />
          <span>Connecting to worker...</span>
        </div>
      </div>
    );
  }

  const isComplete = status.status === 'completed';
  const isFailed = status.status === 'failed';
  const progressPercent = Math.round(status.progress || 0);

  return (
    <div className="w-full glass-panel rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {isComplete ? (
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-full">
              <CheckCircle2 size={24} />
            </div>
          ) : isFailed ? (
            <div className="p-2 bg-red-500/20 text-red-400 rounded-full">
              <AlertCircle size={24} />
            </div>
          ) : (
            <div className="p-2 bg-blue-500/20 text-blue-400 rounded-full">
              <Loader2 className="animate-spin" size={24} />
            </div>
          )}
          
          <div>
            <h3 className="font-semibold text-lg text-slate-100">
              {isComplete ? 'Processing Complete' : isFailed ? 'Processing Failed' : 'Processing Media'}
            </h3>
            <p className={`text-sm ${isFailed ? 'text-red-400' : 'text-slate-400'}`}>
              {status.message}
            </p>
          </div>
        </div>
        
        {!isComplete && !isFailed && (
          <div className="text-2xl font-bold font-mono text-blue-400">
            {progressPercent}%
          </div>
        )}
      </div>

      {!isComplete && !isFailed && (
        <div className="w-full h-2 bg-slate-800/50 rounded-full overflow-hidden mt-2">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      {isFailed && status.error && (
        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-300">
          Error details: {status.error}
        </div>
      )}

      {isComplete && status.result_url && (
        <div className="mt-6 flex justify-end animate-in fade-in zoom-in duration-500 delay-150">
          <a
            href={status.result_url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-medium px-6 py-3 rounded-xl transition-all active:scale-95 shadow-lg shadow-emerald-500/20 flex items-center gap-2"
          >
            <Download size={20} />
            Download Result
          </a>
        </div>
      )}
    </div>
  );
}
