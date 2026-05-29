"use client";

import { Play, Pause, Volume2 } from "lucide-react";
import { useState } from "react";

export default function ListeningTestPage() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Listening Mock Test</h1>
        <p className="text-zinc-400">Listen to the audio and answer the questions below.</p>
      </div>

      {/* Audio Player Sticky Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 sticky top-20 z-10 shadow-xl shadow-black/50">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition"
          >
            {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
          </button>
          
          <div className="flex-1">
            <div className="flex justify-between text-xs text-zinc-400 mb-2">
              <span>Section 1: Conversation</span>
              <span>12:05 / 30:00</span>
            </div>
            <div className="h-2 bg-zinc-800 rounded-full cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 left-0 h-full bg-primary w-[40%]"></div>
            </div>
          </div>
          
          <button className="text-zinc-400 hover:text-white transition">
            <Volume2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Questions Area */}
      <div className="bg-card border border-zinc-800 rounded-xl p-8 space-y-8">
        <div>
          <h3 className="font-bold text-lg mb-4">Questions 1-5</h3>
          <p className="text-zinc-400 italic mb-6">Complete the notes below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.</p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="font-bold w-6">1.</span>
              <span>Customer Name:</span>
              <input type="text" className="bg-zinc-900 border-b border-zinc-700 focus:border-primary outline-none px-2 py-1 w-48 text-white" />
            </div>
            <div className="flex items-center gap-4">
              <span className="font-bold w-6">2.</span>
              <span>Delivery Address:</span>
              <input type="text" className="bg-zinc-900 border-b border-zinc-700 focus:border-primary outline-none px-2 py-1 w-64 text-white" />
            </div>
          </div>
        </div>
        
        <div className="pt-6 border-t border-zinc-800 flex justify-end">
          <button className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-6 rounded-lg transition">
            Submit Section
          </button>
        </div>
      </div>
    </div>
  );
}
