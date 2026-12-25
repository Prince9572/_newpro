import React, { useEffect, useRef, useState } from 'react';
import FloatingBackdrop from './components/FloatingBackdrop';
import StageProgress from './components/StageProgress';
import MusicPlayerBar from './components/MusicPlayerBar';
import WelcomeStage from './pages/WelcomeStage';
import LetterStage from './pages/LetterStage';
import QuizStage from './pages/QuizStage';
import ScratchStage from './pages/ScratchStage';
import VideoStage from './pages/VideoStage';
import FinaleStage from './pages/FinaleStage';
import { BIRTHDAY_CONFIG } from './data/birthdayConfig';

export default function App() {
  const [currentStage, setCurrentStage] = useState(1);
  const [highestUnlocked, setHighestUnlocked] = useState(1);

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.55);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.volume = isMuted ? 0 : volume;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleMusicPlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      await startMusic();
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleVolumeChange = (nextVolume) => {
    setVolume(nextVolume);
    if (nextVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const goToStage = (stageNumber) => {
    setCurrentStage(stageNumber);
    setHighestUnlocked((prev) => Math.max(prev, stageNumber));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSurprise = () => {
    startMusic();
    goToStage(2);
  };

  const handleReplaySurprise = () => {
    setCurrentStage(1);
    setHighestUnlocked(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative flex flex-col pb-24">
      {/* Hidden looping birthday melody element (only plays after user interaction) */}
      <audio
        ref={audioRef}
        src={BIRTHDAY_CONFIG.media.musicSrc}
        loop
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <FloatingBackdrop />

      <header className="relative z-20 pt-2">
        <StageProgress
          currentStage={currentStage}
          highestUnlocked={highestUnlocked}
          onSelectStage={(stageId) => {
            if (stageId <= highestUnlocked) {
              setCurrentStage(stageId);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        />
      </header>

      <main className="flex-1 flex items-center justify-center relative z-10 py-2">
        {currentStage === 1 && (
          <WelcomeStage onOpenSurprise={handleOpenSurprise} />
        )}
        {currentStage === 2 && (
          <LetterStage onNext={() => goToStage(3)} />
        )}
        {currentStage === 3 && (
          <QuizStage onNext={() => goToStage(4)} />
        )}
        {currentStage === 4 && (
          <ScratchStage onNext={() => goToStage(5)} />
        )}
        {currentStage === 5 && (
          <VideoStage
            onNext={() => goToStage(6)}
            musicIsPlaying={isPlaying}
            onStartMusic={startMusic}
            onToggleMusic={toggleMusicPlay}
          />
        )}
        {currentStage === 6 && (
          <FinaleStage onReplay={handleReplaySurprise} />
        )}
      </main>

      <MusicPlayerBar
        isPlaying={isPlaying}
        isMuted={isMuted}
        volume={volume}
        onTogglePlay={toggleMusicPlay}
        onToggleMute={toggleMute}
        onVolumeChange={handleVolumeChange}
      />
    </div>
  );
}
