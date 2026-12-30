import type { CubeGrid, Question, UnitName } from '../types';

export const UNIT_ORDER: UnitName[] = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];

export interface TopicBreakdown {
  topicId: string;
  topicLabel: string;
  correct: number;
  total: number;
  percentage: number;
  status: 'kuat' | 'cukup' | 'perlu_latihan';
}

export interface QuizScoreResult {
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  percentage: number;
  starsEarned: number;
  gradeLabel: string;
  breakdown: TopicBreakdown[];
}

export function calculateQuizScore(
  questions: Question[],
  answers: Record<string, string | undefined>
): QuizScoreResult {
  const totalQuestions = questions.length;
  let answeredCount = 0;
  let correctCount = 0;
  let incorrectCount = 0;

  const topicMap = new Map<string, { topicLabel: string; correct: number; total: number }>();

  for (const q of questions) {
    const existing = topicMap.get(q.topicId) ?? {
      topicLabel: q.topicLabel,
      correct: 0,
      total: 0,
    };
    existing.total += 1;

    const userAnswer = answers[q.id];
    if (userAnswer) {
      answeredCount += 1;
      if (userAnswer === q.correctOptionId) {
        correctCount += 1;
        existing.correct += 1;
      } else {
        incorrectCount += 1;
      }
    }
    topicMap.set(q.topicId, existing);
  }

  const unansweredCount = totalQuestions - answeredCount;
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  let starsEarned = 0;
  if (percentage >= 90) starsEarned = 3;
  else if (percentage >= 70) starsEarned = 2;
  else if (percentage >= 40) starsEarned = 1;

  let gradeLabel = 'Ayo Terus Berlatih';
  if (percentage >= 90) gradeLabel = 'Luar Biasa Hebat!';
  else if (percentage >= 75) gradeLabel = 'Bagus Sekali!';
  else if (percentage >= 50) gradeLabel = 'Cukup Baik, Tingkatkan!';

  const breakdown: TopicBreakdown[] = Array.from(topicMap.entries()).map(([topicId, data]) => {
    const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
    const status: TopicBreakdown['status'] =
      pct >= 80 ? 'kuat' : pct >= 50 ? 'cukup' : 'perlu_latihan';
    return {
      topicId,
      topicLabel: data.topicLabel,
      correct: data.correct,
      total: data.total,
      percentage: pct,
      status,
    };
  });

  return {
    totalQuestions,
    answeredCount,
    correctCount,
    incorrectCount,
    unansweredCount,
    percentage,
    starsEarned,
    gradeLabel,
    breakdown,
  };
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getDaysUntilTka(referenceDate: Date = new Date()): number {
  const currentYear = referenceDate.getFullYear();
  let target = new Date(currentYear, 3, 5); // April 5
  const startOfToday = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  if (startOfToday.getTime() > target.getTime()) {
    target = new Date(currentYear + 1, 3, 5);
  }
  const diffMs = target.getTime() - startOfToday.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

export interface UnitConversionInfo {
  fromValue: number;
  fromUnit: UnitName;
  toUnit: UnitName;
  steps: number; // positive = turun (multiply), negative = naik (divide)
  factor: number;
  direction: 'turun' | 'naik' | 'sama';
  result: number;
  formulaText: string;
}

export function calculateUnitConversion(
  fromValue: number,
  fromUnit: UnitName,
  toUnit: UnitName
): UnitConversionInfo {
  const fromIdx = UNIT_ORDER.indexOf(fromUnit);
  const toIdx = UNIT_ORDER.indexOf(toUnit);
  const steps = toIdx - fromIdx;
  const absSteps = Math.abs(steps);
  const factor = Math.pow(10, absSteps);

  if (steps === 0) {
    return {
      fromValue,
      fromUnit,
      toUnit,
      steps: 0,
      factor: 1,
      direction: 'sama',
      result: fromValue,
      formulaText: `${fromValue} ${fromUnit} = ${fromValue} ${toUnit}`,
    };
  }

  const direction = steps > 0 ? 'turun' : 'naik';
  const rawResult = steps > 0 ? fromValue * factor : fromValue / factor;
  // Clean floating point noise cleanly
  const result = Number(rawResult.toPrecision(10));
  const opSymbol = steps > 0 ? '×' : ':';
  const formulaText = `${fromValue} ${opSymbol} ${factor.toLocaleString('id-ID')} = ${result.toLocaleString('id-ID')} ${toUnit}`;

  return {
    fromValue,
    fromUnit,
    toUnit,
    steps,
    factor,
    direction,
    result,
    formulaText,
  };
}

export interface CubeProjections {
  front: number[]; // max height per column (left to right)
  right: number[]; // max height per row from front to back (left-to-right when viewing from right)
  top: boolean[][]; // true where stack height > 0
  totalCubes: number;
}

export function computeCubeProjection(grid: CubeGrid): CubeProjections {
  const rows = grid.length;
  const cols = rows > 0 ? grid[0].length : 0;

  const front: number[] = Array.from({ length: cols }, (_, c) => {
    let maxH = 0;
    for (let r = 0; r < rows; r++) {
      maxH = Math.max(maxH, grid[r][c] ?? 0);
    }
    return maxH;
  });

  // Viewing from the right side: the closest side (front row) appears on the left,
  // and the back row appears on the right.
  const right: number[] = [];
  for (let r = rows - 1; r >= 0; r--) {
    let maxH = 0;
    for (let c = 0; c < cols; c++) {
      maxH = Math.max(maxH, grid[r][c] ?? 0);
    }
    right.push(maxH);
  }

  const top: boolean[][] = grid.map((row) => row.map((h) => h > 0));

  let totalCubes = 0;
  for (const row of grid) {
    for (const h of row) totalCubes += Math.max(0, h);
  }

  return { front, right, top, totalCubes };
}

export interface TallyBreakdown {
  fullGroups: number;
  remainder: number;
}

export function computeTallyGroups(count: number): TallyBreakdown {
  const safe = Math.max(0, Math.floor(count));
  return {
    fullGroups: Math.floor(safe / 5),
    remainder: safe % 5,
  };
}
