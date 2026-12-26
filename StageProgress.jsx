import React from 'react';
import { Lock, Check } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../data/birthdayConfig';

export default function StageProgress({
  currentStage,
  highestUnlocked,
  onSelectStage,
}) {
  return (
    <nav
      aria-label="Birthday surprise journey stages"
      className="w-full max-w-4xl mx-auto px-3 pt-4 pb-2 relative z-20"
    >
      <div className="glass-card rounded-full px-3 py-2 sm:px-5 sm:py-2.5 flex items-center justify-between gap-1.5 sm:gap-2 overflow-x-auto">
        {BIRTHDAY_CONFIG.stages.map((stage, index) => {
          const isCurrent = currentStage === stage.id;
          const isUnlocked = stage.id <= highestUnlocked;
          const isCompleted =
            stage.id < highestUnlocked || (stage.id === 6 && currentStage === 6);

          return (
            <React.Fragment key={stage.id}>
              <button
                type="button"
                onClick={() => isUnlocked && onSelectStage(stage.id)}
                disabled={!isUnlocked}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Stage ${stage.id}: ${stage.shortLabel}${
                  isUnlocked ? '' : ' (Locked)'
                }`}
                className={`group flex items-center gap-1.5 rounded-full px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 text-xs sm:text-sm font-bold transition-all duration-300 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                  isCurrent
                    ? 'bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 text-white shadow-[0_0_16px_rgba(244,114,182,0.55)] scale-[1.03]'
                    : isUnlocked
                    ? 'bg-white/10 text-pink-100 hover:bg-pink-400/25 cursor-pointer border border-pink-300/30'
                    : 'bg-white/5 text-purple-300/45 cursor-not-allowed border border-white/10'
                }`}
              >
                <span className="text-sm sm:text-base leading-none" aria-hidden="true">
                  {stage.emoji}
                </span>
                <span className="hidden md:inline font-display">{stage.shortLabel}</span>
                <span className="md:hidden font-display">{stage.id}</span>
                {!isUnlocked && (
                  <Lock className="w-3 h-3 opacity-60 shrink-0" aria-hidden="true" />
                )}
                {isUnlocked && !isCurrent && isCompleted && (
                  <Check className="w-3 h-3 text-pink-300 shrink-0" aria-hidden="true" />
                )}
              </button>

              {index < BIRTHDAY_CONFIG.stages.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`h-[2px] flex-1 min-w-[8px] rounded-full transition-colors duration-300 ${
                    stage.id < highestUnlocked
                      ? 'bg-gradient-to-r from-pink-400 to-purple-400'
                      : 'bg-pink-300/20'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
}
