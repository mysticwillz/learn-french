"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import BottomNav from "@/app/components/BottomNav";
import Header from "@/app/components/Header";
import { recordAnswer } from "@/app/lib/stats";
import { reviewCard } from "@/app/lib/srs";
import { getRandomVerb, getRandomPronoun, checkAnswer } from "@/app/lib/utils";
import type { Verb, Pronoun } from "@/app/data/verbs";

interface Question {
  verb: Verb;
  pronoun: Pronoun;
  correctAnswer: string;
}

const TOTAL_QUESTIONS = 20;

function generateQuestion(): Question {
  const verb = getRandomVerb();
  const pronoun = getRandomPronoun();
  return { verb, pronoun, correctAnswer: verb.conjugation[pronoun] };
}

export default function ChallengePage() {
  const [mounted, setMounted] = useState(false);
  const [question, setQuestion] = useState<Question | null>(null);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [questionNum, setQuestionNum] = useState(1);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [sessionComplete, setSessionComplete] = useState(false);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    setQuestion(generateQuestion());
  }, []);

  useEffect(() => {
    if (mounted && inputRef.current && !sessionComplete) {
      inputRef.current.focus();
    }
  }, [mounted, question, sessionComplete]);

  const handleSubmit = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault();
      if (!question || feedback) return;
      const isCorrect = checkAnswer(input, question.correctAnswer);
      setFeedback(isCorrect ? "correct" : "wrong");
      if (!isCorrect) setShowCorrectAnswer(question.correctAnswer);
      recordAnswer(isCorrect);
      reviewCard(question.verb.verb, isCorrect ? 2 : 0);
      setScore((p) => ({
        correct: p.correct + (isCorrect ? 1 : 0),
        wrong: p.wrong + (isCorrect ? 0 : 1),
      }));
      setTimeout(() => {
        if (questionNum >= TOTAL_QUESTIONS) {
          setSessionComplete(true);
        } else {
          setQuestion(generateQuestion());
          setInput("");
          setFeedback(null);
          setShowCorrectAnswer("");
          setQuestionNum((n) => n + 1);
        }
      }, isCorrect ? 800 : 2000);
    },
    [question, input, feedback, questionNum]
  );

  const restart = useCallback(() => {
    setQuestion(generateQuestion());
    setInput("");
    setFeedback(null);
    setShowCorrectAnswer("");
    setQuestionNum(1);
    setScore({ correct: 0, wrong: 0 });
    setSessionComplete(false);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: "var(--accent-primary)", borderTopColor: "transparent" }} />
      </div>
    );
  }

  if (sessionComplete) {
    const accuracy = Math.round((score.correct / TOTAL_QUESTIONS) * 100);
    const emoji = accuracy >= 80 ? "🏆" : accuracy >= 50 ? "💪" : "📚";
    const msg = accuracy >= 80 ? "Excellent!" : accuracy >= 50 ? "Good effort!" : "Keep practicing!";
    const ringR = 52;
    const ringC = 2 * Math.PI * ringR;
    return (
      <main className="flex flex-col min-h-screen pb-nav max-w-[500px] mx-auto">
        <Header title="Challenge" />
        <div className="flex-1 flex flex-col items-center justify-center px-5">
          <div className="slide-up text-center">
            <div className="text-5xl mb-4">{emoji}</div>
            <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>{msg}</h2>
            <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>You scored {score.correct} out of {TOTAL_QUESTIONS}</p>
            <div className="relative inline-flex items-center justify-center mb-8">
              <svg width="120" height="120" className="-rotate-90">
                <circle cx="60" cy="60" r={ringR} fill="none" stroke="var(--bg-card)" strokeWidth="8" />
                <circle cx="60" cy="60" r={ringR} fill="none" stroke={accuracy >= 80 ? "var(--success)" : accuracy >= 50 ? "var(--warning)" : "var(--error)"} strokeWidth="8" strokeDasharray={ringC} strokeDashoffset={ringC - (accuracy / 100) * ringC} strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s ease-out" }} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>{accuracy}%</span>
              </div>
            </div>
            <br />
            <button onClick={restart} className="px-6 py-3 rounded-xl text-sm font-semibold transition-all active:scale-95" style={{ background: "var(--accent-gradient)", color: "#fff" }}>
              Try Again
            </button>
          </div>
        </div>
        <BottomNav />
      </main>
    );
  }

  if (!question) return null;

  return (
    <main className="flex flex-col min-h-screen pb-nav max-w-[500px] mx-auto">
      <Header title="Challenge" rightContent={
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium" style={{ color: "var(--success)" }}>✓ {score.correct}</span>
          <span className="text-xs font-medium" style={{ color: "var(--error)" }}>✗ {score.wrong}</span>
        </div>
      } />
      <div className="h-1 mx-5 mt-2 rounded-full overflow-hidden" style={{ background: "var(--bg-card)" }}>
        <div className="h-full rounded-full transition-all duration-500 ease-out" style={{ width: `${(questionNum / TOTAL_QUESTIONS) * 100}%`, background: "var(--accent-gradient)" }} />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-8">
        <div className={`glass-card w-full p-8 text-center ${feedback === "correct" ? "success-flash" : feedback === "wrong" ? "error-flash shake" : ""}`}>
          <p className="text-xs uppercase tracking-widest mb-6" style={{ color: "var(--text-muted)" }}>Conjugate the verb</p>
          <h2 className="text-3xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>{question.verb.verb}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>{question.verb.meaning}</p>
          <div className="inline-block px-4 py-2 rounded-xl mb-6" style={{ background: "rgba(129, 120, 255, 0.12)" }}>
            <span className="text-xl font-bold" style={{ color: "var(--accent-primary)" }}>{question.pronoun}</span>
          </div>
          <form onSubmit={handleSubmit} className="w-full">
            <input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type the conjugation..." disabled={feedback !== null} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} className="w-full text-center text-lg font-semibold py-3 px-4 rounded-xl outline-none transition-all" style={{ background: "var(--bg-secondary)", color: "var(--text-primary)", border: `2px solid ${feedback === "correct" ? "var(--success)" : feedback === "wrong" ? "var(--error)" : "var(--border-subtle)"}` }} />
            {feedback === "wrong" && showCorrectAnswer && (
              <div className="mt-3 slide-up">
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Correct answer:</p>
                <p className="text-lg font-bold" style={{ color: "var(--success)" }}>{showCorrectAnswer}</p>
              </div>
            )}
            {feedback === "correct" && <div className="mt-3 slide-up"><span className="text-sm font-semibold" style={{ color: "var(--success)" }}>✓ Correct!</span></div>}
            {!feedback && (
              <button type="submit" disabled={!input.trim()} className="w-full mt-4 py-3 rounded-xl text-sm font-semibold transition-all active:scale-95 disabled:opacity-30" style={{ background: input.trim() ? "var(--accent-gradient)" : "var(--bg-card)", color: input.trim() ? "#fff" : "var(--text-muted)" }}>
                Check
              </button>
            )}
          </form>
        </div>
        <p className="text-[10px] mt-4 text-center" style={{ color: "var(--text-muted)" }}>Accents are optional — we&apos;ll accept answers without them</p>
      </div>
      <BottomNav />
    </main>
  );
}
