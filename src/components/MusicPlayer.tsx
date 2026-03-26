import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "ERR_0x001",
    artist: "SYS.ADMIN",
    url: "https://actions.google.com/sounds/v1/science_fiction/sci_fi_computer_processing.ogg",
    duration: "0:45",
  },
  {
    id: 2,
    title: "VOID_TRANSMISSION",
    artist: "UNKNOWN_ORIGIN",
    url: "https://actions.google.com/sounds/v1/science_fiction/alien_spaceship_engine.ogg",
    duration: "1:20",
  },
  {
    id: 3,
    title: "CORRUPTED_SECTOR",
    artist: "MALWARE.EXE",
    url: "https://actions.google.com/sounds/v1/science_fiction/sci_fi_hum.ogg",
    duration: "0:55",
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const track = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = x / rect.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  return (
    <div className="w-full bg-[#0a140a]/60 backdrop-blur-sm border-4 border-[#39ff14] p-6 relative rounded-lg">
      <div className="absolute top-0 right-0 bg-[#39ff14] text-[#0a140a] px-3 py-1 text-lg font-bold">
        AUDIO_UPLINK
      </div>
      <audio
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        loop={false}
      />
      
      <div className="flex items-center justify-between mb-6 mt-6">
        <div className="flex flex-col">
          <h3 className="text-3xl font-bold text-[#dfff00] truncate max-w-[200px] uppercase glitch-text" data-text={track.title}>
            {track.title}
          </h3>
          <p className="text-[#39ff14] text-xl font-mono tracking-wider uppercase mt-2">
            &gt; {track.artist}
          </p>
        </div>
        
        {/* Cyclone Visualizer */}
        <div className={`w-16 h-16 cyclone-disc ${isPlaying ? 'playing' : ''} border-2 border-[#39ff14] flex items-center justify-center shrink-0`}>
          <div className="w-4 h-4 bg-[#0a140a] rounded-full border-2 border-[#dfff00]"></div>
        </div>
      </div>

      {/* Progress Bar */}
      <div 
        className="h-6 bg-[#112211] border-2 border-[#39ff14] mb-8 cursor-pointer relative"
        onClick={handleProgressClick}
      >
        <div 
          className="absolute top-0 left-0 h-full bg-[#dfff00] transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={handlePrev}
            className="p-2 text-[#39ff14] hover:bg-[#39ff14] hover:text-[#0a140a] border-2 border-transparent hover:border-[#39ff14] transition-none"
          >
            <SkipBack size={28} />
          </button>
          
          <button 
            onClick={handlePlayPause}
            className="p-4 bg-[#0a140a] text-[#dfff00] border-4 border-[#dfff00] hover:bg-[#dfff00] hover:text-[#0a140a] transition-none"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
          </button>
          
          <button 
            onClick={handleNext}
            className="p-2 text-[#39ff14] hover:bg-[#39ff14] hover:text-[#0a140a] border-2 border-transparent hover:border-[#39ff14] transition-none"
          >
            <SkipForward size={28} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="text-[#dfff00] hover:bg-[#dfff00] hover:text-[#0a140a] p-2 transition-none border-2 border-transparent hover:border-[#dfff00]"
          >
            {isMuted || volume === 0 ? <VolumeX size={24} /> : <Volume2 size={24} />}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="w-24"
          />
        </div>
      </div>
    </div>
  );
}
