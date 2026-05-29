"use client";

import { BookOpen, Mic, Edit3, Target, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";

const stats = [
  { label: "Overall Progress", value: "45%", icon: Target, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Hours Learned", value: "12h 30m", icon: Clock, color: "text-green-500", bg: "bg-green-500/10" },
  { label: "Courses Enrolled", value: "3", icon: BookOpen, color: "text-purple-500", bg: "bg-purple-500/10" },
  { label: "Mock Tests Taken", value: "8", icon: Edit3, color: "text-orange-500", bg: "bg-orange-500/10" },
];

const recentActivity = [
  { title: "Speaking Practice 3", type: "Speaking Test", score: "Band 7.0", date: "2 hours ago", icon: Mic },
  { title: "Academic Reading Passage 1", type: "Reading Test", score: "80%", date: "Yesterday", icon: BookOpen },
  { title: "Task 2: Essay Writing", type: "Writing Task", score: "Pending", date: "2 days ago", icon: Edit3 },
];

export default function DashboardPage() {
  const { data: session } = useSession();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-zinc-400">Track your progress and continue learning.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-card border border-zinc-800 rounded-xl p-6 flex items-center gap-4 transition-transform hover:scale-105 duration-300">
            <div className={`p-3 rounded-lg ${stat.bg}`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm text-zinc-400">{stat.label}</p>
              <h3 className="text-2xl font-bold">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Continue Learning</h2>
            <Link href="/dashboard/courses" className="text-sm text-primary hover:underline flex items-center gap-1">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="bg-card border border-zinc-800 rounded-xl p-6 group cursor-pointer hover:border-zinc-700 transition-colors">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
              <div className="w-full md:w-48 h-32 bg-zinc-900 rounded-lg overflow-hidden relative border border-zinc-800">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                <div className="absolute bottom-3 left-3 z-20">
                  <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">IELTS Masterclass</span>
                </div>
              </div>
              <div className="flex-1 space-y-3">
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">Master Full Stack IELTS Preparation</h3>
                <p className="text-sm text-zinc-400">Next lesson: Speaking Part 2 Strategies</p>
                
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Progress</span>
                    <span>45%</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[45%] rounded-full"></div>
                  </div>
                </div>
              </div>
              <div>
                <Link 
                  href="/course-player/master-full-stack"
                  className="bg-white text-black hover:bg-zinc-200 font-bold py-2 px-6 rounded-lg transition whitespace-nowrap"
                >
                  Resume
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold">Recent Activity</h2>
          <div className="bg-card border border-zinc-800 rounded-xl p-6 space-y-6">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex gap-4 items-start pb-6 border-b border-zinc-800 last:border-0 last:pb-0">
                <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-800">
                  <activity.icon className="h-5 w-5 text-zinc-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{activity.title}</h4>
                  <div className="flex items-center gap-2 text-xs text-zinc-500 mt-1">
                    <span>{activity.type}</span>
                    <span>•</span>
                    <span>{activity.date}</span>
                  </div>
                  <div className="mt-2 text-xs font-medium px-2 py-1 bg-zinc-900 rounded inline-block text-zinc-300">
                    Score: {activity.score}
                  </div>
                </div>
              </div>
            ))}
            <Link href="/results" className="block text-center text-sm text-primary hover:underline pt-2">
              View full history
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
