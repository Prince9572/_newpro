import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export function RichText({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="text-amber-200 font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="text-amber-100 italic">
          {part.slice(1, -1)}
        </em>
      )
    }
    return <span key={idx}>{part}</span>
  })
}

export function Photo({ name, fallback, src, video = false, className = '', fit = 'contain' }) {
  const [step, setStep] = useState(0) // 0 = primary, 1 = fallback, 2 = placeholder
  const [muted, setMuted] = useState(true)
  const vidRef = useRef(null)

  useEffect(() => {
    setStep(0)
    setMuted(true)
  }, [name, fallback, src, video])

  const activeName = step === 0 ? name : step === 1 && fallback ? fallback : null
  const handleError = () => {
    if (!src && step === 0 && fallback) setStep(1)
    else setStep(2)
  }

  const toggleMute = (e) => {
    e.stopPropagation()
    const nextMuted = !muted
    setMuted(nextMuted)
    if (vidRef.current) vidRef.current.muted = nextMuted
  }

  if (video && activeName && step < 2) {
    const vidUrl = src || `/images/${activeName}.mp4`
    return (
      <div className={`relative overflow-hidden bg-black/40 ${className}`}>
        <video
          ref={vidRef}
          src={vidUrl}
          autoPlay
          loop
          muted={muted}
          playsInline
          controls
          onError={handleError}
          className="relative z-10 w-full h-full object-contain"
        />
        <button
          type="button"
          onClick={toggleMute}
          className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-black/65 border border-amber-300/40 text-[11px] text-amber-200 backdrop-blur-md hover:bg-black/80 transition"
        >
          {muted ? '🔇 Sound' : '🔊 Sound'}
        </button>
      </div>
    )
  }

  if (src && step < 2) {
    return (
      <div className={`relative overflow-hidden bg-black/25 ${className}`}>
        <img
          src={src}
          alt={name || 'gift'}
          onError={handleError}
          className="w-full h-full object-contain"
        />
      </div>
    )
  }

  if (activeName) {
    if (fit === 'contain') {
      return (
        <div className={`relative overflow-hidden bg-black/30 ${className}`}>
          <img
            src={`/images/${activeName}.jpg`}
            alt=""
            aria-hidden
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45 pointer-events-none"
          />
          <img
            src={`/images/${activeName}.jpg`}
            alt={activeName}
            onError={handleError}
            className="relative z-10 w-full h-full object-contain"
          />
        </div>
      )
    }
    return (
      <img
        src={`/images/${activeName}.jpg`}
        alt={activeName}
        onError={handleError}
        className={`object-cover ${className}`}
      />
    )
  }
  return (
    <div
      className={`flex flex-col items-center justify-center text-center p-4 text-xs text-amber-950/85 bg-gradient-to-br from-amber-100 via-rose-100 to-amber-300 ${className}`}
    >
      <span className="text-3xl mb-1">{video ? '🎬' : '📸'}</span>
      <span className="opacity-75">{video ? 'Add video later:' : 'Add photo later:'}</span>
      <b className="mt-0.5 break-all">
        public/images/{name}.{video ? 'mp4' : 'jpg'}
      </b>
    </div>
  )
}

export const Btn = ({ className = '', ...p }) => (
  <motion.button
    whileHover={{ scale: 1.04 }}
    whileTap={{ scale: 0.96 }}
    className={`min-h-[44px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-amber-300 via-amber-200 to-rose-300 text-stone-900 text-sm sm:text-base font-semibold shadow-[0_0_28px_rgba(255,190,60,0.4)] disabled:opacity-40 transition ${className}`}
    {...p}
  />
)

export function Atmosphere() {
  const items = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        star: i % 2 === 0,
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        dur: 11 + Math.random() * 13,
        delay: -Math.random() * 20,
      })),
    []
  )
  return (
    <div className="fixed inset-0 z-20 pointer-events-none overflow-hidden" aria-hidden>
      {items.map((o, i) =>
        o.star ? (
          <span
            key={i}
            className="drift absolute bottom-0 text-amber-200/80"
            style={{
              left: `${o.left}%`,
              fontSize: o.size,
              animation: `rise ${o.dur}s linear ${o.delay}s infinite`,
              filter: 'drop-shadow(0 0 6px #fbbf24)',
            }}
          >
            ✦
          </span>
        ) : (
          <span
            key={i}
            className="drift absolute top-0 bg-gradient-to-b from-amber-200 to-rose-300"
            style={{
              left: `${o.left}%`,
              width: o.size / 2.6,
              height: o.size / 1.5,
              borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%',
              animation: `fall ${o.dur + 4}s linear ${o.delay}s infinite`,
              boxShadow: '0 0 10px rgba(251,191,36,0.65)',
            }}
          />
        )
      )}
    </div>
  )
}

