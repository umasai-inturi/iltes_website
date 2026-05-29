import Link from 'next/link';

export default function CTABanner() {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-0" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to get your dream IELTS score?
          </h2>
          <p className="text-xl text-zinc-200 mb-8">
            Join thousands of students who have achieved their target band with Gieconnect's AI-powered platform.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/signup" 
              className="px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-zinc-100 transition shadow-xl"
            >
              Get Started for Free
            </Link>
            <Link 
              href="/courses" 
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
