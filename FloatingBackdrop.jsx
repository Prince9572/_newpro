import React from 'react';

const PINPOINT_STARS = [
  { top: '4%', left: '8%', size: 2.5, delay: '0.2s', duration: '3.1s', color: '#fff8e7' },
  { top: '7%', left: '22%', size: 2, delay: '1.1s', duration: '4.2s', color: '#fbcfe8' },
  { top: '11%', left: '37%', size: 3, delay: '0.7s', duration: '3.6s', color: '#e9d5ff' },
  { top: '5%', left: '54%', size: 2, delay: '2.0s', duration: '4.5s', color: '#fef08a' },
  { top: '9%', left: '68%', size: 3, delay: '0.4s', duration: '3.3s', color: '#ffffff' },
  { top: '6%', left: '84%', size: 2.5, delay: '1.6s', duration: '3.9s', color: '#f9a8d4' },
  { top: '14%', left: '93%', size: 2, delay: '0.9s', duration: '4.1s', color: '#e9d5ff' },
  { top: '19%', left: '14%', size: 3, delay: '1.8s', duration: '3.7s', color: '#fef08a' },
  { top: '23%', left: '31%', size: 2, delay: '0.3s', duration: '4.4s', color: '#ffffff' },
  { top: '21%', left: '48%', size: 2.5, delay: '2.4s', duration: '3.5s', color: '#fbcfe8' },
  { top: '26%', left: '76%', size: 3, delay: '1.2s', duration: '3.8s', color: '#fff8e7' },
  { top: '31%', left: '6%', size: 2, delay: '0.8s', duration: '4.6s', color: '#d8b4fe' },
  { top: '34%', left: '89%', size: 2.5, delay: '2.1s', duration: '3.4s', color: '#fbcfe8' },
  { top: '42%', left: '18%', size: 2.5, delay: '1.5s', duration: '4.0s', color: '#ffffff' },
  { top: '46%', left: '82%', size: 3, delay: '0.5s', duration: '3.2s', color: '#fef08a' },
  { top: '53%', left: '9%', size: 2, delay: '2.3s', duration: '4.3s', color: '#f9a8d4' },
  { top: '57%', left: '91%', size: 2.5, delay: '1.0s', duration: '3.8s', color: '#e9d5ff' },
  { top: '64%', left: '25%', size: 3, delay: '0.6s', duration: '3.5s', color: '#fff8e7' },
  { top: '68%', left: '73%', size: 2, delay: '1.9s', duration: '4.4s', color: '#fbcfe8' },
  { top: '74%', left: '11%', size: 2.5, delay: '0.1s', duration: '3.9s', color: '#d8b4fe' },
  { top: '79%', left: '86%', size: 3, delay: '1.4s', duration: '3.3s', color: '#fef08a' },
  { top: '85%', left: '34%', size: 2, delay: '2.6s', duration: '4.1s', color: '#ffffff' },
  { top: '88%', left: '62%', size: 2.5, delay: '0.8s', duration: '3.7s', color: '#f9a8d4' },
  { top: '92%', left: '19%', size: 3, delay: '1.7s', duration: '3.6s', color: '#fff8e7' },
  { top: '93%', left: '79%', size: 2, delay: '0.3s', duration: '4.5s', color: '#e9d5ff' },
];

const FOUR_POINT_STARS = [
  { top: '12%', left: '11%', delay: '0.2s', size: 18, color: 'text-pink-300' },
  { top: '17%', right: '13%', delay: '1.1s', size: 22, color: 'text-amber-200' },
  { top: '39%', left: '4%', delay: '1.8s', size: 16, color: 'text-purple-300' },
  { top: '55%', right: '6%', delay: '0.6s', size: 20, color: 'text-pink-200' },
  { top: '76%', left: '15%', delay: '2.2s', size: 17, color: 'text-amber-200' },
  { top: '83%', right: '15%', delay: '1.4s', size: 21, color: 'text-purple-200' },
];