export const fx = (type) => window.dispatchEvent(new CustomEvent('fx', { detail: type }))

export function Fx() {
  const ref = useRef()
  useEffect(() => {
    const c = ref.current
    const x = c.getContext('2d')
    let P = []
    let R = []
    let raf = 0
    const size = () => {
      c.width = innerWidth
      c.height = innerHeight
    }
    size()

    const burst = (px, py, hue, count = 85) => {
      for (let k = 0; k < count; k++) {
        const a = Math.random() * 6.283
        const s = 2 + Math.random() * 6.5
        P.push({
          x: px,
          y: py,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          l: 1,
          h: hue + Math.random() * 50,
          g: 0.065,
          r: 2.3 + Math.random() * 1.4,
          star: k % 7 === 0,
        })
      }
    }

    const launchSkyShot = (delay = 0) => {
      setTimeout(() => {
        const startX = c.width * (0.15 + Math.random() * 0.7)
        const targetY = c.height * (0.14 + Math.random() * 0.28)
        R.push({
          x: startX,
          y: c.height + 10,
          vx: (Math.random() - 0.5) * 2.2,
          vy: -(9 + Math.random() * 4.5),
          targetY,
          hue: Math.random() * 360,
        })
        start()
      }, delay)
    }

    const conf = () => {
      for (let k = 0; k < 160; k++) {
        P.push({
          x: Math.random() * c.width,
          y: -20,
          vx: Math.random() * 2.4 - 1.2,
          vy: 2.2 + Math.random() * 4.2,
          l: 1.7,
          h: Math.random() * 360,
          g: 0.02,
          r: 4.5,
          sq: 1,
        })
      }
    }

    const loop = () => {
      x.clearRect(0, 0, c.width, c.height)

      // Update & draw rising sky-shot rockets
      const nextR = []
      R.forEach((rk) => {
        rk.x += rk.vx
        rk.y += rk.vy
        rk.vy += 0.08
        // Rocket trail sparks
        P.push({
          x: rk.x,
          y: rk.y,
          vx: (Math.random() - 0.5) * 1.2,
          vy: 1 + Math.random() * 1.5,
          l: 0.45,
          h: 42,
          g: 0.02,
          r: 2,
        })
        x.globalAlpha = 1
        x.fillStyle = '#fef08a'
        x.beginPath()
        x.arc(rk.x, rk.y, 3.2, 0, 7)
        x.fill()

        if (rk.y <= rk.targetY || rk.vy >= -1.2) {
          burst(rk.x, rk.y, rk.hue, 95)
        } else {
          nextR.push(rk)
        }
      })
      R = nextR

      // Update & draw particles
      P = P.filter((p) => p.l > 0)
      P.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.vy += p.g
        p.l -= p.sq ? 0.004 : 0.013
        x.globalAlpha = Math.max(p.l, 0)
        x.fillStyle = `hsl(${p.h},100%,68%)`
        if (p.sq) {
          x.fillRect(p.x, p.y, p.r * 1.6, p.r)
        } else if (p.star) {
          x.font = `${Math.round(p.r * 4)}px serif`
          x.fillText('★', p.x, p.y)
        } else {
          x.beginPath()
          x.arc(p.x, p.y, p.r, 0, 7)
          x.fill()
        }
      })

      raf = P.length || R.length ? requestAnimationFrame(loop) : 0
    }

    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop)
    }

    const on = (e) => {
      if (e.detail === 'confetti') {
        conf()
      } else if (e.detail === 'skyshot') {
        for (let k = 0; k < 10; k++) launchSkyShot(k * 260)
      } else {
        for (let k = 0; k < 6; k++) launchSkyShot(k * 320)
      }
      start()
    }

    addEventListener('fx', on)
    addEventListener('resize', size)
    return () => {
      removeEventListener('fx', on)
      removeEventListener('resize', size)
      cancelAnimationFrame(raf)
    }
  }, [])
  return <canvas ref={ref} className="fixed inset-0 z-50 pointer-events-none" />
}

