'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { Home, Sparkles } from 'lucide-react';

export default function NotFound() {
  useEffect(() => {
    window.location.replace('/');
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-to-b from-[#fffcf7] via-[#fff4e3] to-[#ffe5c4]">
      <meta httpEquiv="refresh" content="0;url=/" />
      <script
        dangerouslySetInnerHTML={{
          __html: "if (typeof window !== 'undefined') { window.location.replace('/'); }",
        }}
      />
      <div className="max-w-md w-full rounded-3xl bg-white/95 border border-ink/10 shadow-xl p-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-saffron/10 border border-saffron/25 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-saffron mb-4">
          <Sparkles size={14} />
          <span>North Hindi Pandit</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-ink mb-3">
          Redirecting to Home Page...
        </h1>
        <p className="text-sm text-ink/75 leading-relaxed mb-6">
          This page could not be found. You are being redirected to the North Hindi Pandit Bangalore homepage automatically.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="cta-button cta-saffron text-sm px-6 py-3">
            <Home size={16} />
            <span>Go to Home Page</span>
          </Link>
          <Link href="/services/" className="cta-button cta-call text-sm px-6 py-3">
            <Sparkles size={16} />
            <span>View All Services</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
