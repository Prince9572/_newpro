import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Btn, GiftBox, Photo, fx } from './ui.jsx'
import {
  BIRTHDAY_DATE,
  CAMERA_MEMORY,
  GALLERY_PICS,
  HER,
  SECRET_CODE,
  UNLOCK_MESSAGE,
} from './content.js'

export function IntroSplash({ onDone }) {
  const lines = [
    'Someone special has arrived…',
    'Loading memories…',
    'Collecting smiles…',
    'Preparing surprises…',
  ]
  useEffect(() => {
    const t = setTimeout(onDone, 12000)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      onClick={onDone}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center bg-[radial-gradient(circle_at_50%_40%,#2a1218,#080405_75%)] cursor-pointer"
    >
      <div className="space-y-3 mb-7">
        {lines.map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.55, duration: 0.5 }}
            className="text-sm sm:text-base italic text-amber-100/80 tracking-wide"
          >
            {line}
          </motion.p>
        ))}
      </div>
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.2, duration: 0.7 }}
        className="script text-4xl sm:text-6xl text-amber-200 glow leading-tight"
      >
        Happy Birthday, Princess 🌹
      </motion.h1>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 2.8 }}
        className="mt-8 text-xs uppercase tracking-[0.25em] text-amber-200/70"
      >
        Tap anywhere to enter ✨
      </motion.span>
    </motion.div>
  )
}

