"use client";

import { useState } from "react";
import { Mic, Square, PlayCircle, Loader2 } from "lucide-react";

export default function SpeakingTestPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handleRecordToggle = () => {
    if (isRecording) {
      setIsRecording(false);
      setIsProcessing(true);
      setTimeout(() => setIsProcessing(false), 2000);
    } else {
      setIsRecording(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Speaking Mock Test</h1>
        <p className="text-zinc-400">Practice your speaking skills with AI-driven evaluation.</p>
      </div>

      <div className="bg-card border border-zinc-800 rounded-xl p-8 text-center">
        <h2 className="text-xl font-semibold mb-6 text-primary">Part 1: Introduction and Interview</h2>
        <p className="text-lg mb-8">"Let's talk about your hometown. Where is your hometown located?"</p>
        
        <div className="flex flex-col items-center justify-center gap-6">
          <button 
            onClick={handleRecordToggle}
            disabled={isProcessing}
            className={`h-24 w-24 rounded-full flex items-center justify-center transition-all ${
              isRecording 
                ? "bg-red-500/20 text-red-500 hover:bg-red-500/30 animate-pulse" 
                : "bg-primary text-white hover:bg-primary/90"
            }`}
          >
            {isProcessing ? (
              <Loader2 className="h-10 w-10 animate-spin" />
            ) : isRecording ? (
              <Square className="h-10 w-10 fill-current" />
            ) : (
              <Mic className="h-10 w-10" />
            )}
          </button>
          
          <div className="h-8">
            {isRecording && <p className="text-red-500 font-medium animate-pulse">Recording... 00:15 / 02:00</p>}
            {isProcessing && <p className="text-zinc-400">Analyzing speech...</p>}
            {!isRecording && !isProcessing && <p className="text-zinc-400">Click to start recording</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
