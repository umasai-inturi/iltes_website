"use client";

import { Clock, HelpCircle } from "lucide-react";

export default function ReadingTestPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-bold mb-2">Reading Mock Test</h1>
          <p className="text-zinc-400">Passage 1: The History of Glassmaking</p>
        </div>
        <div className="flex items-center gap-2 bg-red-500/10 text-red-500 border border-red-500/20 px-4 py-2 rounded-lg font-mono text-xl font-bold">
          <Clock className="h-5 w-5" /> 59:45
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-0">
        {/* Reading Passage Area */}
        <div className="bg-card border border-zinc-800 rounded-xl p-8 overflow-y-auto prose prose-invert">
          <h2>The History of Glassmaking</h2>
          <p>Glass, which has been made since the time of the Mesopotamians and Egyptians, is little more than a mixture of sand, soda ash and limestone. When heated to about 1500 degrees Celsius this becomes a molten mass that hardens when slowly cooled.</p>
          <p>The first successful method for making clear, flat glass involved spinning. This method was very effective as the glass had not touched any surfaces between being soft and becoming hard, so it stayed perfectly unblemished, with a 'fire finish'.</p>
          <p>However, the process took a long time and was labor intensive. Nevertheless, demand for flat glass was very high and glassmakers across the world were looking for a method of making it continuously.</p>
          {/* Duplicate content to make it scrollable for demo */}
          <p>Glass, which has been made since the time of the Mesopotamians and Egyptians, is little more than a mixture of sand, soda ash and limestone. When heated to about 1500 degrees Celsius this becomes a molten mass that hardens when slowly cooled.</p>
          <p>The first successful method for making clear, flat glass involved spinning. This method was very effective as the glass had not touched any surfaces between being soft and becoming hard, so it stayed perfectly unblemished, with a 'fire finish'.</p>
        </div>

        {/* Questions Area */}
        <div className="bg-card border border-zinc-800 rounded-xl p-8 overflow-y-auto space-y-8">
          <div className="sticky top-0 bg-card z-10 pb-4 border-b border-zinc-800">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary" /> Questions 1-5
            </h3>
            <p className="text-sm text-zinc-400 mt-1">Do the following statements agree with the information given in Reading Passage 1?</p>
          </div>

          <div className="space-y-8">
            {[1, 2, 3].map((num) => (
              <div key={num} className="space-y-4">
                <p className="font-medium"><span className="font-bold mr-2">{num}.</span> The Mesopotamians were the first people to make glass.</p>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name={`q${num}`} className="text-primary accent-primary" /> TRUE
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name={`q${num}`} className="text-primary accent-primary" /> FALSE
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name={`q${num}`} className="text-primary accent-primary" /> NOT GIVEN
                  </label>
                </div>
              </div>
            ))}
          </div>
          
          <div className="pt-6 border-t border-zinc-800">
            <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg transition">
              Submit Answers & Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
