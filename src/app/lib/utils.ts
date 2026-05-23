import { verbs, type Verb, type Pronoun } from "@/app/data/verbs";

export const PRONOUNS: Pronoun[] = [
  "je", "tu", "il", "elle", "nous", "vous", "ils", "elles",
];

export function getRandomVerb(): Verb {
  return verbs[Math.floor(Math.random() * verbs.length)];
}

export function getRandomPronoun(): Pronoun {
  return PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
}

export function getVerbByName(name: string): Verb | undefined {
  return verbs.find((v) => v.verb === name);
}

export function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateDistractors(
  correctVerb: Verb,
  pronoun: Pronoun,
  count: number = 3
): string[] {
  const correct = correctVerb.conjugation[pronoun];
  const others = verbs
    .filter((v) => v.verb !== correctVerb.verb)
    .map((v) => v.conjugation[pronoun])
    .filter((c) => c !== correct);

  const unique = [...new Set(others)];
  return shuffleArray(unique).slice(0, count);
}

export function formatTimeUntilReview(nextReview: number): string {
  const now = Date.now();
  const diff = nextReview - now;

  if (diff <= 0) return "Now";

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d`;
  if (hours > 0) return `${hours}h`;
  return `${minutes}m`;
}

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function checkAnswer(input: string, correct: string): boolean {
  // Exact match first
  if (input.trim().toLowerCase() === correct.toLowerCase()) return true;
  // Accent-insensitive match as fallback
  return normalizeAnswer(input) === normalizeAnswer(correct);
}
