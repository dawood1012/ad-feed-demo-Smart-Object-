'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { AdForm } from "@/components/AdForm";

export default function DashboardPage() {
  const { user, loading, ads } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm text-slate-500">Loading your dashboard...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm text-slate-500">
          Redirecting to the login page...
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">
          Creator dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your campaigns, share them to socials, and preview AI assets.
        </p>

        <div className="mt-6 grid gap-4 text-sm text-slate-600 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase text-slate-500">Account</p>
            <p className="mt-1 font-medium text-slate-900">{user.name}</p>
            <p>{user.email}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase text-slate-500">Status</p>
            <p className="mt-1 font-medium text-slate-900">
              {user.isVerified ? "Verified" : "Pending verification"}
            </p>
            <p>{ads.length} active ads</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase text-slate-500">Integrations</p>
            <p className="mt-1 font-medium text-slate-900">
              WhatsApp · Meta webhooks
            </p>
            <p>Auto-publish once an ad goes live.</p>
          </div>
        </div>
      </section>

      <AdForm />
    </div>
  );
}

