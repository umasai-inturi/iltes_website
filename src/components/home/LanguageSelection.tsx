"use client";

import { motion } from "framer-motion";

export default function LanguageSelection({ languages = [] }: { languages?: any[] }) {
  // Fallbacks in case CMS is not populated yet
  const displayLanguages = languages.length > 0 ? languages : [
    { name: 'Hindi', code: 'hi', description: 'Learn IELTS in Hindi', color: 'from-orange-500/20 to-transparent' },
    { name: 'Telugu', code: 'te', description: 'Learn IELTS in Telugu', color: 'from-blue-500/20 to-transparent' },
    { name: 'Urdu', code: 'ur', description: 'Learn IELTS in Urdu', color: 'from-green-500/20 to-transparent' },
    { name: 'English', code: 'en', description: 'Learn IELTS in English', color: 'from-purple-500/20 to-transparent' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-white">Choose Your Learning Language</h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">Master IELTS in the language you are most comfortable with.</p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
        >
          {displayLanguages.map((lang, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-8 rounded-2xl cursor-pointer transition-all duration-300 hover:border-zinc-700 hover:shadow-2xl hover:shadow-primary/5 group relative overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${lang.color || 'from-zinc-800/20 to-transparent'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="h-20 w-20 bg-zinc-800 rounded-full mb-6 flex items-center justify-center border border-zinc-700 group-hover:border-primary/50 transition-colors shadow-inner overflow-hidden">
                  {lang.image ? (
                    <img src={lang.image} alt={lang.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl font-black text-zinc-500 group-hover:text-white transition-colors">{lang.code.toUpperCase()}</span>
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors text-white">{lang.name}</h3>
                <p className="text-zinc-400 text-sm">{lang.description || `Prepare for your IELTS exam in ${lang.name}`}</p>
                
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Select Language <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