export function GiftBox({ label, sub, onOpen, accent = 'rose' }) {
  const palette =
    accent === 'gold'
      ? {
          box: 'from-amber-500 via-amber-600 to-yellow-700',
          lid: 'from-amber-300 via-amber-400 to-amber-500',
          ribbon: 'bg-rose-400',
          glow: 'shadow-[0_0_70px_rgba(251,191,36,0.45)]',
        }
      : {
          box: 'from-rose-500 via-rose-600 to-pink-800',
          lid: 'from-rose-300 via-rose-400 to-pink-500',
          ribbon: 'bg-amber-300',
          glow: 'shadow-[0_0_70px_rgba(244,114,182,0.45)]',
        }

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileHover={{ scale: 1.04, y: -4 }}
      whileTap={{ scale: 0.95 }}
      animate={{ y: [0, -8, 0] }}
      transition={{ y: { repeat: Infinity, duration: 2.8, ease: 'easeInOut' } }}
      className="mx-auto flex flex-col items-center cursor-pointer group focus:outline-none"
    >
      <div className={`relative w-52 h-48 flex flex-col items-center justify-end ${palette.glow} rounded-3xl p-2`}>
        {/* Bow */}
        <div className="relative z-20 flex items-center justify-center -mb-2">
          <span className={`w-10 h-7 rounded-full border-4 border-amber-200 ${palette.ribbon} -rotate-12`} />
          <span className={`w-5 h-5 rounded-full ${palette.ribbon} border-2 border-white/60 z-10 -mx-2`} />
          <span className={`w-10 h-7 rounded-full border-4 border-amber-200 ${palette.ribbon} rotate-12`} />
        </div>
        {/* Lid */}
        <div
          className={`relative z-10 w-48 h-10 rounded-xl bg-gradient-to-b ${palette.lid} border border-white/30 shadow-lg flex items-center justify-center group-hover:-translate-y-1.5 transition-transform`}
        >
          <div className={`w-7 h-full ${palette.ribbon} opacity-90`} />
        </div>
        {/* Box body */}
        <div
          className={`relative w-44 h-28 rounded-b-2xl bg-gradient-to-b ${palette.box} border-x border-b border-white/20 flex items-center justify-center overflow-hidden`}
        >
          <div className={`w-7 h-full ${palette.ribbon} opacity-90`} />
          <div className={`absolute inset-x-0 h-5 ${palette.ribbon} opacity-80`} />
          <span className="absolute bottom-2 right-3 text-lg">✨</span>
        </div>
      </div>
      <span className="mt-5 inline-block px-5 py-2 rounded-full bg-amber-300 text-stone-900 font-semibold text-sm shadow-lg">
        {label}
      </span>
      {sub && <span className="mt-2 text-xs text-amber-200/75">{sub}</span>}
    </motion.button>
  )
}

