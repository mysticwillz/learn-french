import { verbs } from "@/app/data/verbs";

export interface CardState {
  verbId: string;
  easeFactor: number;
  interval: number; // in minutes
  repetitions: number;
  nextReview: number; // timestamp ms
  lastReview: number; // timestamp ms
}

export type Quality = 0 | 1 | 2 | 3; // Again, Hard, Good, Easy

const STORAGE_KEY = "conjugo_srs";

function getAllCards(): Record<string, CardState> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAllCards(cards: Record<string, CardState>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

export function initializeCard(verbId: string): CardState {
  return {
    verbId,
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReview: 0,
    lastReview: 0,
  };
}

export function getCardState(verbId: string): CardState {
  const cards = getAllCards();
  return cards[verbId] || initializeCard(verbId);
}

export function reviewCard(verbId: string, quality: Quality): CardState {
  const cards = getAllCards();
  const card = cards[verbId] || initializeCard(verbId);
  const now = Date.now();

  if (quality < 2) {
    // Again or Hard — reset
    card.repetitions = 0;
    card.interval = quality === 0 ? 1 : 10; // 1 min or 10 min
  } else {
    // Good or Easy
    card.repetitions += 1;
    if (card.repetitions === 1) {
      card.interval = 60 * 24; // 1 day in minutes
    } else if (card.repetitions === 2) {
      card.interval = 60 * 24 * 3; // 3 days
    } else {
      card.interval = Math.round(card.interval * card.easeFactor);
    }
    if (quality === 3) {
      card.interval = Math.round(card.interval * 1.3); // Easy bonus
    }
  }

  // Update ease factor (SM-2 formula)
  card.easeFactor = Math.max(
    1.3,
    card.easeFactor + (0.1 - (3 - quality) * (0.08 + (3 - quality) * 0.02))
  );

  card.lastReview = now;
  card.nextReview = now + card.interval * 60 * 1000; // convert minutes to ms

  cards[verbId] = card;
  saveAllCards(cards);

  return card;
}

export function getDueCards(): CardState[] {
  const cards = getAllCards();
  const now = Date.now();

  // Get all verbs, creating default state for any not yet seen
  const allCards = verbs.map((v) => {
    const existing = cards[v.verb];
    if (!existing) return initializeCard(v.verb);
    return existing;
  });

  return allCards.filter((c) => c.nextReview <= now);
}

export function getNewCards(limit: number = 10): CardState[] {
  const cards = getAllCards();

  const unseen = verbs
    .filter((v) => !cards[v.verb])
    .slice(0, limit)
    .map((v) => initializeCard(v.verb));

  return unseen;
}

export function getStudySession(maxCards: number = 20): CardState[] {
  const due = getDueCards();
  if (due.length >= maxCards) return due.slice(0, maxCards);

  // Fill remaining with new cards
  const remaining = maxCards - due.length;
  const newCards = getNewCards(remaining);

  return [...due, ...newCards];
}

export function getMasteryLevel(verbId: string): number {
  const card = getCardState(verbId);
  if (card.repetitions === 0 && card.lastReview === 0) return 0;
  if (card.repetitions === 0) return 10; // seen but failed
  // Scale from 20 to 100 based on repetitions and interval
  const repScore = Math.min(card.repetitions / 8, 1) * 60;
  const intervalScore = Math.min(card.interval / (60 * 24 * 30), 1) * 40; // up to 30 days
  return Math.min(100, Math.round(10 + repScore + intervalScore));
}

export function getTotalMastered(): number {
  const cards = getAllCards();
  return Object.values(cards).filter((c) => c.repetitions >= 3).length;
}

export function getTotalSeen(): number {
  const cards = getAllCards();
  return Object.values(cards).filter((c) => c.lastReview > 0).length;
}

export function getDueCount(): number {
  return getDueCards().length;
}
