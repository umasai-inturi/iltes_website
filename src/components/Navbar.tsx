'use client';

import Link from 'next/link';
import { Menu, X, BookOpen, User } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-500" />
              <span className="font-bold text-xl tracking-tight text-zinc-900 dark:text-white">Gieconnect</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/courses" className="text-zinc-600 dark:text-zinc-300 hover:text-primary dark:hover:text-primary font-medium transition-colors">Courses</Link>
            <Link href="/demo-tests" className="text-zinc-600 dark:text-zinc-300 hover:text-primary dark:hover:text-primary font-medium transition-colors">Demo Tests</Link>
            <Link href="/pricing" className="text-zinc-600 dark:text-zinc-300 hover:text-primary dark:hover:text-primary font-medium transition-colors">Pricing</Link>
            <Link href="/about" className="text-zinc-600 dark:text-zinc-300 hover:text-primary dark:hover:text-primary font-medium transition-colors">About</Link>
            
            <div className="flex items-center gap-4 border-l border-zinc-200 dark:border-zinc-800 pl-8">
              <Link href="/login" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white font-medium transition-colors">
                Sign in
              </Link>
              <Link href="/signup" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full font-medium transition-all shadow-md hover:shadow-lg shadow-blue-500/20">
                Get Started
              </Link>
            </div>
          </div>
          
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/courses" className="block px-3 py-2 text-base font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-md">Courses</Link>
            <Link href="/demo-tests" className="block px-3 py-2 text-base font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-md">Demo Tests</Link>
            <Link href="/pricing" className="block px-3 py-2 text-base font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-md">Pricing</Link>
            <Link href="/about" className="block px-3 py-2 text-base font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-md">About</Link>
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 pb-2 mt-4">
              <Link href="/login" className="block px-3 py-2 text-base font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-md">Sign in</Link>
              <Link href="/signup" className="block px-3 py-2 text-base font-medium text-blue-600 dark:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md">Get Started</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
