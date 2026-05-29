"use client";

import { motion } from "framer-motion";
import { UserCheck, CreditCard, Laptop, GraduationCap, CheckCircle } from "lucide-react";

export default function EnrollmentProcess({ steps = [] }: { steps?: any[] }) {
  // Fallbacks if CMS is empty
  const defaultSteps = [
    { title: 'Create Account', description: 'Sign up with your email to get started.', iconName: 'UserCheck' },
    { title: 'Choose Plan', description: 'Select the IELTS plan that fits your goals.', iconName: 'CreditCard' },
    { title: 'Access Dashboard', description: 'Log in and explore your new learning hub.', iconName: 'Laptop' },
    { title: 'Start Journey', description: 'Begin your lessons and practice tests.', iconName: 'GraduationCap' },
  ];

  const displaySteps = steps.length > 0 ? steps : defaultSteps;

  const getIcon = (name: string) => {
    switch (name) {
      case 'UserCheck': return <UserCheck className="w-full h-full" />;
      case 'CreditCard': return <CreditCard className="w-full h-full" />;
      case 'Laptop': return <Laptop className="w-full h-full" />;
      case 'GraduationCap': return <GraduationCap className="w-full h-full" />;
      default: return <CheckCircle className="w-full h-full" />;
    }
  };

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-black mb-6 text-white tracking-tight">Simple Enrollment</h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">Get started in minutes and begin your IELTS preparation.</p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {displaySteps.map((step, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
              >
                <div className={`bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-8 rounded-2xl relative z-20 hover:bg-zinc-800/80 hover:border-zinc-700 transition-all duration-300 shadow-xl h-full flex flex-col items-center text-center`}>
                  <div className="text-5xl font-black text-zinc-800/50 absolute top-4 right-4 select-none group-hover:text-primary/10 transition-colors duration-300">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  
                  <div className="w-16 h-16 bg-zinc-950 rounded-full flex items-center justify-center border-2 border-zinc-800 group-hover:border-primary transition-colors duration-300 mb-6 relative z-10">
                    <div className="w-8 h-8 text-primary drop-shadow-[0_0_10px_rgba(229,9,20,0.5)]">
                      {getIcon(step.iconName || defaultSteps[index % defaultSteps.length].iconName)}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors relative z-10">{step.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed relative z-10">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
