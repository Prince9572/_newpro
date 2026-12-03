import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Flame, RotateCcw, Sparkles } from 'lucide-react';
import { PrincessCrown } from '../components/PastelDecorations';

const INITIAL_CANDLES = [true, true, true, true, true];

export default function FinaleStage({ onReplay }) {
  const [candlesLit, setCandlesLit] = useState(INITIAL_CANDLES);
  const [wishMade, setWishMade] = useState(false);

  const anyLit = candlesLit.some(Boolean);

  const fireGrandConfetti = () => {
    const colors = ['#ff7eb6', '#fbcfe8', '#d8b4fe', '#fde68a', '#fda4af'];
    confetti({ particleCount: 95, spread: 90, origin: { x: 0.25, y: 0.6 }, colors });
    confetti({ particleCount: 95, spread: 90, origin: { x: 0.75, y: 0.6 }, colors });
    setTimeout(() => {
      confetti({ particleCount: 120, spread: 115, origin: { y: 0.48 }, colors });
    }, 280);
  };

  const blowOneCandle = (idx) => {
    if (!candlesLit[idx]) return;
    const updated = candlesLit.map((lit, i) => (i === idx ? false : lit));
    setCandlesLit(updated);
    if (!updated.some(Boolean)) {
      setWishMade(true);
      fireGrandConfetti();
    }
  };

  const blowAllCandles = () => {
    if (!anyLit) return;
    setCandlesLit([false, false, false, false, false]);
    setWishMade(true);
    fireGrandConfetti();
  };

  const relightCandles = () => {
    setCandlesLit([true, true, true, true, true]);
    setWishMade(false);
  };

  return (
    <section
      aria-labelledby="finale-heading"
      className="animate-stage-enter w-full max-w-3xl mx-auto px-4 py-4 sm:py-8 relative z-10"
    >
      <div className="glass-card rounded-[2.2rem] p-6 sm:p-10 text-center">
        <div className="flex justify-center mb-2">
          <PrincessCrown className="w-14 h-11 animate-float-slow drop-shadow-[0_0_12px_rgba(253,230,138,0.5)]" />
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/20 border border-pink-300/35 px-4 py-1 text-xs font-bold text-pink-100 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-amber-200" />
          <span>28 November 2026 • Wish Upon The Stars</span>
        </span>

        {/* Interactive Glowing Birthday Cake */}
        <div className="my-4 flex flex-col items-center">
          <div className="relative pt-14 pb-2 px-6">
            <div className="flex items-end justify-center gap-4 sm:gap-5 relative z-20 -mb-2">
              {candlesLit.map((lit, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => blowOneCandle(idx)}
                  aria-label={
                    lit
                      ? `Blow out candle ${idx + 1}`
                      : `Candle ${idx + 1} blown out`
                  }
                  className="relative flex flex-col items-center cursor-pointer group focus:outline-none"
                >
                  <div className="h-9 relative w-6">
                    {lit ? (
                      <div className="animate-candle absolute bottom-0 left-1/2 w-4 h-7 rounded-full bg-gradient-to-t from-orange-400 via-amber-300 to-yellow-100 shadow-[0_0_22px_7px_rgba(251,191,36,0.85)]">
                        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-3 rounded-full bg-amber-500/80" />
                      </div>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 text-xs text-pink-200/80 animate-pulse"
                      >
                        ☁️
                      </span>
                    )}
                  </div>
                  <div className="w-0.5 h-2 bg-pink-100/80" />
                  <div
                    className={`w-3.5 h-11 rounded-t-md border border-white/75 shadow-sm transition-transform group-hover:scale-105 ${
                      idx % 2 === 0
                        ? 'bg-gradient-to-b from-pink-300 to-rose-400'
                        : 'bg-gradient-to-b from-purple-300 to-pink-400'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="mx-auto w-44 sm:w-52 h-14 rounded-t-3xl bg-gradient-to-b from-pink-300 to-pink-400 border-2 border-pink-100/90 shadow-inner relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-5 bg-white/90 rounded-b-2xl flex justify-around items-end">
                <span className="w-4 h-3 bg-white/95 rounded-b-full translate-y-1.5" />
                <span className="w-5 h-4 bg-white/95 rounded-b-full translate-y-2" />
                <span className="w-4 h-3 bg-white/95 rounded-b-full translate-y-1.5" />
                <span className="w-5 h-4 bg-white/95 rounded-b-full translate-y-2" />
              </div>
              <div className="absolute bottom-2 inset-x-0 flex justify-center gap-3 text-xs">
                <span>💗</span>
                <span>🎀</span>
                <span>💗</span>
              </div>
            </div>

            <div className="mx-auto w-60 sm:w-72 h-20 rounded-2xl bg-gradient-to-b from-rose-300 via-pink-300 to-purple-300 border-2 border-pink-100/90 shadow-[0_12px_30px_rgba(244,114,182,0.4)] relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-6 bg-pink-50/95 rounded-b-2xl flex justify-around items-end">
                <span className="w-5 h-3.5 bg-pink-50 rounded-b-full translate-y-1.5" />
                <span className="w-6 h-4 bg-pink-50 rounded-b-full translate-y-2" />
                <span className="w-5 h-3.5 bg-pink-50 rounded-b-full translate-y-1.5" />
                <span className="w-6 h-4 bg-pink-50 rounded-b-full translate-y-2" />
                <span className="w-5 h-3.5 bg-pink-50 rounded-b-full translate-y-1.5" />
              </div>
              <div className="absolute bottom-2.5 inset-x-0 text-center font-script text-lg text-rose-900">
                Princess Saloni 👑
              </div>
            </div>

            <div className="mx-auto w-72 sm:w-80 h-4 rounded-full bg-gradient-to-r from-pink-200/80 via-white/95 to-purple-200/80 border border-pink-200 shadow-[0_0_24px_rgba(249,168,212,0.45)]" />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {anyLit ? (
              <button
                type="button"
                onClick={blowAllCandles}
                className="btn-princess rounded-full px-7 py-3 text-sm sm:text-base font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Flame className="w-4 h-4" />
                <span>Make a Wish &amp; Blow Out Candles! 🌬️✨</span>
              </button>
            ) : (
              <div className="flex flex-col items-center gap-2 animate-stage-enter">
                <p className="font-display text-base sm:text-lg font-bold text-pink-200 text-glow-pink">
                  Yay!! May every single wish you just made come true, Princess! 🥳💗✨
                </p>
                <button
                  type="button"
                  onClick={relightCandles}
                  className="rounded-full px-5 py-2 text-xs font-bold text-pink-100 bg-white/10 hover:bg-white/20 border border-pink-300/35 cursor-pointer"
                >
                  Relight Candles 🕯️
                </button>
              </div>
            )}
          </div>
          {anyLit && (
            <p className="mt-2 text-xs text-pink-200/75 font-semibold">
              (Tap individual candles or click the button to blow them all out!)
            </p>
          )}
        </div>

        {/* Final Emotional Message Card */}
        <article
          className={`mt-6 rounded-3xl bg-gradient-to-b from-[#2b1448]/85 to-[#1f0d36]/95 border-2 border-pink-300/35 p-6 sm:p-8 text-left sm:text-center shadow-inner transition-all duration-500 ${
            wishMade ? 'ring-2 ring-pink-300/60 shadow-[0_0_32px_rgba(244,114,182,0.3)]' : ''
          }`}
        >
          <h2
            id="finale-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-200 to-purple-200 text-glow-pink mb-4 text-center"
          >
            Happy Birthday, Princess Saloni! 👑🎂💗
          </h2>

          <div className="space-y-4 text-pink-50/95 text-[15px] sm:text-base leading-relaxed font-semibold max-w-2xl mx-auto">
            <p>
              Stay blessed, keep smiling, and never stop being the adorable pookie you are! 🧸✨
            </p>
            <p>
              You were there with me during moments when life wasn&apos;t easy. Your support and presence meant more than words can express. I genuinely wish you endless happiness, success, beautiful memories, and everything your heart desires.
            </p>
            <p className="font-display font-bold text-pink-200 text-glow-pink text-lg sm:text-xl pt-1">
              Keep shining, Princess. You deserve the absolute best! 🥹💗
            </p>
          </div>
        </article>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-pink-500/25 text-pink-100 border-2 border-pink-300/45 px-7 py-3 text-sm sm:text-base font-display font-bold shadow-sm transition-all hover:scale-105 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Replay Birthday Surprise 🎀</span>
          </button>
        </div>
      </div>
    </section>
  );
}