const FLOATING_HEARTS = [
  { left: '8%', delay: '0s', duration: '16s', size: 17, color: '#f472b6' },
  { left: '21%', delay: '3.5s', duration: '19s', size: 14, color: '#c084fc' },
  { left: '36%', delay: '7s', duration: '17s', size: 19, color: '#fb7185' },
  { left: '54%', delay: '1.8s', duration: '20s', size: 15, color: '#f9a8d4' },
  { left: '71%', delay: '5s', duration: '15s', size: 18, color: '#d8b4fe' },
  { left: '87%', delay: '2.5s', duration: '18s', size: 20, color: '#f472b6' },
];

export default function FloatingBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Cosmic pastel nebula glows */}
      <div className="absolute -top-28 -left-24 h-96 w-96 rounded-full bg-pink-500/20 blur-3xl animate-float-slow" />
      <div
        className="absolute top-1/4 -right-24 h-[26rem] w-[26rem] rounded-full bg-purple-500/20 blur-3xl animate-float-slow"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-3xl animate-float-slow"
        style={{ animationDelay: '4s' }}
      />

      {/* Glowing crescent moon */}
      <div className="hidden sm:block absolute top-14 right-10 opacity-75 animate-float-slow">
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
          <path
            d="M34.5 31.2C27.2 31.2 21.3 25.3 21.3 18C21.3 13.7 23.4 9.9 26.6 7.5C25.3 7.2 23.9 7 22.5 7C13.9 7 7 13.9 7 22.5C7 31.1 13.9 38 22.5 38C28.8 38 34.2 34.3 36.6 28.9C35.9 29.8 35.2 30.6 34.5 31.2Z"
            fill="#fde68a"
            style={{ filter: 'drop-shadow(0 0 12px rgba(253,230,138,0.65))' }}
          />
        </svg>
      </div>

      {/* Starfield pinpoint twinkling stars */}
      {PINPOINT_STARS.map((star, idx) => (
        <span
          key={idx}
          className="absolute rounded-full"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
            animation: `starPulse ${star.duration} ease-in-out ${star.delay} infinite`,
          }}
        />
      ))}

      {/* Occasional shooting stars */}
      <div
        className="absolute top-[14%] right-[12%] w-24 h-[2px] rounded-full bg-gradient-to-r from-white via-pink-200 to-transparent opacity-0"
        style={{
          boxShadow: '0 0 10px rgba(255,255,255,0.85)',
          animation: 'shootingStar 9s ease-in-out 2s infinite',
        }}
      />
      <div
        className="hidden md:block absolute top-[28%] right-[24%] w-20 h-[2px] rounded-full bg-gradient-to-r from-amber-100 via-purple-200 to-transparent opacity-0"
        style={{
          boxShadow: '0 0 10px rgba(253,230,138,0.85)',
          animation: 'shootingStar 12s ease-in-out 6.5s infinite',
        }}
      />

      {/* Twinkling 4-point sparkles */}
      {FOUR_POINT_STARS.map((s, idx) => (
        <svg
          key={idx}
          width={s.size}
          height={s.size}
          viewBox="0 0 24 24"
          className={`absolute animate-twinkle ${s.color}`}
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            animationDelay: s.delay,
            filter: 'drop-shadow(0 0 8px rgba(244,114,182,0.55))',
          }}
        >
          <path
            fill="currentColor"
            d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
          />
        </svg>
      ))}

      {/* Gentle rising glowing hearts */}
      {FLOATING_HEARTS.map((heart, idx) => (
        <div
          key={idx}
          className="absolute -bottom-10"
          style={{
            left: heart.left,
            animation: `floatDrift ${heart.duration} linear ${heart.delay} infinite`,
          }}
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            fill={heart.color}
            className="opacity-75"
            style={{ filter: `drop-shadow(0 0 8px ${heart.color})` }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}

      {/* Subtle fluttering butterflies & pastel accents */}
      <div className="hidden sm:block absolute top-28 left-[10%] text-2xl opacity-75 animate-butterfly">
        🦋
      </div>
      <div
        className="hidden sm:block absolute bottom-28 right-[10%] text-2xl opacity-75 animate-butterfly"
        style={{ animationDelay: '1.8s' }}
      >
        🦋
      </div>
      <div className="hidden md:block absolute top-[42%] right-[6%] text-xl opacity-65 animate-ribbon">
        🎀
      </div>
      <div className="hidden md:block absolute bottom-[22%] left-[7%] text-xl opacity-65 animate-float-slow">
        🌷
      </div>
    </div>
  );
}
