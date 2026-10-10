"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function AuditorPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState("");
  const [error, setError] = useState("");

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // basic validation
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      setError("Please enter a valid URL starting with http:// or https://");
      return;
    }

    setLoading(true);
    setError("");
    setReview("");

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to audit website");
      }

      setReview(data.review);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#8B7BCC] selection:text-white">
      <Navbar />
      
      <main className="max-w-5xl mx-auto pt-32 pb-24 px-6 md:px-12 relative z-10">
        
        {/* Background gradient decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-[#8B7BCC]/10 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6">
            <span className="text-sm font-medium tracking-wider text-[#c4c8d0] uppercase">
              AI-Powered Tool
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-medium tracking-tight mb-6">
            Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B7BCC] to-[#A99CE6]">Auditor</span>
          </h1>
          <p className="text-[#8e95a3] text-lg max-w-2xl mx-auto leading-relaxed">
            Ensure your website is production-ready. Enter a URL below to get a comprehensive, genuine review of UX, SEO, and content quality powered by Gemini AI.
          </p>
        </div>

        <form onSubmit={handleAudit} className="max-w-3xl mx-auto mb-16 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#8B7BCC]/50 to-[#A99CE6]/50 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
          
          <div className="relative flex flex-col md:flex-row gap-3 bg-[#0a0a0a] p-2 rounded-2xl border border-white/10 shadow-2xl">
            <input
              type="url"
              required
              placeholder="https://your-website.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 bg-transparent px-6 py-4 text-white text-lg focus:outline-none placeholder:text-gray-600"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-white text-black hover:bg-gray-200 font-medium px-8 py-4 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center min-w-[160px]"
            >
              {loading ? (
                <span className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  Auditing...
                </span>
              ) : (
                "Audit Website"
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="max-w-3xl mx-auto bg-red-500/10 border border-red-500/20 text-red-400 px-6 py-4 rounded-xl mb-12 flex items-start gap-3 backdrop-blur-sm animate-fade-in-up">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p>{error}</p>
          </div>
        )}

        {review && (
          <div className="max-w-4xl mx-auto bg-[#111111] border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl backdrop-blur-md animate-fade-in-up">
            <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
              <div className="w-12 h-12 rounded-full bg-[#8B7BCC]/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#8B7BCC]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-medium text-white tracking-tight">Audit Report</h2>
                <p className="text-[#8e95a3] text-sm mt-1">Generated by Gemini AI for {url}</p>
              </div>
            </div>
            
            <div className="prose prose-invert prose-p:text-gray-300 prose-headings:text-white prose-a:text-[#8B7BCC] hover:prose-a:text-[#A99CE6] max-w-none prose-li:text-gray-300 prose-strong:text-white">
              {/* Note: In a production app you'd parse the markdown properly using a library like react-markdown.
                  Here we use simple whitespace preservation as requested. */}
              <div className="whitespace-pre-wrap font-light leading-relaxed tracking-wide text-[15px]">
                {review}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
