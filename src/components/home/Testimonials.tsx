"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

export default function Testimonials({ testimonials = [] }: { testimonials?: any[] }) {
  // Placeholder data if no dynamic data is passed
  const displayTestimonials = testimonials.length > 0 ? testimonials : [
    { _id: '1', studentName: 'Sarah Jenkins', review: 'Gieconnect transformed my preparation. The AI feedback on speaking was exactly what I needed to score an 8.0!', rating: 5, beforeScore: 6.5, afterScore: 8.0 },
    { _id: '2', studentName: 'Rahul Sharma', review: 'The mock exams are incredibly realistic. I felt so confident on the actual test day. Highly recommended.', rating: 5, beforeScore: 6.0, afterScore: 7.5 },
    { _id: '3', studentName: 'Maria Garcia', review: 'Learning in my native language helped me grasp the complex reading strategies much faster.', rating: 4, beforeScore: 5.5, afterScore: 7.0 },
    { _id: '4', studentName: 'Ahmed Hassan', review: 'The cinematic UI makes studying actually enjoyable. I looked forward to my practice sessions every day!', rating: 5, beforeScore: 6.5, afterScore: 8.5 }
  ];

  // Duplicate for infinite scroll effect
  const carouselItems = [...displayTestimonials, ...displayTestimonials];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-black mb-6 text-white tracking-tight">Student Success Stories</h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">See how Gieconnect has transformed lives and careers globally.</p>
        </motion.div>
      </div>

      {/* Netflix Style Infinite Carousel */}
      <div className="relative w-full overflow-hidden flex pb-12">
        {/* Gradient Fades for edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-20" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-20" />

        <motion.div 
          className="flex gap-6 px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          style={{ width: "fit-content" }}
        >
          {carouselItems.map((t, index) => (
            <div 
              key={`${t._id}-${index}`} 
              className="w-[350px] md:w-[450px] flex-shrink-0 bg-zinc-900/40 backdrop-blur-md border border-zinc-800 rounded-2xl p-8 hover:bg-zinc-800/60 hover:border-zinc-600 transition-all duration-300 relative group shadow-xl"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-zinc-800/50 group-hover:text-primary/20 transition-colors" />
              
              <div className="flex mb-6 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < t.rating ? 'text-primary fill-primary' : 'text-zinc-700'}`} />
                ))}
              </div>
              
              <p className="text-lg font-medium text-zinc-300 italic mb-8 relative z-10 line-clamp-4">
                "{t.review || t.text}"
              </p>
              
              <div className="flex items-center justify-between mt-auto relative z-10 border-t border-zinc-800 pt-6">
                <div className="flex items-center gap-4">
                  {t.avatar ? (
                    <img src={t.avatar} alt={t.studentName || t.name} className="w-12 h-12 rounded-full object-cover border-2 border-zinc-700" />
                  ) : (
                    <div className="w-12 h-12 bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-inner">
                      {(t.studentName || t.name).charAt(0)}
                    </div>
                  )}
                  <div>
                    <h4 className="font-bold text-white">{t.studentName || t.name}</h4>
                    <p className="text-sm text-primary font-medium">IELTS Achiever</p>
                  </div>
                </div>

                {t.beforeScore && t.afterScore && (
                  <div className="flex items-center gap-2 bg-zinc-950/80 px-3 py-1.5 rounded-lg border border-zinc-800">
                    <span className="text-zinc-500 font-bold text-sm">{t.beforeScore}</span>
                    <span className="text-zinc-700">→</span>
                    <span className="text-green-500 font-bold text-lg">{t.afterScore}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
