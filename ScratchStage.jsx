import React, { useEffect, useRef, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, Sparkles, RotateCcw } from 'lucide-react';
import { PastelBow } from '../components/PastelDecorations';

export default function ScratchStage({ onNext }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const strokeCountRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);

  const paintFoilLayer = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(280, Math.floor(rect.width * dpr));
    canvas.height = Math.max(200, Math.floor(rect.height * dpr));

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = rect.width;
    const h = rect.height;

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#f472b6');
    grad.addColorStop(0.5, '#c084fc');
    grad.addColorStop(1, '#fb7185');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Starry shimmer dots on foil
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    for (let x = 20; x < w; x += 36) {
      for (let y = 20; y < h; y += 36) {
        ctx.beginPath();
        ctx.arc(x + (y % 72 === 20 ? 10 : 0), y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 22px Fredoka, Nunito, sans-serif';
    ctx.fillText('Scratch Gently Here ✨🎀', w / 2, h / 2 - 12);
    ctx.font = '700 13px Nunito, sans-serif';
    ctx.fillStyle = 'rgba(255, 245, 252, 0.9)';
    ctx.fillText('Swipe with your finger or mouse', w / 2, h / 2 + 18);
  }, []);

  useEffect(() => {
    paintFoilLayer();
  }, [paintFoilLayer]);

  const triggerRevealCelebration = useCallback(() => {
    setIsRevealed(true);
    setScratchPercent(100);
    confetti({
      particleCount: 105,
      spread: 95,
      origin: { y: 0.58 },
      colors: ['#ff85b3', '#fbcfe8', '#d8b4fe', '#fde68a', '#fda4af'],
    });
  }, []);

  const checkScratchProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const { width, height } = canvas;
    const imageData = ctx.getImageData(0, 0, width, height).data;

    let transparent = 0;
    let sampled = 0;
    for (let i = 3; i < imageData.length; i += 64) {
      sampled += 1;
      if (imageData[i] < 128) transparent += 1;
    }

    const pct = sampled > 0 ? Math.round((transparent / sampled) * 100) : 0;
    setScratchPercent(pct);

    if (pct >= 42) {
      triggerRevealCelebration();
    }
  }, [isRevealed, triggerRevealCelebration]);

  const getRelativePoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const scratchAt = (point) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 42;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
    } else {
      ctx.arc(point.x, point.y, 21, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPointRef.current = point;

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 8 === 0) {
      checkScratchProgress();
    }
  };

  const handlePointerDown = (e) => {
    if (isRevealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(getRelativePoint(e));
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || isRevealed) return;
    scratchAt(getRelativePoint(e));
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  const handleReset = () => {
    setIsRevealed(false);
    setScratchPercent(0);
    strokeCountRef.current = 0;
    requestAnimationFrame(() => paintFoilLayer());
  };

  return (
    <section
      aria-labelledby="scratch-heading"
      className="animate-stage-enter w-full max-w-2xl mx-auto px-4 py-4 sm:py-8 relative z-10"
    >
      <div className="glass-card rounded-[2.2rem] p-6 sm:p-10 text-center">
        <div className="flex justify-center mb-2">
          <PastelBow className="w-16 h-10 animate-ribbon" />
        </div>

        <h2
          id="scratch-heading"
          className="font-display text-3xl sm:text-4xl font-bold text-pink-100 text-glow-pink mb-2"
        >
          Your Mystery Birthday Card 🎁✨
        </h2>
        <p className="text-sm sm:text-base text-pink-200/85 font-semibold mb-6">
          Scratch away the starry shimmer below to unwrap your special gift!
        </p>

        <div
          ref={containerRef}
          className="relative w-full min-h-[240px] sm:min-h-[260px] rounded-3xl overflow-hidden border-2 border-pink-300/45 shadow-[0_14px_40px_-12px_rgba(244,114,182,0.45)] bg-gradient-to-br from-[#2d124a] via-[#3c1557] to-[#231042] flex items-center justify-center p-6 select-none"
        >
          <div
            className={`transition-all duration-700 flex flex-col items-center justify-center max-w-md ${
              isRevealed ? 'scale-105' : 'scale-100'
            }`}
          >
            <div className="text-4xl mb-3" aria-hidden="true">
              🎁💗✨
            </div>
            <p className="font-display text-2xl sm:text-[1.7rem] font-bold text-pink-100 text-glow-pink leading-snug">
              Your biggest gift is unlimited happiness, endless smiles, and lots of love! 🎁💗
            </p>
            {isRevealed && (
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-pink-500/25 px-3.5 py-1 text-xs font-bold text-pink-100 border border-pink-300/45 animate-stage-enter">
                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                Gift Unwrapped for Princess Saloni!
              </span>
            )}
          </div>

          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Interactive scratch card surface"
            className={`absolute inset-0 w-full h-full touch-none cursor-crosshair transition-opacity duration-700 ${
              isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-pink-200/80">
          <span>Revealed: {isRevealed ? 100 : scratchPercent}%</span>
          {!isRevealed ? (
            <button
              type="button"
              onClick={triggerRevealCelebration}
              className="underline decoration-pink-300/70 hover:text-white cursor-pointer"
            >
              Tap here to reveal instantly ✨
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Scratch Again</span>
            </button>
          )}
        </div>

        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={onNext}
            disabled={!isRevealed}
            className={`rounded-full px-8 py-3.5 text-base font-bold inline-flex items-center gap-2 transition-all ${
              isRevealed
                ? 'btn-princess cursor-pointer'
                : 'bg-white/10 text-pink-200/50 border border-pink-300/20 cursor-not-allowed'
            }`}
          >
            <span>
              {isRevealed
                ? 'Next: Personal Video & Music 🎬'
                : 'Scratch to Unlock Next Surprise 🎀'}
            </span>
            {isRevealed && <ArrowRight className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </section>
  );
}
