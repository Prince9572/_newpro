import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  ArrowRight,
  Music,
  Film,
} from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../data/birthdayConfig';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function VideoStage({
  onNext,
  musicIsPlaying,
  onStartMusic,
  onToggleMusic,
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTime = () => setCurrentTime(video.currentTime);
    const handleMeta = () => setDuration(video.duration || 0);
    const handleEnded = () => setIsPlaying(false);

    video.addEventListener('timeupdate', handleTime);
    video.addEventListener('loadedmetadata', handleMeta);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTime);
      video.removeEventListener('loadedmetadata', handleMeta);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
        if (!hasInteracted) {
          setHasInteracted(true);
          if (!musicIsPlaying) {
            onStartMusic();
          }
        }
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (e) => {
    const video = videoRef.current;
    if (!video) return;
    const nextTime = parseFloat(e.target.value);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const toggleVideoMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsVideoMuted(video.muted);
  };

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  };

  return (
    <section
      aria-labelledby="video-heading"
      className="animate-stage-enter w-full max-w-3xl mx-auto px-4 py-4 sm:py-8 relative z-10"
    >
      <div className="glass-card rounded-[2.2rem] p-5 sm:p-9">
        <div className="text-center mb-5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/25 border border-purple-300/35 px-3.5 py-1 text-xs font-bold text-purple-100 mb-2">
            <Film className="w-3.5 h-3.5 text-pink-300" />
            <span>Princess Saloni’s Starlight Cinema</span>
          </div>
          <h2
            id="video-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-pink-100 text-glow-pink"
          >
            A Special Film Made With Love 🎬🎀
          </h2>
          <p className="text-sm sm:text-base text-pink-200/85 font-semibold mt-1">
            Press play to watch your personal birthday tribute alongside the birthday melody.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden border-2 border-pink-300/40 bg-black/40 shadow-[0_20px_50px_-15px_rgba(244,114,182,0.4)]">
          <div className="relative aspect-video bg-[#160a28] flex items-center justify-center">
            <video
              ref={videoRef}
              src={BIRTHDAY_CONFIG.media.videoSrc}
              poster={BIRTHDAY_CONFIG.media.videoPoster}
              playsInline
              preload="metadata"
              onClick={togglePlay}
              className="w-full h-full object-cover cursor-pointer"
            />

            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play birthday tribute video"
                className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/15 transition-colors cursor-pointer group focus:outline-none"
              >
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full btn-princess flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white ml-1" />
                </span>
              </button>
            )}
          </div>

          <div className="bg-[#1b0d30]/95 backdrop-blur-md px-4 py-3 border-t border-pink-300/25 flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-pink-200 w-10 tabular-nums">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min="0"
                max={duration || 100}
                step="0.1"
                value={currentTime}
                onChange={handleSeek}
                aria-label="Video playback progress"
                className="flex-1 accent-pink-400 h-1.5 bg-pink-200/25 rounded-lg cursor-pointer"
              />
              <span className="text-xs font-bold text-pink-200 w-10 text-right tabular-nums">
                {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/25 hover:bg-pink-500/40 text-pink-100 border border-pink-300/35 px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>Pause Video</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Play Video</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleVideoMute}
                  aria-label={isVideoMuted ? 'Unmute video audio' : 'Mute video audio'}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-pink-100 transition-colors cursor-pointer"
                >
                  {isVideoMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleMusic}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                    musicIsPlaying
                      ? 'bg-purple-500/30 border-purple-300/50 text-purple-100'
                      : 'bg-white/10 border-pink-300/30 text-pink-100 hover:bg-white/20'
                  }`}
                >
                  <Music className="w-3.5 h-3.5" />
                  <span>
                    {musicIsPlaying ? 'Birthday Music: On' : 'Birthday Music: Paused'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Fullscreen video"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-pink-100 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => {
              if (videoRef.current && !videoRef.current.paused) {
                videoRef.current.pause();
                setIsPlaying(false);
              }
              onNext();
            }}
            className="btn-princess rounded-full px-8 py-3.5 text-base font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Next: Grand Birthday Finale 🎂</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
