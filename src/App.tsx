import React, { useEffect, useMemo, useState } from 'react';
import type { Lesson, Question, QuizMode, Subject, UserProgress, ViewRoute } from './types';
import { getQuestionsByModeAndSubject } from './data/curriculum';
import { calculateQuizScore } from './utils/quizLogic';
import {
  playClickSfx,
  playCorrectSfx,
  playFinishSfx,
  playWrongSfx,
  setBgmPlaying,
} from './utils/sound';
import { LandingView } from './components/LandingView';
import { HubView } from './components/HubView';
import { LessonsListView } from './components/LessonsListView';
import { LessonViewer } from './components/LessonViewer';
import { QuizView } from './components/QuizView';
import { ResultsView } from './components/ResultsView';
import { RiddlesView } from './components/RiddlesView';
import { QuickTipsView } from './components/QuickTipsView';
import { InfoModal, type InfoModalKind } from './components/InfoModal';

const STORAGE_KEY = 'bintang_tka_sd_progress_v1';
const THEME_KEY = 'bintang_tka_sd_dark_v1';

const DEFAULT_PROGRESS: UserProgress = {
  studentName: 'Jagoan',
  completedLessons: [],
  completedRiddles: [],
  earnedStars: 0,
  bestSimulationScore: 0,
  history: [],
};

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      studentName: typeof parsed.studentName === 'string' && parsed.studentName.trim() ? parsed.studentName : 'Jagoan',
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      completedRiddles: Array.isArray(parsed.completedRiddles) ? parsed.completedRiddles : [],
      earnedStars: typeof parsed.earnedStars === 'number' ? parsed.earnedStars : 0,
      bestSimulationScore: typeof parsed.bestSimulationScore === 'number' ? parsed.bestSimulationScore : 0,
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const initialAutostart = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  }, []);

  const [view, setView] = useState<ViewRoute>(initialAutostart ? 'hub' : 'home');
  const [subject, setSubject] = useState<Subject>('matematika');
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [sfxOn, setSfxOn] = useState(true);
  const [musicOn, setMusicOn] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalKind>(null);

  // Active lesson state
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  // Active quiz session state
  const [quizMode, setQuizMode] = useState<QuizMode>('belajar');
  const [quizSubject, setQuizSubject] = useState<Subject | 'campuran'>('matematika');
  const [quizCount, setQuizCount] = useState<number>(10);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [lastAnswers, setLastAnswers] = useState<Record<string, string>>({});
  const [lastElapsed, setLastElapsed] = useState(0);
  const [quizRunKey, setQuizRunKey] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, String(darkMode));
    } catch {
      // Ignore
    }
  }, [darkMode]);

  useEffect(() => {
    return () => {
      setBgmPlaying(false);
    };
  }, []);

  const handleToggleMusic = () => {
    setMusicOn((prev) => {
      const next = !prev;
      setBgmPlaying(next);
      return next;
    });
  };

  const handleToggleSfx = () => {
    setSfxOn((prev) => !prev);
  };

  const handleStartQuiz = (
    mode: QuizMode,
    subj: Subject | 'campuran',
    count: number = 10
  ) => {
    playClickSfx(sfxOn);
    const qs = getQuestionsByModeAndSubject(mode, subj, count);
    setQuizMode(mode);
    setQuizSubject(mode === 'diagnostik' ? 'campuran' : subj);
    setQuizCount(count);
    setQuizQuestions(qs);
    setLastAnswers({});
    setLastElapsed(0);
    setQuizRunKey((k) => k + 1);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleFinishQuiz = (
    answers: Record<string, string>,
    _flaggedIds: string[],
    elapsedSeconds: number
  ) => {
    playFinishSfx(sfxOn);
    const score = calculateQuizScore(quizQuestions, answers);
    setLastAnswers(answers);
    setLastElapsed(elapsedSeconds);

    setProgress((prev) => {
      const entry = {
        id: `${Date.now()}`,
        mode: quizMode,
        subject: quizSubject,
        dateIso: new Date().toISOString(),
        totalQuestions: score.totalQuestions,
        correctCount: score.correctCount,
        percentage: score.percentage,
        starsEarned: score.starsEarned,
        elapsedSeconds,
      };
      return {
        ...prev,
        earnedStars: prev.earnedStars + score.starsEarned,
        bestSimulationScore:
          quizMode === 'simulasi'
            ? Math.max(prev.bestSimulationScore, score.percentage)
            : prev.bestSimulationScore,
        history: [entry, ...prev.history].slice(0, 12),
      };
    });

    setView('results');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleCompleteLesson = (lessonId: string, bonusStar: boolean) => {
    playFinishSfx(sfxOn);
    setProgress((prev) => {
      const already = prev.completedLessons.includes(lessonId);
      const addedStars = already ? 0 : 1 + (bonusStar ? 1 : 0);
      return {
        ...prev,
        completedLessons: already ? prev.completedLessons : [...prev.completedLessons, lessonId],
        earnedStars: prev.earnedStars + addedStars,
      };
    });
    setView('lessons');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSolveRiddle = (riddleId: string, reward: number) => {
    setProgress((prev) => {
      if (prev.completedRiddles.includes(riddleId)) return prev;
      return {
        ...prev,
        completedRiddles: [...prev.completedRiddles, riddleId],
        earnedStars: prev.earnedStars + reward,
      };
    });
  };

  const goTo = (nextView: ViewRoute) => {
    playClickSfx(sfxOn);
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div data-view={view} className="min-h-screen">
      <div key={view} className="animate-view-enter">
      {view === 'home' && (
        <LandingView
          musicOn={musicOn}
          darkMode={darkMode}
          onToggleMusic={handleToggleMusic}
          onToggleDark={() => setDarkMode((d) => !d)}
          onStartDiagnostic={() => handleStartQuiz('diagnostik', 'campuran')}
          onEnterHub={() => goTo('hub')}
          onOpenParentGuide={() => setInfoModal('pendamping')}
        />
      )}

      {view === 'hub' && (
        <HubView
          progress={progress}
          subject={subject}
          sfxOn={sfxOn}
          musicOn={musicOn}
          darkMode={darkMode}
          onChangeSubject={(s) => {
            playClickSfx(sfxOn);
            setSubject(s);
          }}
          onUpdateName={(name) =>
            setProgress((prev) => ({ ...prev, studentName: name }))
          }
          onBackHome={() => goTo('home')}
          onOpenLessons={() => goTo('lessons')}
          onOpenTips={() => goTo('tips')}
          onOpenRiddles={() => goTo('riddles')}
          onStartQuiz={(mode, subj, count) => handleStartQuiz(mode, subj, count)}
          onOpenInfoModal={(kind) => setInfoModal(kind)}
          onToggleSfx={handleToggleSfx}
          onToggleMusic={handleToggleMusic}
          onToggleDark={() => setDarkMode((d) => !d)}
        />
      )}

      {view === 'lessons' && (
        <LessonsListView
          completedLessons={progress.completedLessons}
          sfxOn={sfxOn}
          onToggleSfx={handleToggleSfx}
          onBackHub={() => goTo('hub')}
          onSelectLesson={(lesson) => {
            playClickSfx(sfxOn);
            setActiveLesson(lesson);
            setView('lesson_viewer');
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
        />
      )}

      {view === 'lesson_viewer' && activeLesson && (
        <LessonViewer
          key={activeLesson.id}
          lesson={activeLesson}
          onBack={() => goTo('lessons')}
          onComplete={handleCompleteLesson}
          onCorrectSfx={() => playCorrectSfx(sfxOn)}
          onWrongSfx={() => playWrongSfx(sfxOn)}
        />
      )}

      {view === 'quiz' && quizQuestions.length > 0 && (
        <QuizView
          key={quizRunKey}
          mode={quizMode}
          subject={quizSubject}
          studentName={progress.studentName}
          questions={quizQuestions}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)}
          onBack={() => goTo('hub')}
          onFinish={handleFinishQuiz}
          onCorrectSfx={() => playCorrectSfx(sfxOn)}
          onWrongSfx={() => playWrongSfx(sfxOn)}
        />
      )}

      {view === 'results' && quizQuestions.length > 0 && (
        <ResultsView
          mode={quizMode}
          subject={quizSubject}
          studentName={progress.studentName}
          questions={quizQuestions}
          answers={lastAnswers}
          elapsedSeconds={lastElapsed}
          onRetry={() => handleStartQuiz(quizMode, quizSubject, quizCount)}
          onBackHub={() => goTo('hub')}
        />
      )}

      {view === 'riddles' && (
        <RiddlesView
          completedRiddles={progress.completedRiddles}
          onBackHub={() => goTo('hub')}
          onSolveRiddle={handleSolveRiddle}
          onCorrectSfx={() => playCorrectSfx(sfxOn)}
          onWrongSfx={() => playWrongSfx(sfxOn)}
        />
      )}

      {view === 'tips' && (
        <QuickTipsView
          onBackHub={() => goTo('hub')}
          onStartQuiz={() => handleStartQuiz('belajar', subject)}
        />
      )}
      </div>

      <InfoModal kind={infoModal} onClose={() => setInfoModal(null)} />
    </div>
  );
}
