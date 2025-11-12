'use client';

import Image from "next/image";
import { formatDistanceToNow } from "date-fns";
import type { Ad } from "@/lib/types";

interface Props {
  ad: Ad;
}

export function AdCard({ ad }: Props) {
  const createdAt = formatDistanceToNow(new Date(ad.createdAt), {
    addSuffix: true,
  });

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50 animate-fade-in">
      {/* Gradient accent bar */}
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
      
      <header className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-indigo-50 to-purple-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700 border border-indigo-100">
              {ad.category}
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs font-medium text-slate-500">{ad.subCategory}</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">{ad.title}</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-1.5 text-sm font-bold text-white shadow-md">
            ${ad.price.toFixed(2)}
          </span>
        </div>
      </header>

      <p className="mt-4 text-sm leading-relaxed text-slate-600 line-clamp-3">{ad.generatedDescription ?? ad.description}</p>

      {ad.hashtags && ad.hashtags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {ad.hashtags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full bg-gradient-to-r from-slate-100 to-slate-50 px-3 py-1 text-xs font-medium text-slate-700 border border-slate-200 hover:border-indigo-300 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all cursor-default"
            >
              #{tag.replace("#", "")}
            </span>
          ))}
        </div>
      )}

      {ad.media && ad.media.length > 0 && (
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ad.media.map((media) =>
            media.type === "video" ? (
              <div key={media.url} className="relative overflow-hidden rounded-xl border-2 border-slate-200 shadow-md group/media">
                <video
                  controls
                  className="h-48 w-full object-cover transition-transform group-hover/media:scale-105"
                  src={media.url}
                />
              </div>
            ) : (
              <div
                key={media.url}
                className="relative h-48 w-full overflow-hidden rounded-xl border-2 border-slate-200 shadow-md group/media"
              >
                <Image
                  src={media.url}
                  alt={ad.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover/media:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {media.source === "ai-generated" && (
                  <span className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-lg">
                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    AI
                  </span>
                )}
              </div>
            )
          )}
        </div>
      )}

      <footer className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-semibold text-xs shadow-md">
            {(ad.user?.name ?? "A")[0].toUpperCase()}
          </div>
          <p className="text-xs font-medium text-slate-600">Posted by {ad.user?.name ?? "Anonymous"}</p>
        </div>
        <p className="text-xs text-slate-400">{createdAt}</p>
      </footer>
    </article>
  );
}

