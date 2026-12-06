import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Photo, Btn, RichText, fx } from './ui.jsx'
import { BIRTHDAY_DATE, HER, ME, WELCOME, WONDERS, LITTLE, FINAL_SHAYARI } from './content.js'

export function Start({ onBegin, next }) {
  return (
    <div className="max-w-xl mx-auto text-center flex flex-col items-center gap-4 sm:gap-5 py-1">
      <motion.span
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass px-3.5 py-1.5 rounded-full text-[11px] sm:text-sm tracking-[0.18em] uppercase text-amber-200"
      >
        ✨ {BIRTHDAY_DATE} · Birthday Edition ✨
      </motion.span>
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1 }}
        className="w-52 sm:w-64 max-h-[44dvh] aspect-[9/16] overflow-hidden rounded-t-[999px] rounded-b-3xl border-2 border-amber-300/70 shadow-[0_0_70px_rgba(251,191,36,0.38)]"
      >
        <Photo name="start" className="w-full h-full" />
      </motion.div>
      <h1 className="script text-4xl sm:text-6xl glow leading-tight px-2">
        Happy Birthday{HER ? `, ${HER}` : ''}
      </h1>
      <div className="glass rounded-3xl px-4 py-5 sm:px-6 sm:py-6 max-w-lg w-full text-amber-50/95 text-sm sm:text-base leading-relaxed sm:leading-loose whitespace-pre-line">
        <RichText text={WELCOME} />
      </div>
      <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2.2 }}>
        <Btn
          className="text-base sm:text-lg"
          onClick={() => {
            onBegin()
            next()
          }}
        >
          Click With love & smile ✨
        </Btn>
      </motion.div>
    </div>
  )
}

const A = {
  sway: { rotate: [-3, 3, -3] },
  pulse: { scale: [1, 1.03, 1] },
  float: { y: [0, -8, 0] },
  shimmer: { rotate: [0, 1.5, -1.5, 0], scale: [1, 1.02, 1] },
  glow: {
    filter: [
      'drop-shadow(0 0 8px rgba(251,191,36,0.4))',
      'drop-shadow(0 0 22px rgba(251,191,36,0.8))',
      'drop-shadow(0 0 8px rgba(251,191,36,0.4))',
    ],
  },
}

const FRAMES = {
  mirror: {
    wrap: 'mx-auto w-56 sm:w-64 max-h-[46dvh] aspect-[9/16] relative overflow-hidden rounded-t-[999px] rounded-b-3xl border-2 border-amber-300/75 shadow-[0_0_55px_rgba(251,191,36,0.36)]',
    badge: '✨',
  },
  floral: {
    wrap: 'mx-auto w-56 sm:w-64 max-h-[46dvh] aspect-[9/16] relative overflow-hidden rounded-[2.4rem] border-2 border-rose-300/75 shadow-[0_0_50px_rgba(244,114,182,0.34)]',
    badge: '🌸',
  },
  moonlight: {
    wrap: 'mx-auto w-56 sm:w-64 max-h-[46dvh] aspect-[9/16] relative overflow-hidden rounded-tl-[3.2rem] rounded-br-[3.2rem] rounded-tr-2xl rounded-bl-2xl border-2 border-indigo-300/65 shadow-[0_0_50px_rgba(165,180,252,0.3)]',
    badge: '🌙',
  },
  cinema: {
    wrap: 'mx-auto w-60 sm:w-72 max-h-[48dvh] aspect-[9/16] relative overflow-hidden rounded-3xl border-2 border-amber-200/75 shadow-[0_0_55px_rgba(251,191,36,0.32)] bg-black/55',
    badge: '🎬',
  },
  polaroid: {
    wrap: 'mx-auto w-56 sm:w-64 max-h-[46dvh] aspect-[9/16] relative overflow-hidden rounded-xl border-[6px] border-[#fffdf7] shadow-[0_18px_45px_rgba(0,0,0,0.65)] -rotate-1',
    badge: '💫',
  },
}

