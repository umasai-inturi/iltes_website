import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-zinc-900/50 z-0"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Empowering Your Global Journey
          </h1>
          <p className="text-xl text-zinc-400 leading-relaxed">
            Gieconnect was founded with a single mission: to make premium IELTS preparation accessible, engaging, and highly effective through cutting-edge technology and expert pedagogy.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-zinc-800 bg-zinc-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2">50k+</div>
              <div className="text-zinc-500 font-medium">Students Enrolled</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2">7.5+</div>
              <div className="text-zinc-500 font-medium">Average Band Score</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-primary mb-2">100+</div>
              <div className="text-zinc-500 font-medium">Mock Exams</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2">4</div>
              <div className="text-zinc-500 font-medium">Supported Languages</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Gieconnect?</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0">
                    <span className="text-xl">🤖</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">AI-Powered Evaluation</h3>
                    <p className="text-zinc-400">Get instant, accurate feedback on your writing and speaking tasks based on official IELTS marking criteria.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0">
                    <span className="text-xl">🎬</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Cinematic Learning Experience</h3>
                    <p className="text-zinc-400">Our distraction-free, dark-mode interface keeps you focused for longer study sessions without eye strain.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0">
                    <span className="text-xl">🌍</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Native Language Support</h3>
                    <p className="text-zinc-400">Learn complex concepts faster by viewing explanations in English, Hindi, Telugu, or Urdu.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 bg-zinc-900 aspect-square rounded-2xl border border-zinc-800 flex items-center justify-center">
               <span className="text-zinc-700 font-medium">Platform Interface Showcase</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Join the Gieconnect Family Today</h2>
          <Link href="/signup" className="inline-block bg-white text-primary font-bold px-8 py-4 rounded-lg hover:bg-zinc-100 transition shadow-xl text-lg">
            Start Your Journey
          </Link>
        </div>
      </section>
    </div>
  );
}
