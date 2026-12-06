import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Btn, GiftBox, Photo, fx } from './ui.jsx'
import { BIRTHDAY_DATE, FAMILY_EXTRA, HER, MOM_GIFT, MY_GIFTS, SPOTIFY_PLAYLIST } from './content.js'

const CANDLE_SPOTS = [
  { left: '15%', top: '49%' },
  { left: '27.5%', top: '55.5%' },
  { left: '50%', top: '58.5%' },
  { left: '72.5%', top: '55.5%' },
  { left: '85%', top: '49%' },
]

// Front-right wedge of cake.png that physically separates when cut
const SLICE_CLIP = 'polygon(51% 46%, 76% 44%, 82% 100%, 49% 100%)'
const MAIN_CLIP_CUT =
  'polygon(0% 0%, 100% 0%, 100% 100%, 82% 100%, 76% 44%, 51% 46%, 49% 100%, 0% 100%)'

export function Cake({ next }) {
  const [lit, setLit] = useState([false, false, false, false, false])
  const [stage, setStage] = useState('candles') // 'candles' | 'cut' | 'done'
  const [wish, setWish] = useState('')
  const [cutPos, setCutPos] = useState(0)

  const litCount = lit.filter(Boolean).length
  const allLit = litCount === 5
  const anyLit = litCount > 0
  const sliceRatio = stage === 'done' ? 1 : Math.max(0, (cutPos - 35) / 65)

  const toggleCandle = (i) => {
    setLit((prev) => prev.map((v, k) => (k === i ? !v : v)))
  }

  const lightAll = () => {
    setLit([true, true, true, true, true])
  }

  const flamesOff = () => {
    setLit([false, false, false, false, false])
  }

  const proceedToCut = () => {
    flamesOff()
    setCutPos(0)
    setStage('cut')
    fx('confetti')
  }

  const finishCut = () => {
    if (stage === 'done') return
    setCutPos(100)
    setStage('done')
    fx('skyshot')
    fx('confetti')
  }

  const onSlideCut = (val) => {
    const n = Number(val)
    setCutPos(n)
    if (n >= 85) finishCut()
  }

  return (
    <div className="max-w-xl mx-auto text-center">
      <span className="glass px-3.5 py-1 rounded-full text-xs tracking-widest uppercase text-amber-200">
        🎂 {BIRTHDAY_DATE} · Princess {HER}
      </span>
      <h2 className="script text-4xl sm:text-5xl glow mt-3">Cake Cutting Ceremony</h2>
      <p className="text-amber-200/85 mt-2 text-sm sm:text-base">
        {stage === 'candles' && !allLit && `Tap each of the 5 candles to toggle its flame (${litCount}/5 lit) 🔥`}
        {stage === 'candles' && allLit && 'All 5 candles lit! Make a wish, blow them out & cut the cake ✨'}
        {stage === 'cut' && 'Slide the Princess Roshani knife to cut the cake 🔪🍰'}
        {stage === 'done' && '⭐ Happy Birthday to My Princess 🌹✨'}
      </p>

      <div className="glass rounded-3xl p-4 sm:p-7 mt-5 relative overflow-hidden">
        {/* Warm ambient candle glow behind cake when flames are lit */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: anyLit ? 0.6 : 0,
            background:
              'radial-gradient(circle at 50% 34%, rgba(255, 190, 75, 0.4), transparent 66%)',
          }}
        />

        {/* Real Cake + Real Cut Wedge + 5 Bigger Candles + Flames + Real Knife */}
        <div className="relative mx-auto w-full max-w-[440px] aspect-[982/819] pt-10 select-none">
          {/* Exposed rich chocolate & red-velvet sponge inside cake when cut starts */}
          <div
            style={{
              opacity: sliceRatio > 0.05 ? 1 : 0,
              left: '49%',
              top: '46%',
              width: '31%',
              height: '45%',
              clipPath: 'polygon(6% 0%, 88% 0%, 100% 95%, 0% 100%)',
            }}
            className="absolute z-0 transition-opacity duration-200 rounded-b-xl overflow-hidden shadow-inner"
          >
            <div className="w-full h-full bg-gradient-to-b from-[#3c1510] via-[#7f1d1d] to-[#451a03] relative">
              <div className="absolute inset-x-0 top-[24%] h-2.5 bg-[#5c2717] border-y border-amber-300/30" />
              <div className="absolute inset-x-0 top-[52%] h-3 bg-[#f5d0c5]/85" />
              <div className="absolute inset-x-0 top-[76%] h-2.5 bg-[#5c2717]" />
            </div>
          </div>

          {/* Main Cake Body (masked once slice separates) */}
          <motion.img
            src="/images/cake.png"
            alt="Princess Roshani Birthday Cake"
            animate={{
              x: sliceRatio > 0 ? -4 * sliceRatio : 0,
            }}
            style={{
              clipPath: sliceRatio > 0.02 ? MAIN_CLIP_CUT : 'none',
            }}
            className="relative z-10 w-full h-full object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.65)]"
          />

          {/* Real Separating Cake Slice */}
          <motion.img
            src="/images/cake.png"
            alt=""
            aria-hidden
            animate={{
              x: sliceRatio * 30,
              y: sliceRatio * 16,
              rotate: sliceRatio * 5,
            }}
            transition={{ type: 'spring', stiffness: 160, damping: 18 }}
            style={{
              clipPath: SLICE_CLIP,
              opacity: sliceRatio > 0.02 ? 1 : 0,
            }}
            className="absolute inset-0 z-10 w-full h-full object-contain pointer-events-none drop-shadow-[0_16px_28px_rgba(0,0,0,0.75)]"
          />

          {/* 5 Larger Real Candles with Interactive Flame On/Off */}
          {CANDLE_SPOTS.map((spot, i) => {
            const on = lit[i]
            return (
              <button
                key={i}
                type="button"
                onClick={() => toggleCandle(i)}
                aria-label={`Toggle candle ${i + 1} flame ${on ? 'off' : 'on'}`}
                style={{
                  left: spot.left,
                  top: spot.top,
                  transform: 'translate(-50%, -100%)',
                }}
                className="absolute z-20 p-1.5 -m-1.5 flex flex-col items-center cursor-pointer group focus:outline-none"
              >
                {/* Flame slot */}
                <div className="h-8 sm:h-10 flex items-end justify-center -mb-2 pointer-events-none">
                  <AnimatePresence>
                    {on ? (
                      <motion.div
                        key="flame-on"
                        initial={{ opacity: 0, scale: 0.3, y: 6 }}
                        animate={{
                          opacity: 1,
                          scaleY: [1, 1.18, 0.94, 1.12, 1],
                          scaleX: [1, 0.92, 1.06, 0.96, 1],
                          rotate: [-2.5, 2.5, -1.5, 2, -2.5],
                        }}
                        exit={{ opacity: 0, scale: 0.2, y: -8 }}
                        transition={{
                          opacity: { duration: 0.2 },
                          scaleY: { repeat: Infinity, duration: 0.75, delay: i * 0.12 },
                          scaleX: { repeat: Infinity, duration: 0.75, delay: i * 0.12 },
                          rotate: { repeat: Infinity, duration: 0.9, delay: i * 0.1 },
                        }}
                        className="relative flex items-center justify-center"
                      >
                        <span className="absolute w-8 sm:w-9 h-8 sm:h-9 rounded-full bg-amber-400/55 blur-md" />
                        <img
                          src="/images/flame.png"
                          alt=""
                          className="relative w-5 sm:w-7 h-auto drop-shadow-[0_0_12px_rgba(255,180,45,0.95)]"
                        />
                      </motion.div>
                    ) : (
                      <motion.span
                        key="flame-off"
                        initial={{ opacity: 0.7, y: 0 }}
                        animate={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.8 }}
                        className="text-xs text-amber-100/55"
                      >
                        •
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bigger Real Candle */}
                <img
                  src="/images/candle.png"
                  alt={`Candle ${i + 1}`}
                  className="w-3.5 sm:w-5 h-14 sm:h-20 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.75)] group-hover:scale-110 transition-transform"
                />
              </button>
            )
          })}

          {/* Floating Star & Rose Celebration Burst on Done */}
          <AnimatePresence>
            {stage === 'done' && (
              <div className="absolute inset-0 z-30 pointer-events-none">
                {['⭐', '🌹', '✨', '⭐', '🌹', '🌟'].map((emo, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.3, x: '50%', y: '55%' }}
                    animate={{
                      opacity: [0, 1, 1, 0.9],
                      scale: [0.4, 1.35, 1.1],
                      x: `${10 + idx * 15}%`,
                      y: `${8 + (idx % 3) * 14}%`,
                      rotate: [0, idx % 2 ? 15 : -15, 0],
                    }}
                    transition={{
                      duration: 1.4,
                      delay: idx * 0.1,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      repeatDelay: 1.2,
                    }}
                    className="absolute text-2xl sm:text-3xl drop-shadow-[0_0_12px_rgba(251,191,36,0.9)]"
                  >
                    {emo}
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Real Knife during Cut Stage */}
          <AnimatePresence>
            {stage === 'cut' && (
              <motion.div
                initial={{ opacity: 0, x: 40, y: -30 }}
                animate={{
                  opacity: 1,
                  x: 30 - (cutPos / 100) * 65,
                  y: -18 + (cutPos / 100) * 115,
                  rotate: -10 + (cutPos / 100) * 20,
                }}
                exit={{ opacity: 0, y: -25 }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                style={{ right: '4%', top: '16%' }}
                className="absolute z-30 pointer-events-none"
              >
                <img
                  src="/images/knife.png"
                  alt="Princess Roshani Cake Knife"
                  className="w-36 sm:w-56 h-auto drop-shadow-[0_12px_24px_rgba(0,0,0,0.75)]"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Candle On/Off + Cut Controls */}
        <div className="mt-5 space-y-4 relative z-20">
          {stage === 'candles' && (
            <>
              <div className="flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={lightAll}
                  disabled={allLit}
                  className="px-4 py-2 rounded-full text-sm font-semibold bg-amber-300 text-stone-900 disabled:opacity-40 shadow hover:scale-105 transition"
                >
                  🔥 Light All 5 Candles
                </button>
                <button
                  type="button"
                  onClick={flamesOff}
                  disabled={!anyLit}
                  className="px-4 py-2 rounded-full text-sm font-semibold glass text-amber-100 disabled:opacity-35 hover:bg-white/15 transition"
                >
                  🌬️ Flame Off (All)
                </button>
              </div>

              <input
                value={wish}
                onChange={(e) => setWish(e.target.value)}
                placeholder="Koi pyaari si wish type karein (optional)…"
                className="w-full rounded-full px-5 py-3 bg-white/10 border border-amber-300/40 text-center text-sm sm:text-base outline-none focus:border-amber-300 placeholder:text-amber-100/50"
              />

              <div>
                <Btn onClick={proceedToCut}>
                  {anyLit ? 'Blow Candles & Cut Cake 🔪🎂' : 'Cut the Cake 🔪🎂'}
                </Btn>
              </div>
            </>
          )}

          {stage === 'cut' && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="bg-white/5 border border-amber-300/30 rounded-2xl p-4">
                <label className="block text-sm text-amber-200 mb-2">
                  🔪 Slide right to cut with the royal knife ({cutPos}%)
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={cutPos}
                  onChange={(e) => onSlideCut(e.target.value)}
                  className="w-full cake-slider cursor-pointer"
                />
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <Btn onClick={finishCut}>Cut Cake Now 🍰</Btn>
                <button
                  type="button"
                  onClick={() => setStage('candles')}
                  className="px-4 py-2.5 rounded-full glass text-sm text-amber-200 hover:bg-white/15"
                >
                  ← Candles On/Off
                </button>
              </div>
            </motion.div>
          )}

          {stage === 'done' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              <div className="rounded-2xl bg-gradient-to-r from-amber-300/15 via-rose-400/20 to-amber-300/15 border border-amber-300/40 p-4 shadow-[0_0_30px_rgba(251,191,36,0.2)]">
                <h3 className="script text-3xl sm:text-4xl text-amber-200 glow">
                  ⭐ Happy Birthday to My Princess 🌹
                </h3>
                <p className="text-sm sm:text-base text-amber-50/90 mt-2">
                  {wish
                    ? `“${wish}” — Dua hai aapki har khwahish poori ho ✨`
                    : `${BIRTHDAY_DATE} ki dher saari khushiyan aur muskaan hamesha aapke saath rahein ✨`}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <Btn
                  onClick={() => {
                    fx('skyshot')
                    fx('confetti')
                  }}
                >
                  Sky Shot Again 🎆⭐
                </Btn>
                <button
                  type="button"
                  onClick={() => {
                    setCutPos(0)
                    setStage('candles')
                  }}
                  className="px-4 py-2.5 rounded-full glass text-sm text-amber-200 hover:bg-white/15"
                >
                  🔄 Relight Candles
                </button>
                {next && <Btn onClick={next}>Open Your Gifts 🎁 →</Btn>}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export function MomGift({ next }) {
  const [opened, setOpened] = useState(false)

  const handleOpen = () => {
    setOpened(true)
    fx('confetti')
  }

  return (
    <div className="max-w-3xl mx-auto text-center">
      <span className="glass px-3.5 py-1 rounded-full text-xs tracking-widest uppercase text-amber-200">
        {MOM_GIFT.badge}
      </span>
      <h2 className="script text-4xl sm:text-5xl glow mt-3">Sabse Khaas Tohfa</h2>
      <p className="text-amber-200/80 mt-2">
        {opened
          ? 'Jinki duaon se aapki duniya roshan hai ❤️'
          : 'Is gift box ke andar aapki zindagi ka sabse khoobsurat tohfa hai…'}
      </p>

      <div className="mt-8">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="closed"
              exit={{ opacity: 0, scale: 1.15, y: -20 }}
              transition={{ duration: 0.45 }}
              className="py-6"
            >
              <GiftBox
                accent="gold"
                label="Tap to Unwrap Gift #1 🎁"
                sub="Click or tap the box to open"
                onOpen={handleOpen}
              />
            </motion.div>
          ) : (
            <motion.div
              key="opened"
              initial={{ opacity: 0, scale: 0.9, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="space-y-8"
            >
              <div className="glass rounded-3xl overflow-hidden sm:grid sm:grid-cols-2 text-left shadow-[0_0_70px_rgba(251,191,36,0.28)] border-amber-300/40">
                <Photo name={MOM_GIFT.img} className="w-full h-80 sm:h-full min-h-[280px]" />
                <div className="p-6 sm:p-8 flex flex-col justify-center">
                  <span className="text-xs uppercase tracking-[0.2em] text-amber-300/80">
                    The Heart of Everything
                  </span>
                  <h3 className="script text-3xl sm:text-4xl text-amber-200 mt-2">
                    {MOM_GIFT.title} 💛
                  </h3>
                  <p className="mt-4 leading-loose text-amber-50/90 text-base sm:text-lg">
                    {MOM_GIFT.cap}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-amber-300/75 mb-4">
                  And Your Beautiful Family ✨
                </p>
                <div className="grid sm:grid-cols-2 gap-5 text-left">
                  {FAMILY_EXTRA.map((f) => (
                    <motion.figure
                      key={f.name}
                      whileHover={{ y: -4 }}
                      className="glass rounded-3xl overflow-hidden"
                    >
                      <Photo name={f.img} className="w-full h-60" />
                      <figcaption className="p-5">
                        <h4 className="script text-2xl text-amber-200">{f.name} ✨</h4>
                        <p className="mt-2 text-sm sm:text-base leading-relaxed text-amber-50/90">
                          {f.cap}
                        </p>
                      </figcaption>
                    </motion.figure>
                  ))}
                </div>
              </div>

              {next && (
                <div className="pt-2">
                  <Btn onClick={next}>Next: Gift From My Side 🍫 →</Btn>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function ScratchGiftCard({ item, idx, revealed, onReveal }) {
  const canvasRef = useRef(null)
  const downRef = useRef(false)
  const movedRef = useRef(false)
  const startRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (revealed || !canvasRef.current) return
    const c = canvasRef.current
    const ctx = c.getContext('2d')
    const g = ctx.createLinearGradient(0, 0, c.width, c.height)
    g.addColorStop(0, '#f59e0b')
    g.addColorStop(0.5, '#fde68a')
    g.addColorStop(1, '#fb7185')
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = g
    ctx.fillRect(0, 0, c.width, c.height)

    // Subtle shimmer stripes
    ctx.fillStyle = 'rgba(255,255,255,0.18)'
    for (let k = -c.height; k < c.width; k += 28) {
      ctx.beginPath()
      ctx.moveTo(k, 0)
      ctx.lineTo(k + 12, 0)
      ctx.lineTo(k + 62, c.height)
      ctx.lineTo(k + 50, c.height)
      ctx.closePath()
      ctx.fill()
    }

    ctx.fillStyle = '#451a03'
    ctx.textAlign = 'center'
    ctx.font = 'bold 20px Georgia, serif'
    ctx.fillText(`🎁 Gift #${String(idx + 1).padStart(2, '0')}`, c.width / 2, c.height / 2 - 8)
    ctx.font = '14px Georgia, serif'
    ctx.fillText('Scratch or Tap ✨', c.width / 2, c.height / 2 + 20)
  }, [idx, revealed])

  const eraseAt = (e) => {
    const c = canvasRef.current
    if (!c) return
    const r = c.getBoundingClientRect()
    const x = ((e.clientX - r.left) * c.width) / r.width
    const y = ((e.clientY - r.top) * c.height) / r.height
    const ctx = c.getContext('2d')
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(x, y, 22, 0, Math.PI * 2)
    ctx.fill()

    const data = ctx.getImageData(0, 0, c.width, c.height).data
    let cleared = 0
    let total = 0
    for (let i = 3; i < data.length; i += 64) {
      total++
      if (data[i] === 0) cleared++
    }
    if (cleared / total > 0.28) onReveal(item.id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 18 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: revealed ? [0, -4, 0] : 0,
      }}
      transition={{
        opacity: { delay: idx * 0.04, duration: 0.35 },
        scale: { delay: idx * 0.04, duration: 0.35 },
        y: revealed
          ? { repeat: Infinity, duration: 3.4 + (idx % 3) * 0.4, ease: 'easeInOut' }
          : {},
      }}
      whileHover={{ y: -5, scale: 1.03 }}
      className={`glass rounded-3xl p-3 sm:p-4 text-center flex flex-col items-center relative overflow-hidden transition ${
        revealed
          ? 'ring-2 ring-amber-300/80 shadow-[0_0_28px_rgba(251,191,36,0.35)]'
          : 'shadow-lg'
      }`}
    >
      {/* Revealed Gift Content (completely hidden until revealed) */}
      <div
        className={`w-full flex flex-col items-center transition-all duration-300 ${
          revealed ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <span className="absolute top-2.5 right-2.5 z-10 text-xs px-2 py-0.5 rounded-full bg-amber-300 text-stone-900 font-bold">
          💝
        </span>
        <div className="w-full aspect-square rounded-2xl overflow-hidden bg-black/25">
          {revealed && (
            <Photo
              name={item.img || item.id}
              src={item.src}
              className="w-full h-full"
            />
          )}
        </div>
        <h3 className="text-sm sm:text-base font-semibold text-amber-100 mt-3">
          {revealed ? item.name : '???'}
        </h3>
      </div>

      {/* Scratch / Tap Foil Cover */}
      {!revealed && (
        <canvas
          ref={canvasRef}
          width={220}
          height={250}
          style={{ touchAction: 'none' }}
          onPointerDown={(e) => {
            downRef.current = true
            movedRef.current = false
            startRef.current = { x: e.clientX, y: e.clientY }
            e.currentTarget.setPointerCapture(e.pointerId)
            eraseAt(e)
          }}
          onPointerMove={(e) => {
            if (!downRef.current) return
            const dx = e.clientX - startRef.current.x
            const dy = e.clientY - startRef.current.y
            if (dx * dx + dy * dy > 36) movedRef.current = true
            eraseAt(e)
          }}
          onPointerUp={() => {
            downRef.current = false
            if (!movedRef.current) onReveal(item.id)
          }}
          className="absolute inset-0 z-20 w-full h-full cursor-pointer rounded-3xl"
        />
      )}
    </motion.div>
  )
}

export function MyGifts({ next }) {
  const [boxOpen, setBoxOpen] = useState(false)
  const [revealedMap, setRevealedMap] = useState({})

  const revealedCount = Object.values(revealedMap).filter(Boolean).length

  const openHamper = () => {
    setBoxOpen(true)
    fx('confetti')
    fx('skyshot')
  }

  const revealOne = (id) => {
    setRevealedMap((prev) => {
      if (prev[id]) return prev
      fx('confetti')
      const nextMap = { ...prev, [id]: true }
      if (Object.keys(nextMap).length === MY_GIFTS.length) fx('skyshot')
      return nextMap
    })
  }

  return (
    <div className="max-w-4xl mx-auto text-center">
      <span className="glass px-3.5 py-1 rounded-full text-xs tracking-widest uppercase text-amber-200">
        Gift #2 · Meri Taraf Se
      </span>
      <h2 className="script text-4xl sm:text-5xl glow mt-3">A Little Birthday Hamper</h2>
      <p className="text-amber-200/85 mt-2 text-sm sm:text-base">
        {!boxOpen
          ? 'Kuch pyaari si cheezein aapki smile ke liye 🎀'
          : `Scratch or tap each gift card one by one (${revealedCount}/${MY_GIFTS.length} revealed) ✨`}
      </p>

      <div className="mt-8">
        <AnimatePresence mode="wait">
          {!boxOpen ? (
            <motion.div
              key="wrapped"
              exit={{ opacity: 0, scale: 1.15, y: -20 }}
              transition={{ duration: 0.45 }}
              className="py-6"
            >
              <GiftBox
                accent="rose"
                label="Open Gift From My Side 🎀"
                onOpen={openHamper}
              />
            </motion.div>
          ) : (
            <motion.div
              key="hamper"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {MY_GIFTS.map((item, idx) => (
                  <ScratchGiftCard
                    key={item.id}
                    item={item}
                    idx={idx}
                    revealed={Boolean(revealedMap[item.id])}
                    onReveal={revealOne}
                  />
                ))}
              </div>

              {next && (
                <div className="pt-2">
                  <Btn onClick={next}>Zara Khud Ko Dekh Meri Nazar Se ✨ →</Btn>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function getSpotifyEmbed(url) {
  if (!url) return null
  const m = url.match(/open\.spotify\.com\/(playlist|track|album)\/([a-zA-Z0-9]+)/)
  if (!m) return null
  return `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0`
}

export function SpotifyGift() {
  const embedSrc = getSpotifyEmbed(SPOTIFY_PLAYLIST.url)
  const [spinning, setSpinning] = useState(true)

  return (
    <div className="max-w-2xl mx-auto text-center space-y-6">
      <span className="glass px-4 py-1.5 rounded-full text-xs tracking-widest uppercase text-emerald-200 border-emerald-400/35">
        {SPOTIFY_PLAYLIST.badge}
      </span>
      <h2 className="script text-4xl sm:text-5xl glow">
        Playlist: “{SPOTIFY_PLAYLIST.title}” 🎶
      </h2>
      <p className="text-sm sm:text-base text-amber-50/90 leading-relaxed max-w-lg mx-auto">
        {SPOTIFY_PLAYLIST.subtitle}
      </p>

      {/* Spotify Card + Spinning Vinyl Disc */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-5 sm:p-7 border-emerald-400/35 shadow-[0_0_70px_rgba(16,185,129,0.2)] space-y-5"
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Spinning Vinyl Record */}
          <motion.button
            type="button"
            onClick={() => setSpinning((s) => !s)}
            animate={spinning ? { rotate: 360 } : {}}
            transition={spinning ? { repeat: Infinity, duration: 7, ease: 'linear' } : {}}
            className="relative w-32 h-32 sm:w-36 sm:h-36 shrink-0 rounded-full bg-[radial-gradient(circle,#1c1917_28%,#09090b_30%,#27272a_48%,#09090b_50%,#18181b_72%,#000_100%)] border-2 border-emerald-400/50 shadow-[0_0_35px_rgba(16,185,129,0.35)] flex items-center justify-center cursor-pointer"
            aria-label="Toggle vinyl spin"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 via-amber-300 to-rose-400 flex items-center justify-center border-2 border-white/70">
              <span className="w-3 h-3 rounded-full bg-stone-950" />
            </div>
          </motion.button>

          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-emerald-300 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              Spotify Birthday Keepsake · {BIRTHDAY_DATE}
            </div>
            <h3 className="script text-3xl text-amber-200">For Princess {HER} 🎧</h3>
            <p className="text-xs sm:text-sm text-amber-100/80">
              Tap the vinyl or open on Spotify anytime you want an instant smile ✨
            </p>
          </div>
        </div>

        {/* Live Spotify Embed if a playlist/track URL is set, else curated track preview */}
        {embedSrc ? (
          <div className="rounded-xl overflow-hidden shadow-lg bg-black/20">
            <iframe
              title="Spotify Playlist"
              src={embedSrc}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="block w-full h-[152px]"
            />
          </div>
        ) : (
          <div className="space-y-2 text-left">
            {SPOTIFY_PLAYLIST.tracks.map((tr, i) => (
              <motion.div
                key={tr.name}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between gap-3 rounded-2xl bg-black/30 border border-white/10 px-4 py-2.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-bold text-emerald-300 w-5">
                    0{i + 1}
                  </span>
                  <span className="text-sm font-medium text-amber-50 truncate">{tr.name}</span>
                </div>
                <span className="text-xs text-emerald-200/85 shrink-0">{tr.mood}</span>
              </motion.div>
            ))}
          </div>
        )}

        <div className="pt-1">
          <a
            href={SPOTIFY_PLAYLIST.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-200 text-stone-950 font-bold text-sm sm:text-base shadow-[0_0_30px_rgba(16,185,129,0.45)] hover:scale-105 transition"
          >
            🎧 Open “{SPOTIFY_PLAYLIST.title}” on Spotify
          </a>
        </div>
      </motion.div>

      {/* Always Memorable & Happy Closing Blessing */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-3xl p-5 sm:p-7 border-amber-300/40 shadow-[0_0_60px_rgba(251,191,36,0.2)] space-y-4"
      >
        <p className="text-base sm:text-lg leading-loose text-amber-50/95">
          {SPOTIFY_PLAYLIST.note}
        </p>
        <Btn
          onClick={() => {
            fx('skyshot')
            fx('confetti')
          }}
        >
          Always Stay Happy · Celebrate ⭐🌹🎆
        </Btn>
      </motion.div>
    </div>
  )
}
