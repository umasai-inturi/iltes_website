import Link from "next/link";
import { Suspense } from "react";
import SignupForm from "./SignupForm";

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const resolvedParams = await searchParams;
  const plan = resolvedParams.plan || 'basic';
  
  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-20 px-4">
      <div className="bg-card border border-zinc-800 rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-2">Create Account</h1>
        <p className="text-zinc-400 text-center mb-8">
          Selected Plan: <span className="text-primary font-semibold capitalize">{plan}</span>
        </p>
        
        <Suspense fallback={<div className="text-center text-zinc-500 py-4">Loading form...</div>}>
          <SignupForm plan={plan} />
        </Suspense>
        
        <div className="mt-6 text-center text-zinc-400 text-sm">
          Already have an account? <Link href="/login" className="text-primary hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
