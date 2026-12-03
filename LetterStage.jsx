import React, { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { PastelBow } from '../components/PastelDecorations';
import { BIRTHDAY_CONFIG } from '../data/birthdayConfig';

export default function LetterStage({ onNext }) {
  const [unfoldKey, setUnfoldKey] = useState(0);
  const [isOpened, setIsOpened] = useState(true);

  const replayAnimation = () => {
    setIsOpened(false);
    setTimeout(() => {
      setUnfoldKey((k) => k + 1);
      setIsOpened(true);
    }, 120);
  };

  return (
    <section
      aria-labelledby="letter-heading"
      className="animate-stage-enter w-full max-w-3xl mx-auto px-4 py-4 sm:py-8 relative z-10"
    >
      <div className="glass-card rounded-[2.2rem] p-5 sm:p-10 relative overflow-hidden">
        <div className="flex flex-col items-center mb-4">
          <PastelBow className="w-16 h-10 -mt-1 mb-1 animate-ribbon" />
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-pink-300">
            Chapter II • A Note Under The Stars
          </span>
        </div>

        {isOpened && (
          <article
            key={unfoldKey}
            className="animate-letter-unfold bg-gradient-to-b from-[#2b1448]/90 to-[#1f0d36]/95 border-2 border-pink-300/35 rounded-3xl p-6 sm:p-9 shadow-[0_14px_40px_-14px_rgba(244,114,182,0.3)] relative"
          >
            <span
              aria-hidden="true"
              className="absolute top-4 right-5 text-2xl opacity-85 animate-butterfly"
            >
              🦋
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-5 text-xl opacity-80"
            >
              🌷
            </span>

            <h2
              id="letter-heading"
              className="font-script text-3xl sm:text-4xl text-pink-300 text-glow-pink mb-5"
            >
              Heyyy Pookie! 🥹💕
            </h2>

            <div className="space-y-4 text-pink-50/95 text-[15px] sm:text-base leading-relaxed font-semibold">
              <p>
                Happy Birthday, our sweetest Princess Saloni! Today,{' '}
                <strong className="text-pink-300 font-extrabold">28 November 2026</strong>, is dedicated completely to celebrating the wonderful soul you are and every little bit of warmth you bring into this world. 🎀👑
              </p>

              <p>
                Thank you for being the kind of friend who makes hard days softer, quiet moments brighter, and ordinary memories feel like pure magic. Having you around is genuinely one of life’s gentlest blessings—your kindness, your laugh, your care, and your adorable pookie energy mean more than a thousand cards could ever fit. 🧸💗
              </p>

              <div className="my-5 rounded-2xl bg-gradient-to-r from-pink-500/20 via-rose-400/20 to-purple-500/20 border border-pink-300/40 px-5 py-4 text-center shadow-inner">
                <p className="font-display text-xl sm:text-2xl font-bold text-pink-100 text-glow-pink">
                  “You deserve all the happiness in the world! Today is all about YOU!”
                </p>
              </div>

              <p>
                So take a deep breath, smile your prettiest smile, and let yourself be spoiled with love tonight—because the rest of your surprises are just getting started. ✨🌷
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between flex-wrap gap-3 border-t border-pink-300/20 pt-4">
              <p className="font-script text-2xl text-pink-300">
                With endless love &amp; hugs 💌
              </p>

              <button
                type="button"
                onClick={replayAnimation}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-100 hover:text-white bg-pink-500/20 hover:bg-pink-500/35 px-3.5 py-1.5 rounded-full border border-pink-300/35 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Letter Reveal</span>
              </button>
            </div>
          </article>
        )}

        {/* Mini polaroid keepsake strip */}
        <div className="mt-7">
          <p className="text-center font-display text-xs font-bold uppercase tracking-widest text-pink-200/90 mb-3">
            Little Birthday Keepsakes 🎀
          </p>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            {BIRTHDAY_CONFIG.media.memoryPhotos.map((photo, index) => (
              <figure
                key={photo.src}
                className={`bg-white/95 p-1.5 sm:p-2.5 rounded-2xl border-2 border-pink-200/80 shadow-lg transition-transform duration-300 hover:scale-105 ${
                  index === 0
                    ? '-rotate-2'
                    : index === 1
                    ? 'rotate-1'
                    : 'rotate-2'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full aspect-[4/4.3] object-cover rounded-xl bg-pink-50"
                />
                <figcaption className="mt-1.5 font-display text-[10px] sm:text-xs font-bold text-center text-rose-800 truncate">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onNext}
            className="btn-princess rounded-full px-8 py-3.5 text-base font-bold inline-flex items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
          >
            <span>Next: Pookie Mini-Game 🧸</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
