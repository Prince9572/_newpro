import React from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../data/birthdayConfig';

export default function MusicPlayerBar({
  isPlaying,
  isMuted,
  volume,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
}) {
  return (
    <aside
      aria-label="Birthday music controls"
      className="fixed bottom-4 right-4 left-4 sm:left-auto z-40 flex justify-center sm:justify-end pointer-events-none"
    >
      <div className="pointer-events-auto glass-card rounded-full px-3.5 py-2 flex items-center gap-2.5 sm:gap-3 shadow-xl max-w-full">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="w-9 h-9 rounded-full btn-princess flex items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          )}
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-end gap-[2px] h-4 w-4 shrink-0" aria-hidden="true">
            {isPlaying ? (
              <>
                <span
                  className="w-[3px] bg-pink-400 rounded-full"
                  style={{ animation: 'eqBar 0.7s ease-in-out infinite' }}
                />
                <span
                  className="w-[3px] bg-purple-300 rounded-full"
                  style={{ animation: 'eqBar 0.9s ease-in-out 0.2s infinite' }}
                />
                <span
                  className="w-[3px] bg-rose-300 rounded-full"
                  style={{ animation: 'eqBar 0.6s ease-in-out 0.35s infinite' }}
                />
              </>
            ) : (
              <Music className="w-4 h-4 text-pink-300" />
            )}
          </div>
          <span className="text-xs font-bold text-pink-100 truncate max-w-[140px] sm:max-w-[180px]">
            {BIRTHDAY_CONFIG.media.musicTitle}
          </span>
        </div>

        <div className="flex items-center gap-1.5 pl-1 border-l border-pink-300/25">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute music' : 'Mute music'}
            className="p-1.5 rounded-full text-pink-200 hover:bg-pink-400/20 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Background music volume"
            className="w-16 sm:w-20 accent-pink-400 cursor-pointer h-1.5 bg-pink-200/25 rounded-lg"
          />
        </div>
      </div>
    </aside>
  );
}
