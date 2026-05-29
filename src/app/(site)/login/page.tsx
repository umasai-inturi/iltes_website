"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });
      
      if (!res?.error) {
        router.push(callbackUrl);
      } else {
        alert("Invalid credentials. For this demo, just enter any email and password.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-1">Email</label>
        <input 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary" 
          placeholder="you@example.com" 
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-1">Password</label>
        <input 
          type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary" 
          placeholder="••••••••" 
        />
      </div>
      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg transition mt-4 disabled:opacity-50"
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-20 px-4">
      <div className="bg-card border border-zinc-800 rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-6">Welcome Back</h1>
        <p className="text-zinc-400 text-center mb-8">Sign in to continue your IELTS journey.</p>
        
        <Suspense fallback={<div className="text-center text-zinc-500 py-4">Loading form...</div>}>
          <LoginForm />
        </Suspense>
        
        <div className="mt-6 text-center text-zinc-400 text-sm">
          Don't have an account? <Link href="/signup" className="text-primary hover:underline">Sign up</Link>
        </div>
      </div>
    </div>
  );
}
