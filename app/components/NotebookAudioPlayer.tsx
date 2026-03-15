'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, FastForward, Rewind, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface NotebookAudioPlayerProps {
  title: string;
  audioSrc: string; // The URL to the .m4a file
}

export default function NotebookAudioPlayer({ title, audioSrc }: NotebookAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current || !audioSrc) return; // Don't crash if no audio file yet

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const skipForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime += 10;
    }
  };

  const skipBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime -= 10;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel rounded-2xl p-6 shadow-2xl shadow-indigo-500/10 border border-white/5 relative overflow-hidden group"
    >
      {/* Subtle background glow when playing */}
      <div className={`absolute inset-0 bg-indigo-500/5 transition-opacity duration-1000 ${isPlaying ? 'opacity-100' : 'opacity-0'}`} />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-[2px]">
              <div className="h-full w-full bg-[#12121a] rounded-full flex items-center justify-center">
                <Volume2 size={16} className="text-indigo-400" />
              </div>
            </div>
            <div>
              <p className="text-xs text-indigo-400 uppercase tracking-widest font-semibold mb-1">NotebookLM Overview</p>
              <h3 className="text-lg font-medium text-white">{title}</h3>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 bg-white/10 rounded-full mb-6 overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/50 blur-sm" />
          </motion.div>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center space-x-8">
          <button onClick={skipBackward} className="text-gray-400 hover:text-white transition-colors">
            <Rewind size={20} />
          </button>
          
          <button 
            onClick={togglePlay}
            disabled={!audioSrc}
            className={`h-14 w-14 rounded-full flex items-center justify-center transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]
              ${!audioSrc ? 'bg-gray-800 text-gray-500 cursor-not-allowed shadow-none' : 'bg-white text-black hover:scale-105'}`}
            title={!audioSrc ? "Waiting for audio file..." : "Play/Pause"}
          >
            {isPlaying ? <Pause size={24} className="fill-black" /> : <Play size={24} className={!audioSrc ? "fill-gray-500 ml-1" : "fill-black ml-1"} />}
          </button>
          
          <button onClick={skipForward} className="text-gray-400 hover:text-white transition-colors">
            <FastForward size={20} />
          </button>
        </div>
      </div>
      
      {/* Hidden actual audio element - natively supports .m4a */}
      {audioSrc && <audio ref={audioRef} src={audioSrc} preload="metadata" />}
      
      {/* Helper text if no audio found */}
      {!audioSrc && (
        <p className="text-xs text-gray-500 mt-4 text-center">Place your downloaded .m4a file in the public folder and link it in this page's code.</p>
      )}
    </motion.div>
  );
}
