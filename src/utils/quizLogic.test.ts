import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateQuizScore,
  calculateUnitConversion,
  computeCubeProjection,
  computeTallyGroups,
  formatTimer,
  getDaysUntilTka,
} from './quizLogic';
import type { Question } from '../types';

const sampleQuestions: Question[] = [
  {
    id: 'q1',
    subject: 'matematika',
    topicId: 'operasi',
    topicLabel: 'Operasi Hitung Campuran',
    seriesLabel: 'Seri 1',
    questionText: '80 - 42 : 7 x 2 + 9 = ...',
    visual: {
      type: 'chalkboard',
      title: 'Kuis',
      expression: '80 - 42 : 7 x 2 + 9',
      teacherNote: 'Urutan operasi',
    },
    options: [
      { id: 'A', text: '77' },
      { id: 'B', text: '86' },
      { id: 'C', text: '59' },
      { id: 'D', text: '68' },
    ],
    correctOptionId: 'A',
    explanationSteps: ['42 : 7 = 6', '6 x 2 = 12', '80 - 12 + 9 = 77'],
    bimoTip: 'Kerjakan bagi dan kali dari kiri dulu.',
  },
  {
    id: 'q2',
    subject: 'matematika',
    topicId: 'satuan',
    topicLabel: 'Tangga Satuan Panjang',
    seriesLabel: 'Seri 2',
    questionText: '2 km = ... m',
    visual: { type: 'stairs', fromValue: 2, fromUnit: 'km', toUnit: 'm' },
    options: [
      { id: 'A', text: '200 m' },
      { id: 'B', text: '2.000 m' },
      { id: 'C', text: '20 m' },
      { id: 'D', text: '20.000 m' },
    ],
    correctOptionId: 'B',
    explanationSteps: ['Turun 3 tangga, kali 1.000'],
    bimoTip: 'Setiap turun 1 tangga dikali 10.',
  },
];

test('calculateQuizScore computes totals, stars, and breakdown accurately', () => {
  const result = calculateQuizScore(sampleQuestions, { q1: 'A', q2: 'C' });
  assert.equal(result.totalQuestions, 2);
  assert.equal(result.answeredCount, 2);
  assert.equal(result.correctCount, 1);
  assert.equal(result.incorrectCount, 1);
  assert.equal(result.unansweredCount, 0);
  assert.equal(result.percentage, 50);
  assert.equal(result.starsEarned, 1);
  assert.equal(result.breakdown.length, 2);
  assert.equal(result.breakdown[0].status, 'kuat');
  assert.equal(result.breakdown[1].status, 'perlu_latihan');
});

test('calculateQuizScore awards 3 stars for perfect score', () => {
  const result = calculateQuizScore(sampleQuestions, { q1: 'A', q2: 'B' });
  assert.equal(result.percentage, 100);
  assert.equal(result.starsEarned, 3);
});

test('formatTimer pads minutes and seconds cleanly', () => {
  assert.equal(formatTimer(714), '11:54');
  assert.equal(formatTimer(59), '00:59');
  assert.equal(formatTimer(0), '00:00');
  assert.equal(formatTimer(-12), '00:00');
});

test('getDaysUntilTka calculates days to next April 5 window', () => {
  assert.equal(getDaysUntilTka(new Date(2026, 2, 30)), 6);
  assert.equal(getDaysUntilTka(new Date(2026, 3, 5)), 0);
  assert.equal(getDaysUntilTka(new Date(2026, 11, 30)), 96);
});

test('calculateUnitConversion converts down and up the metric ladder', () => {
  const down = calculateUnitConversion(3.5, 'km', 'm');
  assert.equal(down.direction, 'turun');
  assert.equal(down.steps, 3);
  assert.equal(down.result, 3500);

  const up = calculateUnitConversion(450, 'cm', 'm');
  assert.equal(up.direction, 'naik');
  assert.equal(up.steps, -2);
  assert.equal(up.result, 4.5);

  const same = calculateUnitConversion(12, 'dm', 'dm');
  assert.equal(same.direction, 'sama');
  assert.equal(same.result, 12);
});

test('computeCubeProjection matches front, right, and top orthographic views', () => {
  // Back row: [3, 1, 0], Front row: [0, 1, 2]
  const proj = computeCubeProjection([
    [3, 1, 0],
    [0, 1, 2],
  ]);
  assert.deepEqual(proj.front, [3, 1, 2]);
  assert.deepEqual(proj.right, [2, 3]);
  assert.deepEqual(proj.top, [
    [true, true, false],
    [false, true, true],
  ]);
  assert.equal(proj.totalCubes, 7);
});

test('computeTallyGroups bundles counts into groups of five', () => {
  assert.deepEqual(computeTallyGroups(12), { fullGroups: 2, remainder: 2 });
  assert.deepEqual(computeTallyGroups(5), { fullGroups: 1, remainder: 0 });
  assert.deepEqual(computeTallyGroups(0), { fullGroups: 0, remainder: 0 });
});

test('question bank has 100+ unique hard/HOTS questions across 5 subjects', async () => {
  const {
    ALL_QUESTIONS,
    HARD_QUESTIONS,
    LESSONS,
    SUBJECT_QUESTION_COUNTS,
    getQuestionsByModeAndSubject,
  } = await import('../data/curriculum');

  assert.ok(HARD_QUESTIONS.length >= 100, `Expected >= 100 hard questions, got ${HARD_QUESTIONS.length}`);
  assert.ok(ALL_QUESTIONS.length >= 120, `Expected >= 120 total questions, got ${ALL_QUESTIONS.length}`);

  const seenIds = new Set<string>();
  const subjects = ['matematika', 'bahasa', 'ipa', 'ips', 'ppkn'] as const;

  for (const s of subjects) {
    assert.ok(
      SUBJECT_QUESTION_COUNTS[s] >= 20,
      `Expected >= 20 questions for ${s}, got ${SUBJECT_QUESTION_COUNTS[s]}`
    );
    const belajar = getQuestionsByModeAndSubject('belajar', s, 10);
    const simulasi = getQuestionsByModeAndSubject('simulasi', s, 10);
    assert.equal(belajar.length, 10);
    assert.equal(simulasi.length, 10);
    assert.ok(LESSONS.filter((l) => l.subject === s).length >= 2, `Expected >= 2 lessons for ${s}`);
  }

  for (const q of ALL_QUESTIONS) {
    assert.ok(!seenIds.has(q.id), `Duplicate question ID: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(q.questionText.trim().length > 5, `Empty questionText on ${q.id}`);
    assert.equal(q.options.length, 4, `Expected 4 options on ${q.id}`);
    const optIds = q.options.map((o) => o.id).join('');
    assert.equal(optIds, 'ABCD', `Expected options A,B,C,D on ${q.id}`);
    const optTexts = new Set(q.options.map((o) => o.text.trim()));
    assert.equal(optTexts.size, 4, `Duplicate option texts on ${q.id}`);
    assert.ok(
      ['A', 'B', 'C', 'D'].includes(q.correctOptionId),
      `Invalid correctOptionId on ${q.id}`
    );
    assert.ok(q.explanationSteps.length >= 1, `Missing explanation on ${q.id}`);
    assert.ok(q.bimoTip.trim().length > 0, `Missing bimoTip on ${q.id}`);
  }

  const mix = getQuestionsByModeAndSubject('simulasi', 'campuran', 25);
  assert.equal(mix.length, 25);
  const mixSubjects = new Set(mix.map((q) => q.subject));
  assert.equal(mixSubjects.size, 5, 'Expected balanced mix to cover all 5 subjects');
});

