"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mic, Headphones, BookOpen, Edit3, Award } from 'lucide-react';

export default function Categories({ categories = [] }: { categories?: any[] }) {
  // Fallbacks if CMS is empty
  const defaultCategories = [
    { title: 'Speaking', description: 'Master your pronunciation and fluency with AI feedback.', iconName: 'Mic', href: '/dashboard/speaking' },
    { title: 'Listening', description: 'Improve your comprehension with realistic audio scenarios.', iconName: 'Headphones', href: '/dashboard/listening' },
    { title: 'Reading', description: 'Learn speed reading techniques for complex passages.', iconName: 'BookOpen', href: '/dashboard/reading' },
    { title: 'Writing', description: 'Structure perfect essays with our grammar and vocabulary tools.', iconName: 'Edit3', href: '/dashboard/writing' },
    { title: 'Full Mock Exams', description: 'Experience the real IELTS environment with timed mock tests.', iconName: 'Award', href: '/mock-test' },
  ];

  const displayCategories = categories.length > 0 ? categories : defaultCategories;

  const getIcon = (name: string) => {
    switch (name) {
      case 'Mic': return <Mic className="w-full h-full" />;
      case 'Headphones': return <Headphones className="w-full h-full" />;
      case 'BookOpen': return <BookOpen className="w-full h-full" />;
      case 'Edit3': return <Edit3 className="w-full h-full" />;
      case 'Award': return <Award className="w-full h-full" />;
      default: return <Award className="w-full h-full" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <h2 className="text-3xl md:text-5xl font-black mb-4 border-l-4 border-primary pl-6 text-white tracking-tight">IELTS Categories</h2>
          <p className="text-zinc-400 pl-7 text-lg">Target specific skills or take comprehensive mock exams to guarantee your desired band score.</p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {displayCategories.map((category, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Link 
                href={category.href || `/dashboard/${category.title.toLowerCase().replace(" ", "-")}`}
                className="group block bg-zinc-900/40 backdrop-blur-md border border-zinc-800 rounded-2xl p-8 hover:bg-zinc-800/60 transition-all duration-300 relative overflow-hidden h-full shadow-lg hover:shadow-primary/10 hover:border-zinc-700"
              >
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col items-center text-center h-full">
                  <div className="h-16 w-16 mb-6 text-zinc-400 group-hover:text-primary transition-colors duration-300 transform group-hover:scale-110">
                    {category.image ? (
                      <img src={category.image} alt={category.title} className="w-full h-full object-contain" />
                    ) : (
                      getIcon(category.iconName || defaultCategories[idx % defaultCategories.length].iconName)
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{category.title}</h3>
                  <p className="text-zinc-400 mb-8 flex-grow text-sm leading-relaxed">{category.description}</p>
                  
                  <div className="text-primary font-bold flex items-center justify-center group-hover:translate-x-2 transition-transform duration-300 w-full mt-auto">
                    Start Learning 
                    <span className="ml-2">→</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
