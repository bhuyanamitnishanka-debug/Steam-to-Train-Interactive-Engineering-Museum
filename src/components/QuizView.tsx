import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS, QUIZ_STAGES } from '../data/steamData';
import { UI_TRANSLATIONS } from '../data/translations';
import { Language, QuizStageId, StageId } from '../types/steam';

interface QuizViewProps {
  language: Language;
  onLoadStageInSimulator: (stage: StageId) => void;
}

type QuizScope = 'all' | QuizStageId;

interface AnswerRecord {
  questionId: string;
  chosenIndex: number;
  isCorrect: boolean;
}

export const QuizView: React.FC<QuizViewProps> = ({
  language,
  onLoadStageInSimulator,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [scope, setScope] = useState<QuizScope>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const activeQuestions = useMemo(() => {
    if (scope === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.stage === scope);
  }, [scope]);

  const currentQuestion = activeQuestions[currentIndex] ?? activeQuestions[0];
  const currentStageMeta =
    QUIZ_STAGES.find((s) => s.id === currentQuestion.stage) ?? QUIZ_STAGES[0];

  const correctCount = answers.filter((a) => a.isCorrect).length;
  const incorrectCount = answers.filter((a) => !a.isCorrect).length;
  const answeredCount = answers.length;
  const totalCount = activeQuestions.length;
  const accuracyPct =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const liveAnsweredAccuracyPct =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  const awardedRank = useMemo(() => {
    if (accuracyPct >= 90) return t.quizView.ranks.pioneer;
    if (accuracyPct >= 70) return t.quizView.ranks.master;
    if (accuracyPct >= 40) return t.quizView.ranks.technician;
    return t.quizView.ranks.apprentice;
  }, [accuracyPct, t.quizView.ranks]);

  const handleChangeScope = (nextScope: QuizScope) => {
    setScope(nextScope);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setIsCompleted(false);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === currentQuestion.correctIndex;
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        chosenIndex: optionIdx,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRetake = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setIsCompleted(false);
  };

  const progressPct =
    totalCount > 0
      ? Math.round(
          ((isCompleted ? totalCount : answeredCount) / totalCount) * 100
        )
      : 0;
  const correctBarPct =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const incorrectBarPct =
    totalCount > 0 ? Math.round((incorrectCount / totalCount) * 100) : 0;

  const isNextNewStage =
    currentIndex + 1 < activeQuestions.length &&
    activeQuestions[currentIndex + 1].stage !== currentQuestion.stage;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="max-w-3xl space-y-1.5">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
          {t.quizView.heading}
        </h2>
        <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
          {t.quizView.subheading}
        </p>
      </div>

      {/* Stage / Exam Scope Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => handleChangeScope('all')}
          className={`text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
            scope === 'all'
              ? 'bg-[#17253B] border-[#38BDF8] text-[#F8FAFC]'
              : 'bg-[#131F33] border-[#243654] text-[#CBD5E1] hover:border-[#38BDF8]/60'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-1">
            <span>1698 – 1829</span>
            <span className="font-mono tabular-nums">{QUIZ_QUESTIONS.length} Qs</span>
          </div>
          <div className="text-sm font-semibold text-[#F8FAFC] truncate">
            {t.quizView.allStages}
          </div>
        </button>

        {QUIZ_STAGES.map((stage) => {
          const active = scope === stage.id;
          const stageCount = QUIZ_QUESTIONS.filter((q) => q.stage === stage.id).length;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => handleChangeScope(stage.id)}
              className={`text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#17253B] border-[#F97316] text-[#F8FAFC]'
                  : 'bg-[#131F33] border-[#243654] text-[#CBD5E1] hover:border-[#38BDF8]/60'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-1">
                <span>
                  {t.quizView.stagePrefix} 0{stage.id} · {stage.era}
                </span>
                <span className="font-mono tabular-nums">{stageCount} Qs</span>
              </div>
              <div
                className={`text-sm font-semibold truncate ${
                  active ? 'text-[#F97316]' : 'text-[#F8FAFC]'
                }`}
              >
                {stage.title[language]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Quiz Stage Card or Completion Summary */}
      {!isCompleted ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Question Panel */}
          <div className="lg:col-span-8 bg-[#131F33] border border-[#243654] rounded-xl p-5 sm:p-6 space-y-5">
            {/* Segmented Real-Time Progress & Total Questions Header */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
                <span>
                  {t.quizView.stagePrefix} 0{currentQuestion.stage} ·{' '}
                  {currentStageMeta.title[language]} · {currentQuestion.pioneerRef}
                </span>
                <span className="font-mono tabular-nums text-[#38BDF8]">
                  {t.quizView.questionOf} {currentIndex + 1} / {totalCount} · {progressPct}%
                </span>
              </div>

              {/* Segmented Question-by-Question Progress Bar */}
              <div
                role="progressbar"
                aria-label="Quiz question progress"
                aria-valuemin={0}
                aria-valuemax={totalCount}
                aria-valuenow={answeredCount}
                className="grid gap-1.5"
                style={{
                  gridTemplateColumns: `repeat(${Math.max(1, totalCount)}, minmax(0, 1fr))`,
                }}
              >
                {activeQuestions.map((q, idx) => {
                  const rec = answers.find((a) => a.questionId === q.id);
                  const isCurrent = idx === currentIndex;
                  let segColor = 'bg-[#1E293B]';
                  if (rec) {
                    segColor = rec.isCorrect ? 'bg-[#34D399]' : 'bg-[#F87171]';
                  } else if (isCurrent) {
                    segColor = 'bg-[#38BDF8]';
                  }
                  return (
                    <div
                      key={q.id}
                      title={`${t.quizView.questionOf} ${idx + 1}`}
                      className={`h-2 rounded-sm transition-colors duration-200 ${segColor}`}
                    />
                  );
                })}
              </div>

              {/* Smooth Overall Completion Bar */}
              <div className="flex items-center justify-between gap-3 text-[11px] font-mono tabular-nums text-[#94A3B8]">
                <span>
                  Answered: {answeredCount} / {totalCount}
                </span>
                <span>
                  {t.quizView.scoreLabel}: {correctCount} / {totalCount}
                </span>
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-semibold text-[#F8FAFC] leading-snug">
              {currentQuestion.question[language]}
            </h3>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQuestion.options[language].map((optionText, idx) => {
                const isChosen = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                const answered = selectedOption !== null;
                const letter = String.fromCharCode(65 + idx);

                let style =
                  'bg-[#0B1320] border-[#243654] text-[#CBD5E1] hover:border-[#38BDF8]';
                if (answered) {
                  if (isCorrect) {
                    style = 'bg-[#10B981]/15 border-[#10B981] text-[#6EE7B7]';
                  } else if (isChosen && !isCorrect) {
                    style = 'bg-[#EF4444]/15 border-[#EF4444] text-[#FCA5A5]';
                  } else {
                    style = 'bg-[#0B1320] border-[#243654] text-[#64748B]';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer ${style}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold opacity-80 mt-0.5">
                        {letter}.
                      </span>
                      <span>{optionText}</span>
                    </div>
                    {answered && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    {answered && isChosen && !isCorrect && (
                      <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Post-answer Engineering Explanation & Next Action */}
            {selectedOption !== null && (
              <div className="bg-[#0B1320] border border-[#243654] rounded-xl p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[#34D399]">
                    Principle: {currentQuestion.formulaRef}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onLoadStageInSimulator(currentQuestion.simulatorStage)
                    }
                    className="inline-flex items-center gap-1.5 text-[#38BDF8] hover:underline font-medium cursor-pointer"
                  >
                    <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.quizView.testInSimulator}</span>
                  </button>
                </div>

                <p className="text-sm text-[#E2E8F0] leading-relaxed">
                  {currentQuestion.explanation[language]}
                </p>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#38BDF8] text-[#0B1320] text-xs font-semibold hover:bg-[#7DD3FC] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {currentIndex + 1 === totalCount
                        ? t.quizView.finishStage
                        : isNextNewStage
                        ? t.quizView.nextStage
                        : t.quizView.nextQuestion}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Live Score Summary & Stage Progress Bars */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#94A3B8]">
                    {t.quizView.scoreLabel}
                  </span>
                  <span className="text-lg font-mono tabular-nums font-bold text-[#38BDF8]">
                    {correctCount} / {totalCount}
                  </span>
                </div>

                {/* Stacked Real-Time Score Summary Bar */}
                <div
                  role="progressbar"
                  aria-label="Real-time score summary"
                  aria-valuemin={0}
                  aria-valuemax={totalCount}
                  aria-valuenow={correctCount}
                  className="w-full h-2.5 bg-[#0B1320] border border-[#243654] rounded-full overflow-hidden flex"
                >
                  <div
                    className="h-full bg-[#34D399] transition-all duration-200"
                    style={{ width: `${correctBarPct}%` }}
                  />
                  <div
                    className="h-full bg-[#F87171] transition-all duration-200"
                    style={{ width: `${incorrectBarPct}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-[#94A3B8]">
                  <span className="text-[#34D399]">Correct: {correctCount}</span>
                  <span className="text-[#FCA5A5]">Missed: {incorrectCount}</span>
                  <span>
                    {t.quizView.accuracyLabel}: {liveAnsweredAccuracyPct}%
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-[#243654]">
                {QUIZ_STAGES.map((st) => {
                  const isCurrent = st.id === currentQuestion.stage;
                  const stageQs = activeQuestions.filter((q) => q.stage === st.id);
                  const stageAns = answers.filter((a) =>
                    stageQs.some((sq) => sq.id === a.questionId)
                  );
                  const stageCorrect = stageAns.filter((a) => a.isCorrect).length;
                  const stageAnsweredPct =
                    stageQs.length > 0
                      ? Math.round((stageAns.length / stageQs.length) * 100)
                      : 0;
                  const stageCorrectPct =
                    stageQs.length > 0
                      ? Math.round((stageCorrect / stageQs.length) * 100)
                      : 0;

                  return (
                    <div
                      key={st.id}
                      className={`p-3 rounded-lg border text-xs space-y-2 ${
                        isCurrent
                          ? 'bg-[#0B1320] border-[#F97316]'
                          : 'bg-[#0B1320]/60 border-[#243654]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-[#F8FAFC]">
                        <span>
                          {t.quizView.stagePrefix} 0{st.id}: {st.title[language]}
                        </span>
                        <span className="font-mono tabular-nums text-[#94A3B8]">
                          {stageCorrect}/{stageQs.length}
                        </span>
                      </div>

                      {stageQs.length > 0 && (
                        <div className="w-full h-1.5 bg-[#131F33] rounded-full overflow-hidden relative">
                          <div
                            className="absolute inset-y-0 left-0 bg-[#38BDF8]/35 transition-all duration-200"
                            style={{ width: `${stageAnsweredPct}%` }}
                          />
                          <div
                            className="absolute inset-y-0 left-0 bg-[#34D399] transition-all duration-200"
                            style={{ width: `${stageCorrectPct}%` }}
                          />
                        </div>
                      )}

                      <p className="text-[#94A3B8] leading-relaxed">
                        {st.subtitle[language]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Rank Ladder Reference */}
            <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 space-y-2.5">
              <div className="text-xs font-semibold text-[#94A3B8]">
                Certification Rank Ladder
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#CBD5E1]">
                  <span>{t.quizView.ranks.pioneer}</span>
                  <span className="font-mono tabular-nums text-[#F97316]">90–100%</span>
                </div>
                <div className="flex justify-between text-[#CBD5E1]">
                  <span>{t.quizView.ranks.master}</span>
                  <span className="font-mono tabular-nums text-[#38BDF8]">70–89%</span>
                </div>
                <div className="flex justify-between text-[#CBD5E1]">
                  <span>{t.quizView.ranks.technician}</span>
                  <span className="font-mono tabular-nums text-[#34D399]">40–69%</span>
                </div>
                <div className="flex justify-between text-[#94A3B8]">
                  <span>{t.quizView.ranks.apprentice}</span>
                  <span className="font-mono tabular-nums">0–39%</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      ) : (
        /* Assessment Completion & Rank Award View */
        <div className="space-y-6">
          <div className="bg-[#131F33] border border-[#243654] rounded-xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F97316]">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>{t.quizView.completedTitle}</span>
              </div>
              <div className="text-xs text-[#94A3B8]">
                {t.quizView.rankEarnedLabel}
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                {awardedRank}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div>
                <div className="text-xs text-[#94A3B8]">
                  {t.quizView.scoreLabel}
                </div>
                <div className="text-2xl font-mono tabular-nums font-bold text-[#38BDF8]">
                  {correctCount} / {totalCount}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#94A3B8]">
                  {t.quizView.accuracyLabel}
                </div>
                <div className="text-2xl font-mono tabular-nums font-bold text-[#34D399]">
                  {accuracyPct}%
                </div>
              </div>
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#38BDF8] text-[#0B1320] text-xs font-semibold hover:bg-[#7DD3FC] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.quizView.retakeQuiz}</span>
              </button>
            </div>
          </div>

          {/* Stage-by-Stage Performance Breakdown */}
          {scope === 'all' && (
            <div className="space-y-3">
              <h4 className="text-base font-semibold text-[#F8FAFC]">
                {t.quizView.stageBreakdownTitle}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {QUIZ_STAGES.map((st) => {
                  const stageQs = activeQuestions.filter((q) => q.stage === st.id);
                  const stageAns = answers.filter((a) =>
                    stageQs.some((sq) => sq.id === a.questionId)
                  );
                  const stageCorrect = stageAns.filter((a) => a.isCorrect).length;
                  const stagePct =
                    stageQs.length > 0
                      ? Math.round((stageCorrect / stageQs.length) * 100)
                      : 0;
                  return (
                    <div
                      key={st.id}
                      className="bg-[#131F33] border border-[#243654] rounded-xl p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                        <span>
                          {t.quizView.stagePrefix} 0{st.id} · {st.era}
                        </span>
                        <span className="font-mono tabular-nums text-[#38BDF8] font-semibold">
                          {stageCorrect} / {stageQs.length} ({stagePct}%)
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-[#F8FAFC]">
                        {st.title[language]}
                      </div>
                      <div className="w-full h-2 bg-[#0B1320] border border-[#243654] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#34D399] transition-all duration-200"
                          style={{ width: `${stagePct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Concept Review List */}
          <div className="bg-[#131F33] border border-[#243654] rounded-xl p-5 sm:p-6 space-y-4">
            <h4 className="text-base font-semibold text-[#F8FAFC]">
              {t.quizView.reviewTitle}
            </h4>
            <div className="divide-y divide-[#243654]">
              {activeQuestions.map((q) => {
                const rec = answers.find((a) => a.questionId === q.id);
                const passed = Boolean(rec?.isCorrect);
                return (
                  <div
                    key={q.id}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-3xl">
                      <div className="flex items-center gap-2 text-xs">
                        {passed ? (
                          <CheckCircle2
                            className="w-4 h-4 text-[#6EE7B7] shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="w-4 h-4 text-[#FCA5A5] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-[#94A3B8]">
                          {q.pioneerRef} ·{' '}
                          <span className="font-mono text-[#34D399]">
                            {q.formulaRef}
                          </span>
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-[#F8FAFC]">
                        {q.question[language]}
                      </div>
                      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                        {q.explanation[language]}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onLoadStageInSimulator(q.simulatorStage)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0B1320] border border-[#243654] hover:border-[#38BDF8] text-xs font-medium text-[#38BDF8] whitespace-nowrap shrink-0 cursor-pointer self-start"
                    >
                      <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.quizView.testInSimulator}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