export function GiftArt({ id }) {
  if (id === 'perk') {
    return (
      <svg viewBox="0 0 180 110" className="w-40 h-24 mx-auto drop-shadow-[0_8px_16px_rgba(147,51,234,0.45)]">
        <defs>
          <linearGradient id="perkWrap" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6d28d9" />
            <stop offset="50%" stopColor="#4c1d95" />
            <stop offset="100%" stopColor="#2e1065" />
          </linearGradient>
        </defs>
        <g transform="rotate(-6 90 55)">
          <path d="M14 28 L24 22 L156 22 L166 28 L166 82 L156 88 L24 88 L14 82 Z" fill="url(#perkWrap)" stroke="#fbbf24" strokeWidth="2.5" />
          <path d="M126 22 L156 22 L166 28 L166 82 L156 88 L126 88 Z" fill="#78350f" />
          <rect x="130" y="30" width="28" height="50" rx="3" fill="#92400e" />
          <line x1="130" y1="42" x2="158" y2="42" stroke="#fcd34d" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="130" y1="55" x2="158" y2="55" stroke="#fcd34d" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="130" y1="68" x2="158" y2="68" stroke="#fcd34d" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="26" y="34" width="96" height="42" rx="8" fill="#dc2626" stroke="#fde047" strokeWidth="2" />
          <text x="74" y="62" textAnchor="middle" fill="#fef08a" fontSize="22" fontWeight="bold" fontFamily="Georgia, serif">
            PERK
          </text>
          <text x="74" y="30" textAnchor="middle" fill="#fde68a" fontSize="7" letterSpacing="2">
            CRISPY WAFER
          </text>
        </g>
      </svg>
    )
  }

  if (id === 'gems') {
    const candies = [
      { cx: 48, cy: 52, r: 15, c: '#ef4444' },
      { cx: 76, cy: 36, r: 14, c: '#facc15' },
      { cx: 104, cy: 48, r: 15, c: '#3b82f6' },
      { cx: 132, cy: 40, r: 14, c: '#22c55e' },
      { cx: 64, cy: 76, r: 14, c: '#ec4899' },
      { cx: 96, cy: 78, r: 15, c: '#f97316' },
      { cx: 128, cy: 72, r: 14, c: '#a855f7' },
    ]
    return (
      <svg viewBox="0 0 180 110" className="w-40 h-24 mx-auto drop-shadow-[0_8px_16px_rgba(244,63,94,0.4)]">
        <rect x="24" y="14" width="132" height="82" rx="18" fill="rgba(255,255,255,0.08)" stroke="#fcd34d" strokeWidth="1.5" strokeDasharray="4 3" />
        {candies.map((g, idx) => (
          <g key={idx}>
            <circle cx={g.cx} cy={g.cy} r={g.r} fill={g.c} stroke="#fff7ed" strokeWidth="1.2" />
            <ellipse cx={g.cx - g.r * 0.3} cy={g.cy - g.r * 0.3} rx={g.r * 0.32} ry={g.r * 0.18} fill="rgba(255,255,255,0.65)" transform={`rotate(-25 ${g.cx - g.r * 0.3} ${g.cy - g.r * 0.3})`} />
          </g>
        ))}
        <rect x="54" y="45" width="72" height="22" rx="11" fill="#4c1d95" stroke="#fde047" strokeWidth="1.8" />
        <text x="90" y="60" textAnchor="middle" fill="#fef08a" fontSize="13" fontWeight="bold" letterSpacing="1.5">
          GEMS
        </text>
      </svg>
    )
  }

  if (id === 'fivestar') {
    return (
      <svg viewBox="0 0 180 110" className="w-40 h-24 mx-auto drop-shadow-[0_8px_16px_rgba(245,158,11,0.45)]">
        <defs>
          <linearGradient id="goldBar" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
        </defs>
        <g transform="rotate(4 90 55)">
          <rect x="16" y="25" width="148" height="60" rx="10" fill="url(#goldBar)" stroke="#fef08a" strokeWidth="2.5" />
          <rect x="24" y="32" width="132" height="46" rx="6" fill="#451a03" opacity="0.88" />
          <polygon points="48,38 52,48 62,48 54,54 57,64 48,58 39,64 42,54 34,48 44,48" fill="#fbbf24" />
          <text x="104" y="61" textAnchor="middle" fill="#fde047" fontSize="20" fontWeight="bold" fontFamily="Georgia, serif">
            5 STAR
          </text>
          <text x="104" y="72" textAnchor="middle" fill="#fed7aa" fontSize="7" letterSpacing="1.5">
            CARAMEL &amp; CHOCO
          </text>
        </g>
      </svg>
    )
  }

  // Teddy Bear Eraser
  return (
    <svg viewBox="0 0 180 110" className="w-40 h-24 mx-auto drop-shadow-[0_8px_16px_rgba(244,114,182,0.45)]">
      {/* Cute pastel eraser tray/shadow */}
      <ellipse cx="90" cy="96" rx="44" ry="8" fill="rgba(255,220,235,0.22)" />
      {/* Ears */}
      <circle cx="62" cy="30" r="14" fill="#f9a8d4" stroke="#fdf2f8" strokeWidth="2" />
      <circle cx="62" cy="30" r="7" fill="#fbcfe8" />
      <circle cx="118" cy="30" r="14" fill="#f9a8d4" stroke="#fdf2f8" strokeWidth="2" />
      <circle cx="118" cy="30" r="7" fill="#fbcfe8" />
      {/* Body */}
      <ellipse cx="90" cy="76" rx="26" ry="20" fill="#f9a8d4" stroke="#fdf2f8" strokeWidth="2" />
      <ellipse cx="90" cy="78" rx="15" ry="12" fill="#fce7f3" />
      {/* Little paws */}
      <circle cx="63" cy="74" r="8" fill="#f472b6" />
      <circle cx="117" cy="74" r="8" fill="#f472b6" />
      {/* Head */}
      <ellipse cx="90" cy="48" rx="30" ry="25" fill="#f9a8d4" stroke="#fdf2f8" strokeWidth="2" />
      {/* Snout */}
      <ellipse cx="90" cy="54" rx="12" ry="9" fill="#fdf2f8" />
      <ellipse cx="90" cy="51" rx="4.5" ry="3" fill="#4c1d95" />
      <path d="M85 57 Q90 61 95 57" fill="none" stroke="#4c1d95" strokeWidth="1.8" strokeLinecap="round" />
      {/* Eyes & rosy cheeks */}
      <circle cx="77" cy="45" r="3.2" fill="#31102f" />
      <circle cx="78" cy="44" r="1" fill="#fff" />
      <circle cx="103" cy="45" r="3.2" fill="#31102f" />
      <circle cx="104" cy="44" r="1" fill="#fff" />
      <ellipse cx="70" cy="53" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.65" />
      <ellipse cx="110" cy="53" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.65" />
      {/* Cute ribbon bow */}
      <polygon points="90,68 80,63 80,73" fill="#fbbf24" />
      <polygon points="90,68 100,63 100,73" fill="#fbbf24" />
      <circle cx="90" cy="68" r="3" fill="#f59e0b" />
    </svg>
  )
}
