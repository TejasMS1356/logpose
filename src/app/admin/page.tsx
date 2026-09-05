import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "LOG POSE Admin — Safe Haven verification",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="lp-ambient min-h-[100dvh]">
      <Header compact />

      <main className="lp-page-shell mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="lp-page-intro mb-7">
          <h1 className="text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
            Safe Haven verification
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Review applications, assign physical verification visits and approve
            the LOG POSE Safe Haven designation.
          </p>
          <p className="mt-2 text-xs text-zinc-600">
            This dashboard shows real application records only. No individual
            user activity is tracked or displayed anywhere in LOG POSE.
          </p>
        </div>

        <AdminDashboard />
      </main>
    </div>
  );
}
