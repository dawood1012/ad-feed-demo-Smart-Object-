'use client';

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { AdCard } from "@/components/AdCard";
import { AdForm } from "@/components/AdForm";
import { LoadingOverlay } from "@/components/LoadingOverlay";

export default function HomePage() {
  const { user, ads, loading, refreshAds } = useAuth();

  return (
    <>
      {loading && <LoadingOverlay message="Preparing your experience..." />}

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 md:px-6">
          <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 backdrop-blur-sm p-8 shadow-xl md:p-12 animate-fade-in">
            {/* Decorative gradient background */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-indigo-200/50 to-purple-200/50 blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-gradient-to-br from-purple-200/50 to-pink-200/50 blur-3xl"></div>
            
            <div className="relative max-w-3xl space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-indigo-700 border border-indigo-200 shadow-sm">
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Full-stack demo
              </span>
              <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl lg:text-6xl bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent">
                Launch AI-enhanced ads and instantly push them to social feeds.
              </h1>
              <p className="text-base leading-relaxed text-slate-600 md:text-lg">
                Create polished ad campaigns with a single form. We generate
                compelling copy, a promotional banner, and push your content to
                WhatsApp and Meta integrations automatically.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 px-4 py-2 text-sm font-medium text-indigo-700 shadow-sm hover:shadow-md transition-shadow">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Email & Google Auth
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 px-4 py-2 text-sm font-medium text-purple-700 shadow-sm hover:shadow-md transition-shadow">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  AI-Generated Creatives
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-gradient-to-r from-pink-50 to-rose-50 px-4 py-2 text-sm font-medium text-pink-700 shadow-sm hover:shadow-md transition-shadow">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  Social Webhooks
                </span>
              </div>
            </div>
          </section>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                  Latest advertisements
                </h2>
                <button
                  type="button"
                  onClick={() => refreshAds()}
                  className="text-sm font-medium text-slate-500 hover:text-slate-700"
                >
                  Refresh
                </button>
              </div>

              {ads.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                  No ads yet. Be the first to publish a campaign.
                </div>
              ) : (
                <div className="space-y-5">
                  {ads.map((ad) => (
                    <AdCard key={ad._id} ad={ad} />
                  ))}
                </div>
              )}
            </section>

            <aside className="space-y-6">
              {user ? (
                <AdForm />
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Join the beta
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Sign up to create ads, generate copy with AI, and push to
                    social platforms.
                  </p>
                  <div className="mt-4 flex flex-col gap-3">
                    <Link
                      href="/register"
                      className="rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-slate-700"
                    >
                      Create an account
                    </Link>
                    <Link
                      href="/login"
                      className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700 hover:border-slate-300"
                    >
                      Log in
                    </Link>
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
                <h3 className="text-lg font-semibold">How it works</h3>
                <ol className="mt-4 space-y-3 text-sm text-slate-100">
                  <li>1. Authenticate with email or Google.</li>
                  <li>2. Upload media, set pricing, and submit your ad.</li>
                  <li>
                    3. We enhance the copy, design an image, and ship to social
                    webhooks.
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
