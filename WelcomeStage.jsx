import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart } from 'lucide-react';
import { PastelBow, PrincessCrown } from '../components/PastelDecorations';
import { BIRTHDAY_CONFIG } from '../data/birthdayConfig';

export default function WelcomeStage({ onOpenSurprise }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ff85b3', '#fbcfe8', '#d8b4fe', '#fde68a', '#fda4af'],
    });
    setTimeout(() => {
      onOpenSurprise();
    }, 650);
  };

  return (
    <section
      aria-labelledby="welcome-heading"
      className="animate-stage-enter w-full max-w-2xl mx-auto px-4 py-6 sm:py-10 flex flex-col items-center text-center relative z-10"
    >
      <div className="glass-card rounded-[2.2rem] px-6 py-9 sm:px-12 sm:py-12 w-full relative overflow-hidden">
        <div className="flex justify-center mb-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-pink-500/20 border border-pink-300/35 px-4 py-1.5 text-xs sm:text-sm font-bold text-pink-100 shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-200" aria-hidden="true" />
            <span>{BIRTHDAY_CONFIG.birthdayDate} • Starry Birthday Edition</span>
            <span aria-hidden="true">🌷</span>
          </div>
        </div>

        <div className="flex justify-center mb-2">
          <PrincessCrown className="w-14 h-11 animate-float-slow drop-shadow-[0_0_12px_rgba(253,230,138,0.45)]" />
        </div>

        <p className="font-display text-base sm:text-xl font-semibold text-pink-200 tracking-wide mb-2">
          Someone special has a surprise waiting for her... 💌
        </p>

        <h1
          id="welcome-heading"
          className="font-display text-4xl sm:text-5xl md:text-[3.3rem] font-bold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-200 to-purple-200 text-glow-pink mb-6"
        >
          For Our Birthday Princess Saloni 👑🎀
        </h1>

        {/* Cute animated interactive envelope */}
        <div className="my-6 flex justify-center">
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Animated birthday envelope — tap to open your surprise"
            className={`group relative w-52 h-36 sm:w-60 sm:h-40 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded-2xl transition-transform duration-500 ${
              isOpening ? 'scale-110 -translate-y-2' : 'animate-envelope hover:scale-105'
            }`}
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-pink-500/35 via-fuchsia-400/30 to-purple-500/35 blur-xl group-hover:opacity-100 opacity-80 transition-opacity" />

            <div className="relative w-full h-full rounded-2xl bg-gradient-to-b from-[#fff2f8] to-[#ffd9eb] border-2 border-pink-300/90 shadow-[0_14px_34px_-8px_rgba(244,114,182,0.55)] overflow-hidden">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20 transition-transform duration-300 group-hover:scale-110">
                <PastelBow className="w-16 h-10" />
              </div>

              <div
                className={`absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-pink-200 to-pink-100 border-b border-pink-300/70 transition-transform duration-500 origin-top z-10 ${
                  isOpening ? '-scale-y-75 opacity-85' : 'group-hover:-scale-y-90'
                }`}
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
              />

              <div
                className={`absolute left-4 right-4 bottom-3 h-24 rounded-xl bg-white/95 border border-pink-200 shadow-sm flex flex-col items-center justify-center transition-transform duration-500 ${
                  isOpening ? '-translate-y-5' : 'group-hover:-translate-y-2'
                }`}
              >
                <span className="font-script text-xl text-pink-500">
                  For Saloni
                </span>
                <span className="text-[11px] font-extrabold text-rose-400 tracking-wider uppercase mt-0.5">
                  Tap to unseal 💗
                </span>
              </div>

              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/4 z-20 w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 border-2 border-white shadow-md flex items-center justify-center">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
            </div>
          </button>
        </div>

        <p className="text-sm sm:text-base text-pink-100/85 max-w-md mx-auto mb-7 leading-relaxed font-semibold">
          Six dreamy little chapters of love, giggles, and starlight made just for you, pookie. 🧸🦋✨
        </p>

        <button
          type="button"
          onClick={handleOpen}
          className="btn-princess rounded-full px-8 py-3.5 sm:px-10 sm:py-4 text-base sm:text-lg font-bold tracking-wide inline-flex items-center gap-2.5 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
        >
          <span>Open Your Surprise</span>
          <span aria-hidden="true" className="text-xl">💌✨</span>
        </button>

        <p className="mt-4 text-xs text-pink-200/75 font-semibold">
          Tip: Turn sound on for the sweetest birthday melody 🎶
        </p>
      </div>
    </section>
  );
}
