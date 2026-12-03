import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../data/birthdayConfig';

export default function QuizStage({ onNext }) {
  const questions = BIRTHDAY_CONFIG.quizQuestions;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = questions[currentIdx];
  const progressPercent = isCompleted
    ? 100
    : Math.round(((currentIdx + (selectedOption ? 1 : 0)) / questions.length) * 100);

  const handleSelectOption = (option) => {
    if (selectedOption) return;
    setSelectedOption(option);
    setScore((prev) => prev + 25);

    confetti({
      particleCount: 30,
      spread: 58,
      origin: { y: 0.65 },
      colors: ['#f9a8d4', '#d8b4fe', '#fde68a', '#fda4af'],
    });
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsCompleted(true);
      confetti({
        particleCount: 95,
        spread: 90,
        origin: { y: 0.55 },
        colors: ['#ff85b3', '#fbcfe8', '#c084fc', '#fde68a'],
      });
    }
  };

  const handleRetake = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setIsCompleted(false);
  };

  return (
    <section
      aria-labelledby="quiz-heading"
      className="animate-stage-enter w-full max-w-2xl mx-auto px-4 py-4 sm:py-8 relative z-10"
    >
      <div className="glass-card rounded-[2.2rem] p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/20 border border-pink-300/35 px-3.5 py-1 text-xs font-bold text-pink-100">
            <span>🧸</span>
            <span>Pookie Friendship Quiz</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/25 border border-purple-300/35 px-3.5 py-1 text-xs font-bold text-purple-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>Pookie Score: {score}%</span>
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs font-bold text-pink-200/85 mb-1.5">
            <span>
              {isCompleted
                ? 'All Questions Completed! 🎉'
                : `Question ${currentIdx + 1} of ${questions.length}`}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="w-full h-3 rounded-full bg-white/10 overflow-hidden border border-pink-300/25"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 transition-all duration-500 shadow-[0_0_12px_rgba(244,114,182,0.7)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {!isCompleted ? (
          <div>
            <div className="text-center mb-6">
              <div className="text-4xl mb-2" aria-hidden="true">
                {currentQuestion.emoji}
              </div>
              <h2
                id="quiz-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-pink-100 text-glow-pink leading-snug"
              >
                {currentQuestion.question}
              </h2>
            </div>

            <div className="space-y-3">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedOption?.id === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectOption(option)}
                    disabled={Boolean(selectedOption)}
                    className={`w-full text-left rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 border-2 transition-all duration-250 flex items-center justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                      isSelected
                        ? 'bg-gradient-to-r from-pink-500/35 to-purple-500/35 border-pink-300 shadow-[0_0_20px_rgba(244,114,182,0.35)] scale-[1.01] text-white'
                        : selectedOption
                        ? 'bg-white/5 border-white/10 text-pink-200/45 cursor-default'
                        : 'bg-white/10 hover:bg-pink-400/20 border-pink-300/25 hover:border-pink-300/60 text-pink-50 cursor-pointer hover:translate-x-1'
                    }`}
                  >
                    <span className="font-bold text-sm sm:text-base">
                      {option.text}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="w-5 h-5 text-pink-300 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div className="mt-5 animate-stage-enter rounded-2xl bg-gradient-to-r from-pink-500/20 via-rose-500/15 to-purple-500/20 border border-pink-300/40 p-4 text-center">
                <p className="font-display text-base sm:text-lg font-bold text-pink-100 mb-3">
                  {selectedOption.reaction}
                </p>
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="btn-princess rounded-full px-7 py-2.5 text-sm sm:text-base font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    {currentIdx + 1 < questions.length
                      ? 'Next Question 🦋'
                      : 'See Your Result 👑'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-4 animate-stage-enter">
            <div className="text-5xl mb-3" aria-hidden="true">
              👑🎀🥳
            </div>
            <h2
              id="quiz-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-pink-100 text-glow-pink mb-3"
            >
              100% Certified Princess Pookie!
            </h2>
            <p className="text-pink-100/85 text-base font-semibold leading-relaxed max-w-md mx-auto mb-6">
              Official Verdict: Princess Saloni passed with{' '}
              <strong className="text-pink-300">unlimited cuteness &amp; golden-heart energy</strong>!
              Your next surprise is a sparkling scratch card waiting just for you! 🥹💗
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={onNext}
                className="btn-princess rounded-full px-8 py-3.5 text-base font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Unlock Scratch-to-Reveal Gift 🎁</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleRetake}
                className="rounded-full px-5 py-3 text-sm font-bold text-pink-100 bg-white/10 hover:bg-white/20 border border-pink-300/35 transition-colors cursor-pointer"
              >
                Play Again 🔄
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
