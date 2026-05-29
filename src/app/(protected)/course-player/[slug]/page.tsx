import Link from "next/link";
import { PlayCircle, Lock, CheckCircle, FileText, ChevronLeft, HelpCircle } from "lucide-react";

export default async function CoursePlayerPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  
  // Dummy data for layout demonstration
  const modules = [
    {
      id: 1,
      title: "Module 1: Introduction to IELTS",
      lessons: [
        { id: 101, title: "What is IELTS?", duration: "05:20", type: "video", completed: true },
        { id: 102, title: "Scoring System Explained", duration: "08:15", type: "video", completed: true },
        { id: 103, title: "Exam Format Overview", duration: "10:45", type: "video", completed: false },
      ]
    },
    {
      id: 2,
      title: "Module 2: Listening Strategies",
      lessons: [
        { id: 201, title: "Listening Part 1 Basics", duration: "15:00", type: "video", completed: false },
        { id: 202, title: "Common Traps & Distractors", duration: "12:30", type: "video", completed: false },
        { id: 203, title: "Practice Test 1", duration: "30:00", type: "quiz", completed: false },
      ]
    },
    {
      id: 3,
      title: "Module 3: Reading Techniques",
      lessons: [
        { id: 301, title: "Skimming and Scanning", duration: "20:00", type: "video", locked: true },
        { id: 302, title: "True/False/Not Given", duration: "18:45", type: "video", locked: true },
      ]
    }
  ];

  return (
    <div className="h-screen bg-background flex flex-col pt-16">
      {/* Top Header */}
      <header className="h-14 border-b border-zinc-800 bg-zinc-950 px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-zinc-400 hover:text-white transition flex items-center gap-2 text-sm font-medium">
            <ChevronLeft className="h-4 w-4" /> Back to Dashboard
          </Link>
          <div className="h-4 w-[1px] bg-zinc-700 hidden sm:block"></div>
          <h1 className="text-sm font-bold truncate hidden sm:block">Master Full Stack IELTS Preparation</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs text-zinc-400">Your Progress</span>
            <span className="text-sm font-bold text-primary">15%</span>
          </div>
          <button className="bg-primary hover:bg-primary/90 text-white text-sm font-medium px-4 py-2 rounded-md transition">
            Leave Rating
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden flex-col lg:flex-row">
        {/* Main Video Area */}
        <div className="flex-1 overflow-y-auto bg-black flex flex-col">
          <div className="aspect-video bg-zinc-900 w-full flex items-center justify-center relative group">
            {/* Fake Video Player UI */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
              <div className="w-full h-1 bg-zinc-700 rounded-full mb-4 overflow-hidden">
                <div className="w-1/3 h-full bg-primary rounded-full"></div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <PlayCircle className="h-8 w-8 text-white cursor-pointer hover:text-primary transition" />
                  <span className="text-white text-sm font-medium">05:20 / 10:45</span>
                </div>
              </div>
            </div>
            <PlayCircle className="h-16 w-16 text-white/50" />
          </div>

          <div className="p-6 lg:p-8 max-w-4xl">
            <h2 className="text-2xl font-bold mb-4">Exam Format Overview</h2>
            
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-zinc-800">
              <div className="h-12 w-12 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=instructor`} alt="Instructor" />
              </div>
              <div>
                <p className="font-semibold">Dr. Sarah Jenkins</p>
                <p className="text-sm text-zinc-400">Former IELTS Examiner</p>
              </div>
            </div>

            <div className="prose prose-invert max-w-none">
              <h3>About this lesson</h3>
              <p>In this lesson, we will cover the entire structure of the IELTS exam. You will learn about the timing, the number of questions, and the scoring criteria for each of the four sections: Listening, Reading, Writing, and Speaking.</p>
              <ul>
                <li>Listening: 4 sections, 40 questions (30 minutes)</li>
                <li>Reading: 3 sections, 40 questions (60 minutes)</li>
                <li>Writing: 2 tasks (60 minutes)</li>
                <li>Speaking: 3 parts (11-14 minutes)</li>
              </ul>
            </div>
            
            <div className="mt-8 pt-8 border-t border-zinc-800">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" /> Resources
              </h3>
              <a href="#" className="flex items-center justify-between p-4 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition">
                <span className="text-sm font-medium">Exam_Format_Cheat_Sheet.pdf</span>
                <span className="text-xs text-primary font-medium">Download</span>
              </a>
            </div>
          </div>
        </div>

        {/* Sidebar Curriculum */}
        <div className="w-full lg:w-96 bg-zinc-950 border-l border-zinc-800 overflow-y-auto flex flex-col shrink-0">
          <div className="p-4 border-b border-zinc-800 sticky top-0 bg-zinc-950 z-10">
            <h3 className="font-bold">Course Content</h3>
          </div>
          
          <div className="flex-1">
            {modules.map((module) => (
              <div key={module.id} className="border-b border-zinc-800 last:border-0">
                <div className="p-4 bg-zinc-900/50 cursor-pointer hover:bg-zinc-900 transition flex justify-between items-center">
                  <h4 className="font-semibold text-sm">{module.title}</h4>
                  <span className="text-xs text-zinc-500">0 / {module.lessons.length}</span>
                </div>
                <div className="bg-zinc-950">
                  {module.lessons.map((lesson) => (
                    <div 
                      key={lesson.id} 
                      className={`p-4 pl-6 border-t border-zinc-800/50 flex items-start gap-3 transition-colors ${
                        lesson.id === 103 ? 'bg-primary/10 border-l-2 border-l-primary' : 'hover:bg-zinc-900 cursor-pointer'
                      }`}
                    >
                      <div className="mt-0.5">
                        {lesson.locked ? (
                          <Lock className="h-4 w-4 text-zinc-600" />
                        ) : lesson.completed ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : lesson.type === 'video' ? (
                          <PlayCircle className={`h-4 w-4 ${lesson.id === 103 ? 'text-primary' : 'text-zinc-400'}`} />
                        ) : (
                          <HelpCircle className="h-4 w-4 text-zinc-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm ${lesson.locked ? 'text-zinc-500' : lesson.id === 103 ? 'text-white font-medium' : 'text-zinc-300'}`}>
                          {lesson.title}
                        </p>
                        <p className="text-xs text-zinc-500 mt-1">{lesson.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