function Showcase({ items, title, sub }) {
  const [i, setI] = useState(0)
  const safeI = Math.min(i, Math.max(0, items.length - 1))
  const it = items[safeI]
  const frame = FRAMES[it.frame] || FRAMES.mirror
  return (
    <div className="max-w-3xl mx-auto text-center">
      <p className="text-[11px] sm:text-sm text-amber-300/85 tracking-widest uppercase px-2">{sub}</p>
      <h2 className="script text-3xl sm:text-5xl glow mt-1.5">{title}</h2>
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-3.5 px-1 sm:justify-center snap-x">
        {items.map((x, k) => (
          <button
            key={x.t}
            onClick={() => setI(k)}
            className={`shrink-0 snap-center min-h-[38px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm border transition ${k === i
              ? 'bg-amber-300 text-stone-900 border-amber-300 font-semibold shadow-md'
              : 'border-amber-300/40 hover:border-amber-200'
              }`}
          >
            {x.icon} {x.t}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35 }}
          className="glass rounded-3xl p-4 sm:p-8"
        >
          <motion.div
            animate={it.video ? {} : A[it.anim]}
            transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            className={frame.wrap}
          >
            <Photo name={it.img} video={Boolean(it.video)} className="w-full h-full" />
            {!it.video && (
              <span className="absolute bottom-2.5 right-3 z-20 text-base drop-shadow pointer-events-none">
                {frame.badge}
              </span>
            )}
          </motion.div>

          <div className="mt-4">
            <span className="text-[11px] uppercase tracking-[0.2em] text-amber-300/75">{it.t}</span>
            <h3 className="hindi text-xl sm:text-3xl text-amber-200 font-semibold mt-1 glow">
              {it.title}
            </h3>
          </div>

          <div className="mt-4 space-y-3 max-w-xl mx-auto">
            {it.shayari.map((stanza, idx) => (
              <p
                key={idx}
                className="hindi whitespace-pre-line text-[15px] sm:text-lg leading-[1.85] text-amber-50/95 bg-white/[0.03] border border-amber-200/10 rounded-2xl px-3.5 sm:px-5 py-3"
              >
                {stanza}
              </p>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-center gap-3 mt-5">
        <Btn className="flex-1 max-w-[140px]" disabled={i === 0} onClick={() => setI(i - 1)}>
          ← Back
        </Btn>
        <Btn className="flex-1 max-w-[140px]" disabled={i === items.length - 1} onClick={() => setI(i + 1)}>
          Next →
        </Btn>
      </div>
      <p className="text-xs text-amber-200/65 mt-3">
        {i + 1} of {items.length}
        {i === items.length - 1 ? ' — tap Next below for the next chapter' : ''}
      </p>
    </div>
  )
}

export const Wonders = () => (
  <Showcase
    items={WONDERS}
    title="Aapki Khoobsurati Ke Rang"
    sub="Sirf Roshani — har andaaz ek kahani"
  />
)

export const Little = () => (
  <Showcase
    items={LITTLE}
    title="Chhoti Chhoti Baatein"
    sub="Woh pyaari details jo sabse khaas lagti hain"
  />
)

export function Final({ next }) {
  const [s, setS] = useState(0)

  useEffect(() => {
    if (s !== 1) return
    const t = setTimeout(() => {
      fx('skyshot')
      fx('confetti')
    }, Math.min(FINAL_SHAYARI.length * 450 + 500, 4200))
    return () => clearTimeout(t)
  }, [s])

  if (s === 0) {
    return (
      <div className="fixed inset-0 z-10 flex items-center justify-center overflow-hidden bg-black">
        {/* Full-display ambient blurred photo backdrop */}
        <img
          src="/images/final-best-photo.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-50 pointer-events-none"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_25%,rgba(0,0,0,0.75)_90%)] pointer-events-none" />

        {/* Full-display uncropped image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative z-10 w-full h-full flex items-center justify-center px-2 pt-16 pb-20 sm:pt-20 sm:pb-24"
        >
          <img
            src="/images/final-best-photo.jpg"
            alt={`Princess ${HER}`}
            className="max-w-full max-h-full w-auto h-full object-contain rounded-2xl shadow-[0_0_80px_rgba(251,191,36,0.35)]"
          />
        </motion.div>

        {/* Bottom glass overlay above nav bar */}
        <div className="absolute inset-x-0 bottom-16 sm:bottom-20 z-20 px-4 text-center pointer-events-none">
          <div className="inline-block glass rounded-3xl px-5 py-4 sm:px-8 sm:py-5 bg-black/55 pointer-events-auto shadow-[0_10px_40px_rgba(0,0,0,0.7)]">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-amber-300/90">
              ⭐ {BIRTHDAY_DATE} · Princess {HER} 🌹
            </p>
            <h2 className="script text-3xl sm:text-5xl glow mt-1">Always Keep Smiling ✨</h2>
            <div className="mt-3">
              <Btn onClick={() => setS(1)}>Zara Khud Ko Dekh Meri Nazar Se ✨</Btn>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid lg:grid-cols-[290px_1fr] gap-6 sm:gap-8 items-center">
        {/* Framed full-fit portrait beside/above Final Shayari */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto w-52 sm:w-64 lg:w-full"
        >
          <div className="aspect-[9/16] overflow-hidden rounded-t-[999px] rounded-b-3xl border-2 border-amber-300/75 shadow-[0_0_60px_rgba(251,191,36,0.35)] relative bg-black/40">
            <Photo name="final-best-photo" className="w-full h-full" />
            <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/85 via-black/40 to-transparent pt-10 pb-3 text-center">
              <span className="script text-2xl text-amber-200 glow">Princess {HER} 🌹</span>
            </div>
          </div>
        </motion.div>

        {/* Final Shayari Card */}
        <div>
          <div className="glass rounded-3xl p-5 sm:p-9 shadow-[0_0_80px_rgba(251,191,36,0.25)] text-center">
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-300/15 border border-amber-300/30 text-[11px] sm:text-xs tracking-widest uppercase text-amber-200 mb-5">
              ✨ {BIRTHDAY_DATE} · Birthday Shayari ✨
            </span>
            {FINAL_SHAYARI.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.45, duration: 0.65 }}
                className={`hindi whitespace-pre-line leading-loose text-base sm:text-lg mb-4 sm:mb-5 ${i === 0 || i === FINAL_SHAYARI.length - 1
                  ? 'text-lg sm:text-2xl text-amber-200 font-semibold'
                  : 'text-amber-50/95'
                  }`}
              >
                <RichText text={p} />
              </motion.p>
            ))}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: Math.min(FINAL_SHAYARI.length * 0.45, 3.8) }}
              className="script text-2xl sm:text-3xl text-right text-amber-300 glow mt-4"
            >
              — {ME}
            </motion.p>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: Math.min(FINAL_SHAYARI.length * 0.45 + 0.2, 4) }}
        className="text-center mt-7"
      >
        <h2 className="script text-3xl sm:text-5xl glow px-2">
          ⭐ Happy Birthday, {HER} · {BIRTHDAY_DATE} 🌹
        </h2>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Btn
            onClick={() => {
              fx('skyshot')
              fx('confetti')
            }}
          >
            Celebrate Again 🎆
          </Btn>
          <button
            type="button"
            onClick={() => setS(0)}
            className="min-h-[44px] px-5 py-2.5 rounded-full glass text-sm font-semibold text-amber-200 hover:bg-white/15 transition"
          >
            ← Full Photo
          </button>
          {next && (
            <Btn onClick={next}>Special Spotify Gift 🎧 →</Btn>
          )}
        </div>
      </motion.div>
    </div>
  )
}
