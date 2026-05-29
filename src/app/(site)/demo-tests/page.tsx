import Link from "next/link";

const demoTests = [
  {
    title: 'Speaking Demo Test',
    description: 'Experience our AI-evaluated speaking environment. Speak into your microphone and get instant feedback.',
    icon: '🗣️',
    duration: '15 mins',
    difficulty: 'Intermediate',
    href: '/dashboard/speaking?demo=true',
    color: 'from-blue-900/40 to-blue-900/10',
    borderColor: 'group-hover:border-blue-500/50'
  },
  {
    title: 'Listening Demo Test',
    description: 'Test your listening comprehension with our dynamic audio player and interactive question format.',
    icon: '🎧',
    duration: '30 mins',
    difficulty: 'All Levels',
    href: '/dashboard/listening?demo=true',
    color: 'from-green-900/40 to-green-900/10',
    borderColor: 'group-hover:border-green-500/50'
  },
  {
    title: 'Reading Demo Test',
    description: 'Read complex passages and answer IELTS standard questions with our split-screen interface.',
    icon: '📖',
    duration: '60 mins',
    difficulty: 'Advanced',
    href: '/dashboard/reading?demo=true',
    color: 'from-yellow-900/40 to-yellow-900/10',
    borderColor: 'group-hover:border-yellow-500/50'
  },
  {
    title: 'Writing Demo Test',
    description: 'Practice Task 1 and Task 2 with our word counter, timer, and AI structural feedback.',
    icon: '✍️',
    duration: '60 mins',
    difficulty: 'Advanced',
    href: '/dashboard/writing?demo=true',
    color: 'from-purple-900/40 to-purple-900/10',
    borderColor: 'group-hover:border-purple-500/50'
  }
];

export default function DemoTestsPage() {
  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Try Our <span className="text-primary">Demo Tests</span>
          </h1>
          <p className="text-xl text-zinc-400">
            Get a taste of our premium test engines for free. Experience the interface, 
            time management tools, and AI feedback before committing to a full plan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {demoTests.map((test) => (
            <Link href={test.href} key={test.title} className="group">
              <div className={`bg-card border border-zinc-800 rounded-2xl p-8 transition-all duration-300 ${test.borderColor} hover:shadow-lg hover:shadow-zinc-900 bg-gradient-to-br ${test.color} h-full flex flex-col`}>
                <div className="text-5xl mb-6">{test.icon}</div>
                <h2 className="text-2xl font-bold mb-3 group-hover:text-white transition-colors">{test.title}</h2>
                <p className="text-zinc-400 mb-8 flex-grow">{test.description}</p>
                
                <div className="flex items-center justify-between border-t border-zinc-800 pt-6">
                  <div className="flex gap-4 text-sm font-medium text-zinc-400">
                    <span className="bg-zinc-900 px-3 py-1 rounded-full">{test.duration}</span>
                    <span className="bg-zinc-900 px-3 py-1 rounded-full">{test.difficulty}</span>
                  </div>
                  <span className="text-white font-bold group-hover:translate-x-1 transition-transform">
                    Start Test →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
