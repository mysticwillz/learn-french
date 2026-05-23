"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import BottomNav from "@/app/components/BottomNav";
import Header from "@/app/components/Header";
import ProgressRing from "@/app/components/ProgressRing";
import { recordAnswer } from "@/app/lib/stats";
import { reviewCard } from "@/app/lib/srs";
import { getRandomVerb, getRandomPronoun, generateDistractors, shuffleArray } from "@/app/lib/utils";
import type { Verb, Pronoun } from "@/app/data/verbs";

interface Question {
  verb: Verb;
  pronoun: Pronoun;
  correctAnswer: string;
  options: string[];
}

const TOTAL = 20;
const TIMER_SECONDS = 10;

function makeQuestion(): Question {
  const verb = getRandomVerb();
  const pronoun = getRandomPronoun();
  const correct = verb.conjugation[pronoun];
  const distractors = generateDistractors(verb, pronoun, 3);
  return { verb, pronoun, correctAnswer: correct, options: shuffleArray([correct, ...distractors]) };
}

export default function SpeedPage() {
  const [mounted, setMounted] = useState(false);
  const [question, setQuestion] = useState<Question | null>(null);
  const [qNum, setQNum] = useState(1);
  const [totalScore, setTotalScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | "timeout" | null>(null);
  const [done, setDone] = useState(false);
  const [scorePop, setScorePop] = useState(false);
  const [stats, setStats] = useState({ correct: 0, wrong: 0 });
  const timerRef = useRef<ReturnType<typeof setInterval>>(null);

  useEffect(() => {
    setMounted(true);
    setQuestion(makeQuestion());
  }, []);

  // Timer
  useEffect(() => {
    if (!mounted || done || feedback) return;
    setTimeLeft(TIMER_SECONDS);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          setFeedback("timeout");
          setStats((p) => ({ ...p, wrong: p.wrong + 1 }));
          setStreak(0);
          setMultiplier(1);
          if (question) {
            recordAnswer(false);
            reviewCard(question.verb.verb, 0);
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [mounted, question, done, feedback]);

  // Auto-advance after feedback
  useEffect(() => {
    if (!feedback) return;
    const delay = feedback === "correct" ? 600 : 1500;
    const t = setTimeout(() => {
      if (qNum >= TOTAL) { setDone(true); return; }
      setQuestion(makeQuestion());
      setQNum((n) => n + 1);
      setSelected(null);
      setFeedback(null);
    }, delay);
    return () => clearTimeout(t);
  }, [feedback, qNum]);

  const handleSelect = useCallback((opt: string) => {
    if (feedback || !question) return;
    if (timerRef.current) clearInterval(timerRef.current);
    setSelected(opt);
    const isCorrect = opt === question.correctAnswer;
    setFeedback(isCorrect ? "correct" : "wrong");
    recordAnswer(isCorrect);
    reviewCard(question.verb.verb, isCorrect ? 2 : 0);

    if (isCorrect) {
      const newStreak = streak + 1;
      const newMult = newStreak >= 5 ? 3 : newStreak >= 3 ? 2 : 1;
      const points = 10 * newMult;
      setStreak(newStreak);
      setMultiplier(newMult);
      setTotalScore((s) => s + points);
      setStats((p) => ({ ...p, correct: p.correct + 1 }));
      setScorePop(true);
      setTimeout(() => setScorePop(false), 300);
    } else {
      setStreak(0);
      setMultiplier(1);
      setStats((p) => ({ ...p, wrong: p.wrong + 1 }));
    }
  }, [feedback, question, streak]);

  const restart = useCallback(() => {
    setQuestion(makeQuestion());
    setQNum(1);
    setTotalScore(0);
    setStreak(0);
    setMultiplier(1);
    setTimeLeft(TIMER_SECONDS);
    setSelected(null);
    setFeedback(null);
    setDone(false);
    setStats({ correct: 0, wrong: 0 });
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: "var(--accent-primary)", borderTopColor: "transparent" }} />
      </div>
    );
  }

  if (done) {
    const acc = Math.round((stats.correct / TOTAL) * 100);
    return (
      <main className="flex flex-col min-h-screen pb-nav max-w-[500px] mx-auto">
        <Header title="Speed Blitz" />
        <div className="flex-1 flex flex-col items-center justify-center px-5">
          <div className="slide-up text-center">
            <div className="text-5xl mb-4">⚡</div>
            <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>Blitz Complete!</h2>
            <div className="flex items-center justify-center gap-6 my-6">
              <div className="text-center">
                <p className="text-3xl font-bold" style={{ color: "var(--accent-primary)" }}>{totalScore}</p>
                <p className="text-[10px] uppercase tracking-wider mt-1" style={{ color: "var(--text-muted)" }}>Score</p>
              </div>
              <div className="w-px h-10" style={{ background: "var(--border-subtle)" }} />
              <div className="text-center">
                <p className="text-3xl font-bold" style={{ color: "var(--success)" }}>{acc}%</p>
                <p className="text-[10px] uppercase tracking-wider mt-1" style={{ color: "var(--text-muted)" }}>Accuracy</p>
              </div>
              <div className="w-px h-10" style={{ background: "var(--border-subtle)" }} />
              <div className="text-center">
                <p className="text-3xl font-bold" style={{ color: "var(--warning)" }}>{stats.correct}</p>
                <p className="text-[10px] uppercase tracking-wider mt-1" style={{ color: "var(--text-muted)" }}>Correct</p>
              </div>
            </div>
            <button onClick={restart} className="px-6 py-3 rounded-xl text-sm font-semibold transition-all active:scale-95" style={{ background: "var(--accent-gradient)", color: "#fff" }}>
              Play Again
            </button>
          </div>
        </div>
        <BottomNav />
      </main>
    );
  }

  if (!question) return null;

  const timerColor = timeLeft <= 3 ? "var(--error)" : timeLeft <= 6 ? "var(--warning)" : "var(--accent-primary)";

  return (
    <main className="flex flex-col min-h-screen pb-nav max-w-[500px] mx-auto">
      <Header title="Speed Blitz" rightContent={
        <div className="flex items-center gap-2">
          {multiplier > 1 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: "rgba(251,191,36,0.15)", color: "var(--warning)" }}>
              {multiplier}x
            </span>
          )}
          <span className={`text-base font-bold ${scorePop ? "score-pop" : ""}`} style={{ color: "var(--accent-primary)" }}>
            {totalScore}
          </span>
        </div>
      } />

      {/* Progress */}
      <div className="h-1 mx-5 mt-2 rounded-full overflow-hidden" style={{ background: "var(--bg-card)" }}>
        <div className="h-full rounded-full transition-all duration-500 ease-out" style={{ width: `${(qNum / TOTAL) * 100}%`, background: "var(--accent-gradient)" }} />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-5 py-6">
        {/* Timer */}
        <ProgressRing progress={timeLeft / TIMER_SECONDS} size={72} strokeWidth={5} color={timerColor}>
          <span className="text-lg font-bold" style={{ color: timerColor }}>{timeLeft}</span>
        </ProgressRing>

        {/* Question */}
        <div className="glass-card w-full p-6 text-center mt-6 mb-6">
          <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--text-muted)" }}>
            What is the <span style={{ color: "var(--accent-primary)" }}>{question.pronoun}</span> form of
          </p>
          <h2 className="text-3xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>{question.verb.verb}</h2>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>{question.verb.meaning}</p>
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-3 w-full">
          {question.options.map((opt, i) => {
            let bg = "var(--bg-card)";
            let border = "var(--border-subtle)";
            let textColor = "var(--text-primary)";
            if (feedback && opt === question.correctAnswer) {
              bg = "var(--success-bg)";
              border = "var(--success)";
              textColor = "var(--success)";
            } else if (feedback && opt === selected && opt !== question.correctAnswer) {
              bg = "var(--error-bg)";
              border = "var(--error)";
              textColor = "var(--error)";
            }
            return (
              <button
                key={i}
                onClick={() => handleSelect(opt)}
                disabled={feedback !== null}
                className="py-4 px-3 rounded-xl text-base font-semibold transition-all active:scale-95"
                style={{ background: bg, border: `2px solid ${border}`, color: textColor }}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* Streak indicator */}
        {streak > 0 && !feedback && (
          <div className="flex items-center gap-1 mt-4">
            {Array.from({ length: Math.min(streak, 5) }).map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full" style={{ background: i < 3 ? "var(--accent-primary)" : i < 5 ? "var(--warning)" : "var(--success)" }} />
            ))}
            <span className="text-xs ml-1 font-medium" style={{ color: "var(--text-muted)" }}>{streak} streak</span>
          </div>
        )}

        {feedback === "timeout" && (
          <div className="mt-4 slide-up text-center">
            <p className="text-sm font-semibold" style={{ color: "var(--error)" }}>⏱ Time&apos;s up!</p>
            <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
              Answer: <span style={{ color: "var(--success)" }}>{question.correctAnswer}</span>
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </main>
  );
}
