'use client';

export function LoadingOverlay({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/60 backdrop-blur-sm">
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-lg">
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 animate-ping rounded-full bg-slate-900" />
          <p className="text-sm font-medium text-slate-700">{message}</p>
        </div>
      </div>
    </div>
  );
}

