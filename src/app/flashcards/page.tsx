"use client";

import { useState, useEffect, useCallback } from "react";
import BottomNav from "@/app/components/BottomNav";
import Header from "@/app/components/Header";
import { getStudySession, reviewCard, type CardState } from "@/app/lib/srs";
import { recordAnswer } from "@/app/lib/stats";
import { getVerbByName, PRONOUNS } from "@/app/lib/utils";
import type { Verb } from "@/app/data/verbs";

export default function FlashcardsPage() {
  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<CardState[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [rated, setRated] = useState(false);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [sessionStats, setSessionStats] = useState({ total: 0, good: 0 });

  useEffect(() => {
    setMounted(true);
    const cards = getStudySession(20);
    setSession(cards);
    if (cards.length === 0) {
      setSessionComplete(true);
    }
  }, []);

  const currentCard = session[currentIndex];
  const currentVerb: Verb | undefined = currentCard
    ? getVerbByName(currentCard.verbId)
    : undefined;

  const handleFlip = useCallback(() => {
    if (!rated) {
      setFlipped((f) => !f);
    }
  }, [rated]);

  const handleRate = useCallback(
    (quality: 0 | 1 | 2 | 3) => {
      if (!currentCard) return;

      reviewCard(currentCard.verbId, quality);
      recordAnswer(quality >= 2, quality);

      setRated(true);
      setSessionStats((prev) => ({
        total: prev.total + 1,
        good: quality >= 2 ? prev.good + 1 : prev.good,
      }));

      // Auto-advance after brief delay
      setTimeout(() => {
        if (currentIndex + 1 < session.length) {
          setCurrentIndex((i) => i + 1);
          setFlipped(false);
          setRated(false);
        } else {
          setSessionComplete(true);
        }
      }, 400);
    },
    [currentCard, currentIndex, session.length]
  );

  const restartSession = useCallback(() => {
    const cards = getStudySession(20);
    setSession(cards);
    setCurrentIndex(0);
    setFlipped(false);
    setRated(false);
    setSessionComplete(false);
    setSessionStats({ total: 0, good: 0 });
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div
          className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
          style={{
            borderColor: "var(--accent-primary)",
            borderTopColor: "transparent",
          }}
        />
      </div>
    );
  }

  // Session complete screen
  if (sessionComplete) {
    return (
      <main className="flex flex-col min-h-screen pb-nav max-w-[500px] mx-auto">
        <Header title="Flashcards" />
        <div className="flex-1 flex flex-col items-center justify-center px-5">
          <div className="slide-up text-center">
            {session.length === 0 ? (
              <>
                <div className="text-5xl mb-4">✨</div>
                <h2
                  className="text-xl font-bold mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  All caught up!
                </h2>
                <p
                  className="text-sm mb-8"
                  style={{ color: "var(--text-secondary)" }}
                >
                  No cards due for review. Come back later or try another mode.
                </p>
              </>
            ) : (
              <>
                <div className="text-5xl mb-4">🎉</div>
                <h2
                  className="text-xl font-bold mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  Session Complete!
                </h2>
                <p
                  className="text-sm mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  You reviewed {sessionStats.total} cards
                </p>

                {/* Score */}
                <div className="flex items-center justify-center gap-6 my-6">
                  <div className="text-center">
                    <p
                      className="text-3xl font-bold"
                      style={{ color: "var(--success)" }}
                    >
                      {sessionStats.good}
                    </p>
                    <p
                      className="text-[10px] uppercase tracking-wider mt-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Correct
                    </p>
                  </div>
                  <div
                    className="w-px h-10"
                    style={{ background: "var(--border-subtle)" }}
                  />
                  <div className="text-center">
                    <p
                      className="text-3xl font-bold"
                      style={{ color: "var(--error)" }}
                    >
                      {sessionStats.total - sessionStats.good}
                    </p>
                    <p
                      className="text-[10px] uppercase tracking-wider mt-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      To Review
                    </p>
                  </div>
                </div>
              </>
            )}

            <button
              onClick={restartSession}
              className="px-6 py-3 rounded-xl text-sm font-semibold transition-all active:scale-95"
              style={{
                background: "var(--accent-gradient)",
                color: "#fff",
              }}
            >
              {session.length === 0 ? "Practice Anyway" : "Study Again"}
            </button>
          </div>
        </div>
        <BottomNav />
      </main>
    );
  }

  if (!currentVerb) return null;

  const progress = (currentIndex + 1) / session.length;

  return (
    <main className="flex flex-col min-h-screen pb-nav max-w-[500px] mx-auto">
      <Header
        title="Flashcards"
        rightContent={
          <span
            className="text-xs font-medium"
            style={{ color: "var(--text-muted)" }}
          >
            {currentIndex + 1} / {session.length}
          </span>
        }
      />

      {/* Progress bar */}
      <div
        className="h-1 mx-5 mt-2 rounded-full overflow-hidden"
        style={{ background: "var(--bg-card)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${progress * 100}%`,
            background: "var(--accent-gradient)",
          }}
        />
      </div>

      {/* Card area */}
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-8">
        <div
          className="flip-card w-full cursor-pointer"
          onClick={handleFlip}
          style={{ minHeight: "340px" }}
        >
          <div className={`flip-card-inner ${flipped ? "flipped" : ""}`}>
            {/* Front */}
            <div className="flip-card-front">
              <div
                className="glass-card p-8 flex flex-col items-center justify-center text-center"
                style={{ minHeight: "340px" }}
              >
                <p
                  className="text-xs uppercase tracking-widest mb-4"
                  style={{ color: "var(--text-muted)" }}
                >
                  Tap to reveal conjugations
                </p>
                <h2
                  className="text-4xl font-bold mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {currentVerb.verb}
                </h2>
                <p
                  className="text-lg"
                  style={{ color: "var(--accent-secondary)" }}
                >
                  {currentVerb.meaning}
                </p>
              </div>
            </div>

            {/* Back */}
            <div className="flip-card-back">
              <div
                className="glass-card p-6 flex flex-col items-center justify-center"
                style={{ minHeight: "340px" }}
              >
                <h3
                  className="text-lg font-semibold mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {currentVerb.verb}
                </h3>
                <p
                  className="text-xs mb-5"
                  style={{ color: "var(--accent-secondary)" }}
                >
                  {currentVerb.meaning}
                </p>

                {/* Conjugation Grid */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 w-full max-w-xs">
                  {PRONOUNS.map((pronoun) => (
                    <div key={pronoun} className="flex items-center gap-2">
                      <span
                        className="text-xs font-medium w-10 text-right shrink-0"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {pronoun}
                      </span>
                      <span
                        className="text-sm font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {currentVerb.conjugation[pronoun]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rating buttons — shown when flipped */}
        {flipped && !rated && (
          <div className="flex gap-2 mt-6 w-full max-w-xs slide-up">
            {(
              [
                { q: 0, label: "Again", color: "var(--error)", bg: "var(--error-bg)" },
                { q: 1, label: "Hard", color: "var(--warning)", bg: "rgba(251,191,36,0.1)" },
                { q: 2, label: "Good", color: "var(--success)", bg: "var(--success-bg)" },
                { q: 3, label: "Easy", color: "var(--accent-primary)", bg: "rgba(129,120,255,0.1)" },
              ] as const
            ).map(({ q, label, color, bg }) => (
              <button
                key={q}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRate(q);
                }}
                className="flex-1 py-3 rounded-xl text-xs font-semibold transition-all active:scale-95"
                style={{ background: bg, color }}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </main>
  );
}
