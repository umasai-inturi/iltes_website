"use client";

import { motion } from "framer-motion";
import { UserPlus, PlayCircle, ClipboardList, Target, Award } from "lucide-react";

export default function HowItWorks({ steps = [] }: { steps?: any[] }) {
  // Fallbacks if CMS is empty
  const defaultSteps = [
    { title: 'Enroll', description: 'Sign up and choose your learning plan.', iconName: 'UserPlus' },
    { title: 'Start Learning', description: 'Access premium video lessons and materials.', iconName: 'PlayCircle' },
    { title: 'Practice Tests', description: 'Take module-specific tests for each skill.', iconName: 'ClipboardList' },
    { title: 'AI Evaluation', description: 'Get instant feedback and score estimation.', iconName: 'Target' },
    { title: 'Mock Exams', description: 'Simulate the real test environment.', iconName: 'ClipboardList' },
    { title: 'Get IELTS Score', description: 'Achieve your target band and get certified.', iconName: 'Award' },
  ];

  const displaySteps = steps.length > 0 ? steps : defaultSteps;

  const getIcon = (name: string) => {
    switch (name) {
      case 'UserPlus': return <UserPlus className="w-full h-full" />;
      case 'PlayCircle': return <PlayCircle className="w-full h-full" />;
      case 'ClipboardList': return <ClipboardList className="w-full h-full" />;
      case 'Target': return <Target className="w-full h-full" />;
      case 'Award': return <Award className="w-full h-full" />;
      default: return <Target className="w-full h-full" />;
    }
  };

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-black mb-6 text-white tracking-tight">How Gieconnect Works</h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">Your streamlined, cinematic path to IELTS success.</p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Animated Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-zinc-800 -translate-y-1/2 hidden lg:block rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-primary/50 via-primary to-primary/50"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
            {displaySteps.map((step, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Step Node */}
                <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-4 border-zinc-800 group-hover:border-primary transition-colors duration-300 z-10 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(229,9,20,0.4)]" />

                <div className={`bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-8 rounded-2xl relative z-20 hover:bg-zinc-800/80 hover:border-zinc-700 transition-all duration-300 shadow-xl ${index % 2 === 0 ? 'lg:-translate-y-8' : 'lg:translate-y-8'}`}>
                  <div className="text-6xl font-black text-zinc-800/50 absolute top-4 right-6 select-none group-hover:text-primary/10 transition-colors duration-300">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  
                  <div className="w-12 h-12 text-primary mb-6 drop-shadow-[0_0_10px_rgba(229,9,20,0.5)]">
                    {getIcon(step.iconName || defaultSteps[index % defaultSteps.length].iconName)}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
