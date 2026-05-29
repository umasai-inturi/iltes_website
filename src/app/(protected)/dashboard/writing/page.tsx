"use client";

import { useState } from "react";
import { Clock, CheckCircle } from "lucide-react";

export default function WritingTestPage() {
  const [text, setText] = useState("");
  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  return (
    <div className="max-w-6xl mx-auto space-y-8 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-bold mb-2">Writing Mock Test</h1>
          <p className="text-zinc-400">Task 2: Essay</p>
        </div>
        <div className="flex items-center gap-2 bg-red-500/10 text-red-500 border border-red-500/20 px-4 py-2 rounded-lg font-mono text-xl font-bold">
          <Clock className="h-5 w-5" /> 40:00
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-0">
        {/* Prompt Area */}
        <div className="bg-card border border-zinc-800 rounded-xl p-8 overflow-y-auto space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <h2 className="font-bold text-xl text-primary">Writing Task 2</h2>
            <span className="text-sm font-medium text-zinc-400">Min 250 words</span>
          </div>
          
          <div className="prose prose-invert max-w-none text-lg">
            <p className="font-bold italic">You should spend about 40 minutes on this task.</p>
            <p>Write about the following topic:</p>
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-lg my-6 border-l-4 border-l-primary">
              <p className="m-0 font-medium leading-relaxed">Some people believe that unpaid community service should be a compulsory part of high school programs (for example working for a charity, improving the neighborhood or teaching sports to younger children).</p>
              <p className="mt-4 m-0 font-medium">To what extent do you agree or disagree?</p>
            </div>
            <p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p>
            <p className="font-bold italic">Write at least 250 words.</p>
          </div>
        </div>

        {/* Writing Editor Area */}
        <div className="bg-card border border-zinc-800 rounded-xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-zinc-400">Word count:</span>
              <span className={`font-mono font-bold ${wordCount >= 250 ? "text-green-500" : "text-white"}`}>
                {wordCount}
              </span>
              {wordCount >= 250 && <CheckCircle className="h-4 w-4 text-green-500" />}
            </div>
          </div>
          
          <textarea 
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 w-full bg-zinc-950 p-6 text-white resize-none outline-none focus:ring-1 focus:ring-primary/50 transition leading-relaxed"
            placeholder="Type your essay here..."
          ></textarea>
          
          <div className="p-4 border-t border-zinc-800 shrink-0 flex justify-between items-center bg-zinc-900/50">
            <button className="text-zinc-400 hover:text-white transition font-medium">
              Save Draft
            </button>
            <button className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-8 rounded-lg transition">
              Submit Essay for AI Evaluation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