export function MysteryBox({ onBegin, next }) {
  const [opening, setOpening] = useState(false)

  const handleOpen = () => {
    if (opening) return
    setOpening(true)
    onBegin?.()
    fx('confetti')
    setTimeout(() => next(), 650)
  }

  return (
    <div className="max-w-lg mx-auto text-center flex flex-col items-center justify-center min-h-[calc(100dvh-13rem)] py-4">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <span className="glass px-3.5 py-1 rounded-full text-[11px] uppercase tracking-[0.22em] text-amber-200">
          ✨ {BIRTHDAY_DATE} · Mystery Box ✨
        </span>
        <h1 className="script text-4xl sm:text-6xl glow pt-2">Something Special</h1>
        <p className="text-xl sm:text-2xl text-amber-200/90 -mt-1">for You</p>
        <p className="text-xs sm:text-sm text-amber-100/70">A little birthday surprise awaits 🦋</p>
      </motion.div>

      <motion.div
        animate={opening ? { scale: 1.15, opacity: 0, y: -20 } : { scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="my-8"
      >
        <GiftBox
          accent="rose"
          label="Open Mystery Box 🎁"
          sub="Tap the box to begin"
          onOpen={handleOpen}
        />
      </motion.div>

      <Btn onClick={handleOpen}>Let&apos;s Begin →</Btn>
    </div>
  )
}

export function SecretLock({ unlocked, onUnlock, next }) {
  const [code, setCode] = useState('')
  const [shake, setShake] = useState(false)
  const [err, setErr] = useState('')
  const len = SECRET_CODE.length

  const handleDigit = (d) => {
    if (unlocked || code.length >= len) return
    const nextCode = code + d
    setCode(nextCode)
    setErr('')

    if (nextCode.length === len) {
      if (nextCode === SECRET_CODE) {
        fx('confetti')
        fx('skyshot')
        onUnlock()
      } else {
        setShake(true)
        setErr('Wrong code! Try again ✨')
        setTimeout(() => {
          setShake(false)
          setCode('')
        }, 450)
      }
    }
  }

  const handleBackspace = () => {
    if (unlocked) return
    setCode((c) => c.slice(0, -1))
    setErr('')
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key >= '0' && e.key <= '9') handleDigit(e.key)
      else if (e.key === 'Backspace') handleBackspace()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  return (
    <div className="max-w-md mx-auto text-center">
      {/* Pinned Polaroid Pic above Secret Code */}
      <motion.div
        initial={{ opacity: 0, y: -10, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ duration: 0.35 }}
        className="relative mx-auto w-32 sm:w-40 bg-amber-50 p-2 pb-4 rounded-md shadow-[0_14px_35px_rgba(0,0,0,0.6)] mb-4"
      >
        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-11 h-3.5 bg-rose-300/80 rounded-sm shadow-sm rotate-1 z-20" />
        <div className="aspect-[3/4] w-full overflow-hidden bg-stone-900 rounded-sm">
          <Photo name="lock-pic" fallback="start" className="w-full h-full" />
        </div>
        <p className="script text-stone-800 text-base sm:text-lg mt-1 leading-none">
          Princess {HER} ✨
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="locked"
            animate={shake ? { x: [-10, 10, -8, 8, 0] } : { x: 0 }}
            transition={{ duration: 0.28 }}
            className="glass rounded-3xl p-4 sm:p-6 shadow-[0_0_50px_rgba(244,114,182,0.22)]"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-amber-300/80">🔒 Secret Lock</p>
            <h2 className="script text-3xl sm:text-4xl glow mt-1">Enter Your Secret Code</h2>

            {/* 8-digit interactive slots */}
            <div className="flex justify-center gap-1.5 sm:gap-2 my-4">
              {Array.from({ length: len }, (_, i) => {
                const filled = i < code.length
                const activeSlot = i === code.length
                return (
                  <motion.div
                    key={i}
                    animate={filled ? { scale: [1.15, 1] } : {}}
                    transition={{ duration: 0.14 }}
                    className={`w-8 h-10 sm:w-9 sm:h-11 rounded-xl border flex items-center justify-center text-base sm:text-lg font-bold transition-all duration-100 ${
                      filled
                        ? 'bg-amber-300 text-stone-900 border-amber-200 shadow-[0_0_14px_rgba(251,191,36,0.65)]'
                        : activeSlot
                        ? 'bg-white/15 border-amber-300/80 text-amber-200/70 shadow-[0_0_10px_rgba(251,191,36,0.25)]'
                        : 'bg-white/10 border-amber-200/25 text-amber-200/40'
                    }`}
                  >
                    {filled ? code[i] : '•'}
                  </motion.div>
                )
              })}
            </div>

            {err && <p className="text-xs text-rose-300 mb-3 font-medium">{err}</p>}

            {/* Fast & Tactile Numeric Keypad */}
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5 max-w-[260px] mx-auto">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n) => (
                <motion.button
                  key={n}
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  transition={{ duration: 0.06 }}
                  onClick={() => handleDigit(n)}
                  className="h-12 rounded-2xl glass text-lg font-semibold text-amber-50 hover:bg-white/20 active:bg-amber-300 active:text-stone-900 transition-colors duration-75"
                >
                  {n}
                </motion.button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setCode('')
                  setErr('')
                }}
                className="h-12 rounded-2xl glass text-xs uppercase tracking-wider text-amber-200/80 hover:bg-white/15 active:scale-95 transition"
              >
                Clear
              </button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                transition={{ duration: 0.06 }}
                onClick={() => handleDigit('0')}
                className="h-12 rounded-2xl glass text-lg font-semibold text-amber-50 hover:bg-white/20 active:bg-amber-300 active:text-stone-900 transition-colors duration-75"
              >
                0
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                transition={{ duration: 0.06 }}
                onClick={handleBackspace}
                aria-label="Backspace"
                className="h-12 rounded-2xl bg-rose-500/85 text-white text-lg font-semibold hover:bg-rose-500 transition-colors duration-75"
              >
                ⌫
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="unlocked"
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="glass rounded-3xl p-6 sm:p-7 border-amber-300/50 shadow-[0_0_60px_rgba(251,191,36,0.3)] space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-300 text-stone-900 text-xs font-bold tracking-wider">
              🔓 UNLOCKED · 02·12·2007
            </div>
            <h2 className="script text-3xl sm:text-4xl text-amber-200 glow">
              Welcome, Princess {HER} ✨
            </h2>
            <p className="leading-loose text-amber-50/95 text-sm sm:text-base">{UNLOCK_MESSAGE}</p>
            <Btn onClick={next}>Capture a Moment 📸 →</Btn>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function CameraPrint({ next }) {
  const [clicked, setClicked] = useState(false)
  const [developing, setDeveloping] = useState(false)
  const [ready, setReady] = useState(false)
  const [flash, setFlash] = useState(false)

  const snapPhoto = () => {
    if (clicked) return
    setFlash(true)
    setClicked(true)
    setDeveloping(true)
    setTimeout(() => setFlash(false), 260)
    setTimeout(() => {
      setReady(true)
      fx('confetti')
    }, 1600)
  }

  return (
    <div className="max-w-md mx-auto text-center relative">
      {/* Camera flash overlay */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0.95 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-white pointer-events-none"
          />
        )}
      </AnimatePresence>

      <p className="text-xs uppercase tracking-[0.22em] text-amber-300/80">Capture a Moment</p>
      <h2 className="script text-4xl sm:text-5xl glow mt-1">Just for You</h2>
      <p className="text-xs sm:text-sm text-amber-100/75 mt-1">
        {!clicked
          ? 'Tap the retro camera to click & print a memory ✨'
          : ready
            ? 'Memory developed! Scroll down or continue 🖼️'
            : 'Developing your memory…'}
      </p>

      {/* Retro Instant Polaroid Camera */}
      <div className="mt-6 flex flex-col items-center relative">
        <motion.button
          type="button"
          onClick={snapPhoto}
          whileHover={!clicked ? { scale: 1.04 } : {}}
          whileTap={!clicked ? { scale: 0.95 } : {}}
          className="relative z-20 focus:outline-none cursor-pointer group"
          aria-label="Click camera to print photo"
        >
          {!clicked && (
            <motion.span
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 1.6 }}
              className="absolute -top-3 -right-4 z-30 bg-amber-300 text-stone-900 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-lg"
            >
              Tap me! 📸
            </motion.span>
          )}

          {/* Camera Body */}
          <div className="w-64 sm:w-72 h-44 rounded-3xl bg-gradient-to-b from-[#fef3c7] via-[#fde68a] to-[#f5e1a4] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.65)] border-2 border-amber-100/80 relative overflow-hidden">
            {/* Crimson leather lower band */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-[#881337] to-[#4c0519]" />
            {/* Rainbow / Gold accent stripe */}
            <div className="absolute left-6 top-0 bottom-0 w-2.5 bg-gradient-to-b from-amber-400 via-rose-500 to-amber-300 opacity-90" />

            {/* Top bar: viewfinder + flash + shutter button */}
            <div className="relative z-10 flex items-center justify-between px-4 pt-2">
              <div className="w-9 h-7 rounded-lg bg-stone-900 border-2 border-stone-400 flex items-center justify-center">
                <span className="w-3 h-3 rounded-full bg-sky-300/40" />
              </div>
              <div className="w-12 h-7 rounded-md bg-gradient-to-b from-slate-100 to-slate-300 border border-stone-500 shadow-inner flex items-center justify-center">
                <span className="w-8 h-3 rounded-sm bg-amber-200/70" />
              </div>
              <div className="w-8 h-8 rounded-full bg-rose-500 border-2 border-white shadow-md group-hover:bg-rose-400 transition" />
            </div>

            {/* Center Metallic Lens */}
            <div className="relative z-10 mt-2 mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-slate-200 via-slate-400 to-slate-600 p-2 shadow-[0_8px_20px_rgba(0,0,0,0.6)] flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-stone-950 border-4 border-stone-700 flex items-center justify-center relative overflow-hidden">
                <div className="w-10 h-10 rounded-full bg-[radial-gradient(circle_at_35%_35%,#60a5fa,#1e1b4b_65%,#000)]" />
                <span className="absolute top-3 left-4 w-3 h-3 rounded-full bg-white/60 blur-[1px]" />
              </div>
            </div>
          </div>

          {/* Camera Print Slot */}
          <div className="mx-auto w-56 h-3 bg-stone-950 rounded-b-lg border-x border-b border-amber-200/30 shadow-inner" />
        </motion.button>

        {/* Printing Polaroid Sliding Down Out of Camera */}
        <AnimatePresence>
          {clicked && (
            <motion.div
              initial={{ y: -150, opacity: 0, scale: 0.92 }}
              animate={{ y: -6, opacity: 1, scale: 1 }}
              transition={{ duration: 1.35, ease: 'easeOut' }}
              className="relative z-10 w-52 sm:w-60 bg-[#fffdf7] p-2.5 pb-6 rounded-md shadow-[0_20px_50px_rgba(0,0,0,0.75)] -mt-1"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-stone-900 rounded-sm relative">
                <motion.div
                  initial={{ filter: 'blur(10px) sepia(80%) brightness(0.6)' }}
                  animate={{
                    filter: ready
                      ? 'blur(0px) sepia(0%) brightness(1)'
                      : 'blur(4px) sepia(35%) brightness(0.85)',
                  }}
                  transition={{ duration: 1.5 }}
                  className="w-full h-full"
                >
                  <Photo
                    name={CAMERA_MEMORY.img}
                    className="w-full h-full"
                  />
                </motion.div>
              </div>
              <p className="script text-stone-800 text-xl mt-2 leading-tight">
                {CAMERA_MEMORY.caption}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Status pill + Continue */}
      <div className="mt-5 space-y-4">
        {developing && !ready && (
          <div className="inline-block glass px-4 py-2 rounded-full text-xs text-amber-200">
            🎞️ Developing your memory…
          </div>
        )}
        {ready && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <p className="text-sm sm:text-base text-amber-50/90 max-w-sm mx-auto leading-relaxed">
              {CAMERA_MEMORY.note}
            </p>
            <Btn onClick={next}>Open 10-Pic Gallery 🖼️ →</Btn>
          </motion.div>
        )}
      </div>
    </div>
  )
}

function CircularOrbit({ items, onSelect, paused }) {
  const [cur, setCur] = useState(0)
  const [dir, setDir] = useState(1)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setDir(1)
      setCur((c) => (c + 1) % items.length)
    }, 2700)
    return () => clearInterval(id)
  }, [paused, items.length])

  const step = (delta) => {
    setDir(delta)
    setCur((c) => (c + delta + items.length) % items.length)
  }

  const item = items[cur]

  return (
    <div className="relative mx-auto w-full max-w-xl py-4 select-none">
      {/* Subtle circular arc track — strictly one Polaroid moving in/out at a time */}
      <div className="relative h-[370px] sm:h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute w-[310px] sm:w-[440px] h-[220px] sm:h-[260px] rounded-full border border-dashed border-amber-300/20 pointer-events-none" />

        <AnimatePresence mode="wait" custom={dir}>
          <motion.button
            key={item.img}
            type="button"
            custom={dir}
            onClick={() => onSelect(cur)}
            initial={{
              x: dir * 180,
              y: 42,
              rotate: dir * 12,
              scale: 0.78,
              opacity: 0,
            }}
            animate={{
              x: 0,
              y: 0,
              rotate: item.rot * 0.6,
              scale: 1,
              opacity: 1,
            }}
            exit={{
              x: -dir * 180,
              y: 42,
              rotate: -dir * 12,
              scale: 0.78,
              opacity: 0,
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.03, rotate: 0 }}
            whileTap={{ scale: 0.97 }}
            className="relative z-10 w-56 sm:w-64 bg-[#fffdf7] p-2.5 pb-5 rounded-md shadow-[0_22px_50px_rgba(0,0,0,0.75)] text-center cursor-pointer"
          >
            <span
              className={`absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-4 ${item.tape} rounded-sm shadow-sm z-20`}
            />
            <span className="absolute top-3.5 right-3.5 z-20 bg-black/65 text-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
              {String(cur + 1).padStart(2, '0')} / {items.length}
            </span>

            <div className="aspect-[3/4] w-full overflow-hidden bg-stone-900 rounded-sm">
              <Photo name={item.img} className="w-full h-full" />
            </div>

            <div className="mt-2.5 flex items-center justify-between px-1">
              <span className="script text-stone-800 text-xl truncate">{item.cap}</span>
              <span className="text-rose-500 text-xs">❤️</span>
            </div>
          </motion.button>
        </AnimatePresence>

        {/* Left / Right circular controls */}
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous photo"
          className="absolute left-1 sm:left-4 z-20 glass w-10 h-10 rounded-full text-xl text-amber-200 hover:bg-white/20 flex items-center justify-center"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next photo"
          className="absolute right-1 sm:right-4 z-20 glass w-10 h-10 rounded-full text-xl text-amber-200 hover:bg-white/20 flex items-center justify-center"
        >
          ›
        </button>
      </div>

      {/* Circular progress dots */}
      <div className="flex justify-center gap-1.5 mt-1">
        {items.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setDir(idx >= cur ? 1 : -1)
              setCur(idx)
            }}
            aria-label={`Photo ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === cur ? 'w-6 bg-amber-300' : 'w-2 bg-white/25 hover:bg-white/45'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export function MemoryGallery({ next }) {
  const [view, setView] = useState('circular') // 'circular' | 'wall'
  const [paused, setPaused] = useState(false)
  const [zoomIdx, setZoomIdx] = useState(null)

  return (
    <div className="max-w-5xl mx-auto text-center">
      <span className="glass px-3.5 py-1 rounded-full text-[11px] uppercase tracking-[0.2em] text-amber-200">
        🖼️ Special Frames For Special One ·
      </span>
      <h2 className="script text-4xl sm:text-5xl glow mt-2">Precious Memories</h2>
      <p className="text-xs sm:text-sm text-amber-200/80 mt-1">
        {view === 'circular'
          ? 'Circular one-by-one moving gallery — tap any Polaroid to zoom ✨'
          : 'Fairy-light Polaroid memory wall — tap any frame to zoom ✨'}
      </p>

      {/* View mode & Pause controls */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
        <button
          type="button"
          onClick={() => setView('circular')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
            view === 'circular'
              ? 'bg-amber-300 text-stone-900 border-amber-300'
              : 'border-amber-300/40 text-amber-100'
          }`}
        >
          🔄 Circular Orbit
        </button>
        <button
          type="button"
          onClick={() => setView('wall')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
            view === 'wall'
              ? 'bg-amber-300 text-stone-900 border-amber-300'
              : 'border-amber-300/40 text-amber-100'
          }`}
        >
          🧱 Polaroid Wall (All 10)
        </button>
        {view === 'circular' && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="glass px-3 py-1.5 rounded-full text-xs text-amber-200 hover:bg-white/20"
          >
            {paused ? '▶ Play' : '⏸ Pause'}
          </button>
        )}
      </div>

      {/* One-by-One Circular Orbit OR Realistic Fairy-Light Polaroid Wall */}
      {view === 'circular' ? (
        <CircularOrbit
          items={GALLERY_PICS}
          onSelect={setZoomIdx}
          paused={paused || zoomIdx !== null}
        />
      ) : (
        <div className="relative mt-5 rounded-3xl border border-amber-300/25 bg-[radial-gradient(circle_at_50%_0%,rgba(251,191,36,0.16),rgba(30,16,11,0.95)_70%)] shadow-[inset_0_0_80px_rgba(0,0,0,0.8)] p-4 sm:p-8 overflow-hidden">
          {/* Fairy string lights draped across the top of the wall */}
          <div className="relative h-8 mb-4 flex items-start justify-between px-2 pointer-events-none">
            <div className="absolute inset-x-0 top-1.5 h-px bg-amber-200/35" />
            {Array.from({ length: 13 }, (_, b) => (
              <motion.span
                key={b}
                animate={{ opacity: [0.55, 1, 0.55], scale: [0.9, 1.15, 0.9] }}
                transition={{ repeat: Infinity, duration: 2.2, delay: b * 0.18 }}
                className="relative top-1 w-2.5 h-3.5 rounded-full bg-amber-200 shadow-[0_0_14px_4px_rgba(251,191,36,0.7)]"
              />
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6 relative z-10">
            {GALLERY_PICS.map((item, idx) => (
              <motion.button
                key={item.img}
                type="button"
                onClick={() => setZoomIdx(idx)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.07, rotate: 0, y: -6, zIndex: 20 }}
                whileTap={{ scale: 0.96 }}
                style={{ rotate: `${item.rot}deg` }}
                className={`bg-[#fffdf7] p-2 pb-4 rounded-sm shadow-[0_18px_35px_rgba(0,0,0,0.75)] relative text-center cursor-pointer transition-shadow ${
                  idx % 2 === 1 ? 'sm:mt-4' : ''
                }`}
              >
                {/* Wooden pin / clip */}
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-3.5 h-5 rounded-sm bg-gradient-to-b from-amber-600 to-amber-800 border border-amber-300/60 shadow-md z-30" />
                {/* Washi tape */}
                <span
                  className={`absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 ${item.tape} rounded-sm shadow-sm z-20`}
                />
                <div className="aspect-[3/4] w-full overflow-hidden bg-stone-900 rounded-sm">
                  <Photo name={item.img} className="w-full h-full" />
                </div>
                <div className="mt-2 flex items-center justify-between px-0.5">
                  <span className="script text-stone-800 text-base truncate">{item.cap}</span>
                  <span className="text-[10px] text-rose-500">❤️</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {next && (
        <div className="mt-5">
          <Btn onClick={next}>Continue to Birthday Story ✨ →</Btn>
        </div>
      )}

      {/* Fullscreen Tap-to-Zoom Lightbox */}
      <AnimatePresence>
        {zoomIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomIdx(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#fffdf7] p-3 pb-6 rounded-xl shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setZoomIdx(null)}
                className="absolute -top-3 -right-3 z-30 w-9 h-9 rounded-full bg-amber-300 text-stone-900 font-bold shadow-lg"
                aria-label="Close"
              >
                ✕
              </button>
              <div className="h-[60dvh] w-full overflow-hidden bg-stone-900 rounded-md">
                <Photo name={GALLERY_PICS[zoomIdx].img} className="w-full h-full" />
              </div>
              <div className="mt-3 flex items-center justify-between px-2">
                <span className="script text-2xl text-stone-800">
                  {GALLERY_PICS[zoomIdx].cap}
                </span>
                <span className="text-xs font-semibold text-stone-500">
                  {zoomIdx + 1} / {GALLERY_PICS.length}
                </span>
              </div>
            </motion.div>

            <div
              className="flex gap-4 mt-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Btn
                disabled={zoomIdx === 0}
                onClick={() => setZoomIdx((z) => Math.max(0, z - 1))}
              >
                ← Prev
              </Btn>
              <Btn
                disabled={zoomIdx === GALLERY_PICS.length - 1}
                onClick={() => setZoomIdx((z) => Math.min(GALLERY_PICS.length - 1, z + 1))}
              >
                Next →
              </Btn>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
