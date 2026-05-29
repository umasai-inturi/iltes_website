"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero({ data }: { data: any }) {
  // Fallback data if CMS is not populated yet
  const title = data?.title || "Master IELTS with Cinematic Learning";
  const subtitle = data?.subtitle || "Experience a revolutionary way to prepare for your IELTS exam. Expert-led courses, realistic mock exams, and AI-powered feedback in a premium, distraction-free environment.";
  const bgImage = data?.backgroundImage || "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=3270&auto=format&fit=crop";
  const cta1Text = data?.ctaText1 || "Start Learning";
  const cta1Link = data?.ctaLink1 || "/signup";
  const cta2Text = data?.ctaText2 || "Explore Courses";
  const cta2Link = data?.ctaLink2 || "/courses";

  return (
    <div className="relative min-h-[90vh] w-full bg-background flex items-center overflow-hidden">
      {/* Background Image & Cinematic Overlays */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image 
            src={bgImage}
            alt="Hero Background"
            fill
            className="object-cover object-center"
            priority
          />
        </motion.div>
        {/* Netflix style gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10" />
      </div>

      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-left mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-6 leading-tight drop-shadow-2xl">
            {title.split('IELTS').map((part: string, i: number, arr: string[]) => (
              <span key={i}>
                {part}
                {i !== arr.length - 1 && <span className="text-primary">IELTS</span>}
              </span>
            ))}
          </h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg md:text-xl text-zinc-300 max-w-2xl mb-10 drop-shadow-lg font-medium leading-relaxed"
          >
            {subtitle}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <Link 
              href={cta1Link} 
              className="px-8 py-4 bg-primary text-white font-bold rounded-md hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/30 text-lg flex items-center justify-center min-w-[200px]"
            >
              {cta1Text}
            </Link>
            <Link 
              href={cta2Link} 
              className="px-8 py-4 bg-zinc-800/80 text-white font-bold rounded-md hover:bg-zinc-700/80 hover:scale-105 active:scale-95 transition-all text-lg backdrop-blur-md flex items-center justify-center min-w-[200px] border border-zinc-700"
            >
              {cta2Text}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
