import Link from "next/link";

export default function SpeakingTestsPage() {
  return (
    <div className="min-h-screen bg-background p-8 pt-24 text-center">
      <h1 className="text-3xl font-bold mb-6">Speaking Mock Tests</h1>
      <p className="text-zinc-400 mb-8">This page is under construction. It will feature dynamic IELTS speaking mock tests powered by Sanity CMS.</p>
      <Link href="/" className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-6 rounded-lg transition">
        Back to Home
      </Link>
    </div>
  );
}
