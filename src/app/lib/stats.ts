export interface UserStats {
  totalReviews: number;
  correctAnswers: number;
  streak: number;
  lastStudyDate: string; // ISO date YYYY-MM-DD
  xp: number;
  level: number;
}

const STORAGE_KEY = "conjugo_stats";
const XP_PER_LEVEL = 500;

function getDefaultStats(): UserStats {
  return {
    totalReviews: 0,
    correctAnswers: 0,
    streak: 0,
    lastStudyDate: "",
    xp: 0,
    level: 1,
  };
}

export function getStats(): UserStats {
  if (typeof window === "undefined") return getDefaultStats();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : getDefaultStats();
  } catch {
    return getDefaultStats();
  }
}

function saveStats(stats: UserStats) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

export function updateStreak(): UserStats {
  const stats = getStats();
  const today = getToday();
  const yesterday = getYesterday();

  if (stats.lastStudyDate === today) {
    // Already studied today, no change
    return stats;
  } else if (stats.lastStudyDate === yesterday) {
    // Consecutive day
    stats.streak += 1;
  } else if (stats.lastStudyDate === "") {
    // First time
    stats.streak = 1;
  } else {
    // Streak broken
    stats.streak = 1;
  }

  stats.lastStudyDate = today;
  saveStats(stats);
  return stats;
}

export function recordAnswer(correct: boolean, quality?: number): UserStats {
  const stats = getStats();

  stats.totalReviews += 1;
  if (correct) {
    stats.correctAnswers += 1;
  }

  // XP calculation
  let xpGain = correct ? 10 : 2;
  if (correct && stats.streak > 1) xpGain += 5; // streak bonus
  if (quality === 3) xpGain += 5; // Easy bonus

  stats.xp += xpGain;
  stats.level = Math.floor(stats.xp / XP_PER_LEVEL) + 1;

  // Update streak
  const today = getToday();
  const yesterday = getYesterday();
  if (stats.lastStudyDate !== today) {
    if (stats.lastStudyDate === yesterday || stats.lastStudyDate === "") {
      stats.streak = stats.lastStudyDate === "" ? 1 : stats.streak + 1;
    } else {
      stats.streak = 1;
    }
    stats.lastStudyDate = today;
  }

  saveStats(stats);
  return stats;
}

export function getAccuracy(): number {
  const stats = getStats();
  if (stats.totalReviews === 0) return 0;
  return Math.round((stats.correctAnswers / stats.totalReviews) * 100);
}

export function getXPProgress(): number {
  const stats = getStats();
  return (stats.xp % XP_PER_LEVEL) / XP_PER_LEVEL;
}
