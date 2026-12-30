export type Subject = 'matematika' | 'bahasa' | 'ipa' | 'ips' | 'ppkn';

export type QuestionDifficulty = 'menengah' | 'sulit' | 'hots';

export type ViewRoute =
  | 'home'
  | 'hub'
  | 'lessons'
  | 'lesson_viewer'
  | 'quiz'
  | 'results'
  | 'riddles'
  | 'tips';

export type QuizMode = 'belajar' | 'simulasi' | 'diagnostik';

export type CubeGrid = number[][]; // rows (back to front) x cols (left to right)

export type UnitName = 'km' | 'hm' | 'dam' | 'm' | 'dm' | 'cm' | 'mm';

export type VisualConfig =
  | {
      type: 'chalkboard';
      title: string;
      subtitle?: string;
      expression: string;
      teacherNote: string;
    }
  | {
      type: 'stairs';
      fromValue: number;
      fromUnit: UnitName;
      toUnit: UnitName;
      note?: string;
      extraText?: string;
    }
  | {
      type: 'shape';
      shapeId: 'persegi' | 'persegi_panjang' | 'jajar_genjang' | 'trapesium' | 'belah_ketupat' | 'layang_layang';
      label: string;
      clues: string[];
    }
  | {
      type: 'cubes';
      grid: CubeGrid;
      askView: 'front' | 'top' | 'right';
      note?: string;
    }
  | {
      type: 'tally';
      title: string;
      rows: { label: string; count: number; color: string }[];
      missingLabel?: string;
    }
  | {
      type: 'passage';
      title: string;
      category: string;
      paragraphs: string[];
      highlightSentence?: string;
      accent?: 'rose' | 'teal' | 'emerald' | 'amber' | 'indigo';
    }
  | {
      type: 'fraction_bar';
      title: string;
      bars: { label: string; numerator: number; denominator: number; color: string }[];
    };

export interface QuestionOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  miniProjection?: number[]; // optional height bars for cube projection choices
  miniGrid?: boolean[][]; // optional 2D top-view grid choice
}

export interface Question {
  id: string;
  subject: Subject;
  topicId: string;
  topicLabel: string;
  seriesLabel: string;
  promptIntro?: string;
  questionText: string;
  visual: VisualConfig;
  options: QuestionOption[];
  correctOptionId: 'A' | 'B' | 'C' | 'D';
  difficulty?: QuestionDifficulty;
  explanationSteps: string[];
  bimoTip: string;
}

export interface LessonStep {
  headline: string;
  accentWord?: string;
  bimoText: string;
  bimoMood: 'happy' | 'thinking' | 'wave' | 'celebrate';
  interactiveMode:
    | 'ops_intro'
    | 'ops_order'
    | 'ops_practice'
    | 'stairs_explore'
    | 'stairs_example'
    | 'shape_explore'
    | 'shape_compare'
    | 'cube_explore'
    | 'cube_front'
    | 'cube_top'
    | 'cube_right'
    | 'tally_explore'
    | 'tally_read'
    | 'passage_explore'
    | 'passage_main_idea'
    | 'mini_quiz';
  highlightOps?: number;
  miniQuiz?: {
    question: string;
    options: { id: string; text: string }[];
    correctId: string;
    feedbackCorrect: string;
    feedbackWrong: string;
  };
}

export interface Lesson {
  id: string;
  subject: Subject;
  title: string;
  shortDesc: string;
  seriesLabel: string;
  masteryLabel: string;
  colorScheme: 'amber' | 'sky' | 'teal' | 'violet' | 'emerald' | 'rose' | 'indigo';
  iconGlyph: 'ops' | 'ruler' | 'shape' | 'eyes' | 'tally' | 'book' | 'spark' | 'flask' | 'globe' | 'shield';
  steps: LessonStep[];
}

export interface Riddle {
  id: string;
  level: number;
  title: string;
  category: string;
  story: string;
  clue: string;
  options: { id: string; text: string }[];
  correctId: string;
  explanation: string;
  starsReward: number;
}

export interface QuickTip {
  id: string;
  title: string;
  subject: Subject;
  durationLabel: string;
  summary: string;
  steps: string[];
  formula: string;
  example: string;
  color: 'sky' | 'amber' | 'emerald' | 'rose' | 'indigo' | 'teal';
}

export interface QuizAttemptSummary {
  id: string;
  mode: QuizMode;
  subject: Subject | 'campuran';
  dateIso: string;
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  starsEarned: number;
  elapsedSeconds: number;
}

export interface UserProgress {
  studentName: string;
  completedLessons: string[];
  completedRiddles: string[];
  earnedStars: number;
  bestSimulationScore: number;
  history: QuizAttemptSummary[];
}
