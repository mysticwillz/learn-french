"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BottomNav from "@/app/components/BottomNav";
import ProgressRing from "@/app/components/ProgressRing";
import { getStats, getXPProgress, getAccuracy } from "@/app/lib/stats";
import { getDueCount, getTotalMastered, getTotalSeen } from "@/app/lib/srs";
import { verbs } from "@/app/data/verbs";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [stats, setStats] = useState(getStats());
  const [dueCount, setDueCount] = useState(0);
  const [mastered, setMastered] = useState(0);
  const [seen, setSeen] = useState(0);

  useEffect(() => {
    setMounted(true);
    setStats(getStats());
    setDueCount(getDueCount());
    setMastered(getTotalMastered());
    setSeen(getTotalSeen());
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: "var(--accent-primary)", borderTopColor: "transparent" }} />
      </div>
    );
  }

  const accuracy = getAccuracy();
  const xpProgress = getXPProgress();

  return (
    <main className="flex flex-col min-h-screen pb-nav max-w-[500px] mx-auto">
      {/* Header Section */}
      <div className="px-5 pt-12 pb-6">
        <div className="flex items-center justify-between mb-1">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              Conjugo
            </h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-secondary)" }}>
              Master French verbs
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Streak */}
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
              style={{ background: stats.streak > 0 ? "rgba(251, 191, 36, 0.12)" : "var(--bg-card)" }}
            >
              <span className="text-lg">{stats.streak > 0 ? "🔥" : "💤"}</span>
              <span
                className="text-sm font-semibold"
                style={{ color: stats.streak > 0 ? "var(--warning)" : "var(--text-muted)" }}
              >
                {stats.streak}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="px-5 mb-6">
        <div
          className="glass-card p-4 flex items-center gap-4"
        >
          {/* XP Ring */}
          <ProgressRing progress={xpProgress} size={64} strokeWidth={5}>
            <div className="text-center">
              <span className="text-xs font-bold" style={{ color: "var(--accent-primary)" }}>
                Lv{stats.level}
              </span>
            </div>
          </ProgressRing>

          {/* Stats */}
          <div className="flex-1 grid grid-cols-3 gap-2">
            <div className="text-center">
              <p className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                {stats.xp}
              </p>
              <p className="text-[10px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                XP
              </p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold" style={{ color: "var(--success)" }}>
                {accuracy}%
              </p>
              <p className="text-[10px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                Accuracy
              </p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold" style={{ color: "var(--accent-secondary)" }}>
                {mastered}
              </p>
              <p className="text-[10px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                Mastered
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-5 mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
            Verbs studied
          </span>
          <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
            {seen} / {verbs.length}
          </span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--bg-card)" }}>
          <div
            className="h-full rounded-full progress-fill"
            style={{
              width: `${(seen / verbs.length) * 100}%`,
              background: "var(--accent-gradient)",
            }}
          />
        </div>
      </div>

      {/* Mode Cards */}
      <div className="px-5 flex flex-col gap-3">
        <h2
          className="text-xs font-semibold uppercase tracking-widest mb-1"
          style={{ color: "var(--text-muted)" }}
        >
          Study Modes
        </h2>

        {/* Flashcards */}
        <Link href="/flashcards" className="block">
          <div className="glass-card p-5 flex items-center gap-4 group cursor-pointer">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "rgba(129, 120, 255, 0.12)" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M12 8v8" />
                <path d="M8 12h8" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                  Flashcards
                </h3>
                {dueCount > 0 && (
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                    style={{
                      background: "rgba(248, 113, 113, 0.15)",
                      color: "var(--error)",
                    }}
                  >
                    {dueCount} due
                  </span>
                )}
              </div>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                Spaced repetition — review &amp; memorize
              </p>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
        </Link>

        {/* Conjugation Challenge */}
        <Link href="/challenge" className="block">
          <div className="glass-card p-5 flex items-center gap-4 group cursor-pointer">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "rgba(52, 211, 153, 0.12)" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                Challenge
              </h3>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                Type the conjugation — active recall
              </p>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
        </Link>

        {/* Speed Blitz */}
        <Link href="/speed" className="block">
          <div className="glass-card p-5 flex items-center gap-4 group cursor-pointer">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: "rgba(251, 191, 36, 0.12)" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                Speed Blitz
              </h3>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                Timed quiz — build automaticity
              </p>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
        </Link>
      </div>

      {/* Today's tip */}
      <div className="px-5 mt-8 mb-6">
        <div
          className="rounded-2xl p-4"
          style={{
            background: "linear-gradient(135deg, rgba(129, 120, 255, 0.08) 0%, rgba(167, 139, 250, 0.05) 100%)",
            border: "1px solid rgba(129, 120, 255, 0.1)",
          }}
        >
          <p className="text-xs font-medium" style={{ color: "var(--accent-secondary)" }}>
            💡 Tip
          </p>
          <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Study a little every day. Spaced repetition works best with short, consistent sessions rather than long, infrequent ones.
          </p>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
