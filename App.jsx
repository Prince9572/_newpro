import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Atmosphere, Fx } from './ui.jsx'
import { IntroSplash, MysteryBox, SecretLock, CameraPrint, MemoryGallery } from './introPages.jsx'
import { Start, Wonders, Little, Final } from './pages1.jsx'
import { Cake, MomGift, MyGifts, SpotifyGift } from './pages2.jsx'

const pages = [
  { t: 'Mystery Box 🎁', C: MysteryBox, bg: 'radial-gradient(circle at 50% 25%,#6b1839,#1a0a12 72%)' },
  { t: 'Secret Code 🔒', C: SecretLock, bg: 'radial-gradient(circle at 50% 15%,#5e1d44,#160b1d 72%)' },
  { t: 'Capture a Moment 📸', C: CameraPrint, bg: 'linear-gradient(160deg,#4a1d28,#1b0d14)' },
  { t: '10 Precious Memories 🖼️', C: MemoryGallery, bg: 'radial-gradient(circle at 50% 10%,#5c3219,#1a0d08 75%)' },
  { t: '2 December · Happy Birthday', C: Start, bg: 'radial-gradient(circle at 50% 10%,#7c4d12,#221008 70%)' },
  { t: 'Aapki Khoobsurati', C: Wonders, bg: 'linear-gradient(160deg,#4a1d3f,#1b0e28)' },
  { t: 'Chhoti Chhoti Baatein', C: Little, bg: 'linear-gradient(160deg,#1a3a2c,#0d1d16)' },
  { t: 'Cake Cutting 🎂', C: Cake, bg: 'linear-gradient(180deg,#1b1a4a,#3a1a45 70%,#612442)' },
  { t: 'Sabse Khaas Tohfa 🎁', C: MomGift, bg: 'linear-gradient(160deg,#5a3515,#201007)' },
  { t: 'Gift From My Side 🍫', C: MyGifts, bg: 'radial-gradient(circle at 50% 10%,#6e2348,#1d0e26 72%)' },
  { t: 'Zara Khud Ko Dekh Meri Nazar Se ✨', C: Final, bg: 'radial-gradient(circle at 50% 30%,#3d2a05,#050302 75%)' },
  { t: 'Special Spotify Gift 🎧', C: SpotifyGift, bg: 'radial-gradient(circle at 50% 20%,#0e3824,#07110c 75%)' },
]
const N = pages.length
const LOCK_IDX = 1

const v = {
  in: { opacity: 0, y: 20 },
  c: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  out: { opacity: 0, y: -14, transition: { duration: 0.3 } },
}

export default function App() {
  const [splash, setSplash] = useState(true)
  const [p, setP] = useState(0)
  const [unlocked, setUnlocked] = useState(false)
  const [music, setMusic] = useState(false)
  const au = useRef()

  const canReach = (n) => n >= 0 && n < N && (unlocked || n <= LOCK_IDX)
  const go = (n) => {
    if (canReach(n)) setP(n)
  }
  const play = () => au.current?.play().then(() => setMusic(true)).catch(() => {})
  const toggle = () => {
    if (music) {
      au.current?.pause()
      setMusic(false)
    } else play()
  }

  useEffect(() => {
    scrollTo({ top: 0 })
  }, [p])

  const { C, bg, t } = pages[p]
  const nextDisabled = p === N - 1 || (p === LOCK_IDX && !unlocked)

  return (
    <div className="relative min-h-[100dvh]">
      <audio ref={au} src="/music/song.mp3" loop preload="auto" />
      <Atmosphere />
      <Fx />

      <AnimatePresence>
        {splash && <IntroSplash onDone={() => setSplash(false)} />}
      </AnimatePresence>

      <header
        className="fixed top-0 inset-x-0 z-40 px-3 sm:px-5 pb-2 bg-gradient-to-b from-black/75 via-black/40 to-transparent"
        style={{ paddingTop: 'max(0.65rem, env(safe-area-inset-top))' }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between gap-2">
            <span className="script text-lg sm:text-2xl text-amber-200 truncate">{t}</span>
            <button
              onClick={toggle}
              className="glass rounded-full w-10 h-10 shrink-0 flex items-center justify-center text-base"
              aria-label="Toggle music"
            >
              {music ? '🔊' : '🔇'}
            </button>
          </div>
          <div className="flex gap-1 mt-2">
            {pages.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                disabled={!canReach(i)}
                aria-label={`Page ${i + 1}`}
                className="py-1 flex-1 flex items-center disabled:cursor-not-allowed"
              >
                <span className="h-1.5 w-full rounded-full overflow-hidden bg-white/20 block">
                  <span
                    className={`block h-full bg-amber-300 transition-all duration-700 ${
                      i <= p ? 'w-full' : 'w-0'
                    }`}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.main
          key={p}
          variants={v}
          initial="in"
          animate="c"
          exit="out"
          style={{ background: bg }}
          className="relative z-10 min-h-[100dvh] pt-20 sm:pt-24 pb-24 sm:pb-28 px-3 sm:px-6"
        >
          <C
            onBegin={play}
            unlocked={unlocked}
            onUnlock={() => setUnlocked(true)}
            next={() => setP((cur) => (cur + 1 < N ? cur + 1 : cur))}
          />
        </motion.main>
      </AnimatePresence>

      <nav
        className="fixed bottom-0 inset-x-0 z-40 px-3 sm:px-6 py-2.5 bg-gradient-to-t from-black/85 via-black/55 to-transparent"
        style={{ paddingBottom: 'max(0.65rem, env(safe-area-inset-bottom))' }}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <button
            disabled={p === 0}
            onClick={() => go(p - 1)}
            className="glass min-h-[42px] rounded-full px-4 sm:px-5 py-2 text-sm sm:text-base disabled:opacity-30"
          >
            ← Prev
          </button>
          <span className="text-xs sm:text-sm text-amber-200 font-medium">
            {p + 1} / {N}
          </span>
          <button
            disabled={nextDisabled}
            onClick={() => setP((cur) => (cur + 1 < N ? cur + 1 : cur))}
            className="min-h-[42px] rounded-full px-4 sm:px-5 py-2 text-sm sm:text-base bg-amber-300 text-stone-900 font-semibold disabled:opacity-30 shadow-md"
          >
            Next →
          </button>
        </div>
      </nav>
    </div>
  )
}
