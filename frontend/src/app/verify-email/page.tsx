'use client';

import { Suspense, startTransition, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { verifyEmail } from "@/lib/api";

function VerifyEmailContent() {
  const params = useSearchParams();
  const token = params.get("token");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState<string>(
    "Verifying your email address..."
  );

  useEffect(() => {
    if (!token) {
      startTransition(() => {
        setStatus("error");
        setMessage("Verification token is missing.");
      });
      return;
    }

    verifyEmail(token)
      .then(() => {
        startTransition(() => {
          setStatus("success");
          setMessage("Email verified! You can now log in.");
        });
      })
      .catch((error: unknown) => {
        startTransition(() => {
          setStatus("error");
          if (error instanceof Error) {
            setMessage(error.message);
          } else {
            setMessage("Verification failed. Token may be expired or invalid.");
          }
        });
      });
  }, [token]);

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-6 px-4 py-12 text-center">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">
          Email verification
        </h1>
        <p
          className={`mt-3 text-sm ${
            status === "success"
              ? "text-emerald-600"
              : status === "error"
              ? "text-rose-600"
              : "text-slate-500"
          }`}
        >
          {message}
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/login"
            className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Go to login
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-slate-300"
          >
            Back to feed
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">
          Preparing verification flow...
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}

