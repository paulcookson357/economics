'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  FileText, 
  Download, 
  ArrowRight,
  TrendingDown,
  Building,
  Users,
  Vote,
  Compass,
  Radio,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface StoryScene {
  id: number;
  timeRange: string;
  duration: number; // in seconds
  title: string;
  tagline: string;
  narration: string[];
  visualPrompt: string;
  dataCallouts: { label: string; value: string; color: string }[];
  graphicType: 'math_trap' | 'toast' | 'debt_pact' | 'complicity' | 'awakening';
}

const scenes: StoryScene[] = [
  {
    id: 1,
    timeRange: '00:00 – 00:25',
    duration: 25,
    title: 'The Mathematical Impossibility',
    tagline: 'When earning in the top 15% still leaves you unable to afford a home.',
    narration: [
      'You did everything they told you to do.',
      'You studied hard, took on the student loans, secured the professional job, and avoided frivolous spending.',
      'Yet, month after month, the math does not work.',
      'You earn more paper money than your parents did at your age, but you are living in a rented room, rationing the heating, and deferring the idea of ever having a child.',
      'For years, you assumed you were failing.',
      'Until you look closer at the numbers—and realize the game was rigged before you were born.'
    ],
    visualPrompt: 'Maya (31, Civil Engineer) stares at an estate agent notification: Rent £1,950/mo. Deposit needed: £78,000.',
    dataCallouts: [
      { label: 'Maya Annual Salary', value: '£46,000 (Top 15%)', color: '#06b6d4' },
      { label: 'Price-to-Income Ratio', value: '8.4x', color: '#f43f5e' },
      { label: 'Avg Monthly Rent Burden', value: '48% of Net Pay', color: '#f59e0b' },
    ],
    graphicType: 'math_trap'
  },
  {
    id: 2,
    timeRange: '00:25 – 00:55',
    duration: 30,
    title: 'The Sunday Dinner Toast',
    tagline: 'Celebrating four hundred percent gains on an inanimate pile of bricks.',
    narration: [
      'Every weekend across the nation, dinner tables celebrate the same miracle: "Our house has gone up four hundred percent!"',
      'They talk about it as if it were personal genius, financial thrift, or economic growth.',
      'But the house didn’t grow new bedrooms. It didn’t become more productive.',
      'It is the exact same pile of bricks.',
      'What actually happened is far darker: Every single person who signed a mortgage entered an unwritten contract with the state to bid up static assets using leverage—forcing future generations to pay the ransom.'
    ],
    visualPrompt: 'A suburban dining room toast: "Bought in 1986 for £38,000, now valued at £480,000." The house hasn\'t changed; currency flooded the street.',
    dataCallouts: [
      { label: '1986 Purchase Price', value: '£38,000 (2.7x Income)', color: '#10b981' },
      { label: '2024 Valuation', value: '£480,000 (8.8x Income)', color: '#f43f5e' },
      { label: 'Physical Brick Expansion', value: '0% (Static Asset)', color: '#a1a1aa' },
    ],
    graphicType: 'toast'
  },
  {
    id: 3,
    timeRange: '00:55 – 01:30',
    duration: 35,
    title: 'The Faustian Debt Pact',
    tagline: 'How 40 years of falling interest rates turned housing into the apex debt vessel.',
    narration: [
      'In 1971, when money was severed from gold, the rules of human economics broke.',
      'To keep the fiat debt engine from collapsing, governments needed someone to warehouse trillions in new credit.',
      'They chose residential shelter.',
      'For forty years, central banks dropped interest rates lower and lower. With every cut, purchasing power for monthly payments surged—and house prices exploded into the stratosphere.',
      'The generation that bought in early rode a one-way escalator of central bank subsidies. They didn’t build wealth; they extracted it directly from their children’s future paychecks.'
    ],
    visualPrompt: 'Central bank rate cuts from 16% in 1981 to 0% in 2020. With each cut, asset prices double while real productivity flatlines.',
    dataCallouts: [
      { label: '1981 Interest Rate', value: '15.8%', color: '#3b82f6' },
      { label: '2020 ZIRP Rate', value: '0.1%', color: '#8b5cf6' },
      { label: 'Boomer Wealth at 35', value: '21.3% of US Total', color: '#f59e0b' },
      { label: 'Millennial Wealth at 35', value: '5.1% of US Total', color: '#ef4444' }
    ],
    graphicType: 'debt_pact'
  },
  {
    id: 4,
    timeRange: '01:30 – 02:05',
    duration: 35,
    title: 'The Spectrum of Complicity',
    tagline: 'The Technocrats, the Willfully Blind, and the Genuinely Unaware.',
    narration: [
      'Make no mistake: everyone who participated in the debt inflation engine shares complicity.',
      'At the top sit the politicians and central bankers who engineered the debt to preserve their own power.',
      'Beside them are the willfully blind: the landlords and speculators who celebrated rising prices while aggressively lobbying against new housing to protect their portfolios. They knew the damage and didn’t care.',
      'And then there are the millions who were simply ignorant—voters who genuinely believed the television when it told them rising property was "prosperity," blind to the fact that their pension was paid for by the indentured servitude of their daughters.'
    ],
    visualPrompt: 'Three tiers: 1. The Technocrats (Rate manipulation), 2. The Willfully Blind (Buy-to-let NIMBYs), 3. The Unaware (Believing the paper wealth myth).',
    dataCallouts: [
      { label: 'Tier 1: Technocrats', value: 'Rate Suppression', color: '#ef4444' },
      { label: 'Tier 2: Willfully Blind', value: 'Lobbying & NIMBYism', color: '#f59e0b' },
      { label: 'Tier 3: The Unaware', value: 'Paper Wealth Illusion', color: '#10b981' }
    ],
    graphicType: 'complicity'
  },
  {
    id: 5,
    timeRange: '02:05 – 02:45',
    duration: 40,
    title: 'The Biological Cost & The Awakening',
    tagline: 'When society prices youth out of shelter, fertility collapses. The escape is code, not politics.',
    narration: [
      'This was never just about money. It is about human biology.',
      'When a society prices its own young out of shelter, family formation collapses. Birth rates crater. Hope dissolves.',
      'A civilization that sacrifices its youth to protect the paper valuations of its elderly has signed its own death warrant.',
      'But the spell is breaking. The young are no longer begging the political class for minor subsidies that only push prices higher.',
      'The math is exposed. The ledger is broken.',
      'It is time to bypass the architects of debt, dismantle the fiat illusion, and reclaim the future.'
    ],
    visualPrompt: 'Suburban dusk with empty four-bedroom homes vs compact flats. Fertility rate at 1.55. Maya turns toward a cryptographic voting referendum.',
    dataCallouts: [
      { label: 'Total Fertility Rate', value: '1.55 (Record Low)', color: '#ec4899' },
      { label: 'First-Time Buyer Age', value: '36 Years', color: '#f59e0b' },
      { label: 'Trust in Government', value: '16% (All-Time Low)', color: '#14b8a6' },
      { label: 'Structural Exit', value: 'Direct Blockchain Referenda', color: '#06b6d4' }
    ],
    graphicType: 'awakening'
  }
];

export default function StolenFuturePage() {
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [audioDuration, setAudioDuration] = useState(165);
  const [audioLoaded, setAudioLoaded] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const configuredDuration = scenes.reduce((acc, s) => acc + s.duration, 0);
  const totalDuration = audioDuration > 0 ? audioDuration : configuredDuration;
  const scale = audioDuration > 0 ? audioDuration / configuredDuration : 1;

  // Format MM:SS helper
  const formatTime = (secs: number) => {
    const safeSecs = Math.max(0, Math.floor(secs));
    const mins = Math.floor(safeSecs / 60);
    const rem = safeSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  };

  // Dynamically calibrate scene start/end ranges based on actual audio runtime
  const dynamicScenes = scenes.map((s, idx) => {
    let start = 0;
    for (let i = 0; i < idx; i++) {
      start += scenes[i].duration * scale;
    }
    const duration = s.duration * scale;
    const end = start + duration;
    return {
      ...s,
      actualStart: start,
      actualEnd: end,
      displayTimeRange: `${formatTime(start)} – ${formatTime(end)}`
    };
  });

  const activeScene = dynamicScenes[currentSceneIdx] || dynamicScenes[0];

  // Sync mute state to audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Sync playback rate to audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // Handle Play / Pause Toggle
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.warn('Playback error or blocked autoplay:', err);
      });
    }
  };

  // Time update event handler from audio tag
  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const current = audioRef.current.currentTime;
    setElapsedSeconds(current);

    // Calculate active scene based on dynamic ranges
    for (let i = 0; i < dynamicScenes.length; i++) {
      if (current < dynamicScenes[i].actualEnd || i === dynamicScenes.length - 1) {
        if (currentSceneIdx !== i) {
          setCurrentSceneIdx(i);
        }
        break;
      }
    }
  };

  // When audio metadata is loaded
  const handleLoadedMetadata = () => {
    if (audioRef.current && !isNaN(audioRef.current.duration) && audioRef.current.duration > 0) {
      setAudioDuration(audioRef.current.duration);
      setAudioLoaded(true);
      setAudioError(false);
    }
  };

  // Seek audio to specific second
  const seekTo = (seconds: number) => {
    const clamped = Math.max(0, Math.min(seconds, totalDuration));
    setElapsedSeconds(clamped);
    if (audioRef.current) {
      audioRef.current.currentTime = clamped;
    }

    // Update scene index based on target time
    for (let i = 0; i < dynamicScenes.length; i++) {
      if (clamped < dynamicScenes[i].actualEnd || i === dynamicScenes.length - 1) {
        setCurrentSceneIdx(i);
        break;
      }
    }
  };

  const handleNext = () => {
    if (currentSceneIdx < dynamicScenes.length - 1) {
      seekTo(dynamicScenes[currentSceneIdx + 1].actualStart);
    }
  };

  const handlePrev = () => {
    if (currentSceneIdx > 0) {
      seekTo(dynamicScenes[currentSceneIdx - 1].actualStart);
    }
  };

  const handleReset = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentSceneIdx(0);
    setElapsedSeconds(0);
  };

  const selectScene = (idx: number) => {
    seekTo(dynamicScenes[idx].actualStart);
  };

  const progressPercent = Math.min(100, Math.max(0, (elapsedSeconds / totalDuration) * 100));

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto px-6 sm:px-8 py-16 md:py-20">
      
      {/* Hidden Native Audio Element */}
      <audio
        ref={audioRef}
        src="/audio/The_Stolen_Future.m4a"
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentSceneIdx(0);
          setElapsedSeconds(0);
          if (audioRef.current) audioRef.current.currentTime = 0;
        }}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onError={() => setAudioError(true)}
      />

      {/* Header */}
      <header className="mb-10 border-b border-white/10 pb-8">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="inline-block px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-medium tracking-wide">
            Illustrative Narrative Story
          </div>
          <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            Synchronized Audio & Storyboard Experience
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 font-outfit">
          The Stolen Future.
        </h1>
        <p className="text-xl text-gray-400 font-light leading-relaxed max-w-3xl">
          An anatomy of complicity: A young engineer's investigation into why the mathematical physics of hard work broke, and how forty years of mortgage debt stolen from the future created the modern generational divide.
        </p>

        {/* Live Audio Source File Status Badge */}
        <div className="mt-6 p-3.5 rounded-xl bg-zinc-900/60 border border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2.5">
            {audioError ? (
              <span className="flex items-center gap-1.5 text-amber-400">
                <AlertCircle className="w-4 h-4" />
                Audio source unavailable.
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Audio Loaded: <span className="text-zinc-200 font-semibold">The_Stolen_Future.m4a</span>
              </span>
            )}
            <span className="text-zinc-500">•</span>
            <span className="text-zinc-400">{formatTime(totalDuration)} total runtime</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/audio/The_Stolen_Future.m4a"
              download
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors border border-white/5"
            >
              <Download className="w-3.5 h-3.5 text-rose-400" />
              <span>Download Audio File (.m4a)</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Interactive Video / Storyboard Player Stage */}
      <section className="mb-16">
        <div className="rounded-3xl bg-zinc-950/90 border border-white/10 overflow-hidden shadow-2xl backdrop-blur-2xl relative">
          
          {/* Ambient Lighting */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Top Bar with Timeline Progress */}
          <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-black/40">
            <div className="flex items-center gap-3">
              <span className={`w-2.5 h-2.5 rounded-full ${isPlaying ? 'bg-rose-500 animate-pulse' : 'bg-zinc-600'}`} />
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                  Scene {activeScene.id} of {scenes.length}
                </span>
                <h3 className="text-lg font-bold text-white font-outfit">
                  {activeScene.title}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
              <span className="bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                {activeScene.timeRange}
              </span>
              <span className="text-white font-semibold">
                {formatTime(elapsedSeconds)} / {formatTime(totalDuration)}
              </span>
            </div>
          </div>

          {/* Continuous Interactive Scrubber Bar */}
          <div className="px-6 py-2.5 bg-zinc-900/40 border-b border-white/5 flex items-center gap-3">
            <span className="text-[11px] font-mono text-zinc-400 w-10 text-right">{formatTime(elapsedSeconds)}</span>
            <div className="relative flex-1 group py-2 cursor-pointer">
              <input
                type="range"
                min={0}
                max={totalDuration}
                step={0.1}
                value={elapsedSeconds}
                onChange={(e) => seekTo(parseFloat(e.target.value))}
                aria-label="Audio timeline scrubber"
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-zinc-800 accent-rose-500 hover:accent-rose-400 focus:outline-none"
              />
              {/* Visual fill indicator */}
              <div 
                className="absolute top-1/2 -translate-y-1/2 left-0 h-1.5 bg-gradient-to-r from-rose-500 to-indigo-500 rounded-l-lg pointer-events-none"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-[11px] font-mono text-zinc-400 w-10">{formatTime(totalDuration)}</span>
          </div>

          {/* Stepper Tabs */}
          <div className="grid grid-cols-5 border-b border-white/5 bg-zinc-900/30 text-xs font-mono">
            {scenes.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => selectScene(idx)}
                className={`py-2.5 px-2 text-center transition-all truncate border-r last:border-r-0 border-white/5 ${
                  currentSceneIdx === idx 
                    ? 'bg-rose-500/20 text-rose-300 font-bold border-b-2 border-b-rose-500' 
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.02]'
                }`}
              >
                <span className="hidden sm:inline">Scene {s.id}: </span>
                <span className="truncate">{s.title.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Visual Presentation Arena */}
          <div className="p-6 sm:p-10 min-h-[420px] flex flex-col justify-between relative">
            
            {/* Tagline & Visual Cue */}
            <div className="mb-6">
              <div className="text-xs font-mono text-rose-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Core Narrative Beat</span>
              </div>
              <h4 className="text-xl sm:text-2xl font-semibold text-white font-outfit mb-3">
                "{activeScene.tagline}"
              </h4>
              <p className="text-xs text-zinc-400 italic bg-black/40 border-l-2 border-rose-500/50 p-2.5 rounded-r-lg max-w-2xl font-mono">
                Visual Cues: {activeScene.visualPrompt}
              </p>
            </div>

            {/* Dynamic Animated Scene Graphic */}
            <div className="my-6 p-6 rounded-2xl bg-zinc-900/60 border border-white/10">
              
              {activeScene.graphicType === 'math_trap' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400 border-b border-white/5 pb-2">
                    <span>THE BROKEN PROMISE: INCOME VS HOUSING COST</span>
                    <span className="text-rose-400">1986 vs 2024</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-black/30 border border-white/5">
                      <div className="text-xs text-zinc-400 mb-1">Parent (Age 30 in 1986)</div>
                      <div className="text-xl font-bold text-emerald-400 font-outfit">£14,000 / £38,000</div>
                      <p className="text-xs text-zinc-400 mt-1">Home was <strong>2.7x</strong> annual wage. Single earner supported family of 4.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-black/30 border border-white/5">
                      <div className="text-xs text-zinc-400 mb-1">Maya (Age 30 in 2024)</div>
                      <div className="text-xl font-bold text-rose-400 font-outfit">£46,000 / £390,000</div>
                      <p className="text-xs text-zinc-400 mt-1">Home is <strong>8.5x</strong> annual wage. Requires 11 years of savings for deposit.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeScene.graphicType === 'toast' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400 border-b border-white/5 pb-2">
                    <span>THE TOAST ILLUSION: THE SAME BRICKS, CHEAPER MONEY</span>
                    <span className="text-amber-400">The Salt Pot in Action</span>
                  </div>
                  <div className="p-4 rounded-xl bg-black/30 border border-white/5 text-center">
                    <div className="text-2xl font-bold text-white font-outfit mb-1">
                      £38,000 → £480,000 (+1,163%)
                    </div>
                    <p className="text-xs text-zinc-400 max-w-xl mx-auto">
                      The house did not become 10x better shelter. The purchasing power of the pound collapsed as trillions in central bank credit chased the exact same static plot of dirt.
                    </p>
                  </div>
                </div>
              )}

              {activeScene.graphicType === 'debt_pact' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400 border-b border-white/5 pb-2">
                    <span>THE 40-YEAR RATE COLLAPSE & WEALTH DRIFT</span>
                    <span className="text-purple-400">Fed DFA Distribution</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-black/30 border border-white/5 text-center">
                      <div className="text-xs text-zinc-400 mb-1">Boomer Wealth Share at Age 35</div>
                      <div className="text-3xl font-bold text-amber-400 font-outfit">21.3%</div>
                      <p className="text-[11px] text-zinc-400 mt-1">1989 Baseline</p>
                    </div>
                    <div className="p-4 rounded-xl bg-black/30 border border-white/5 text-center">
                      <div className="text-xs text-zinc-400 mb-1">Millennial Wealth Share at Age 35</div>
                      <div className="text-3xl font-bold text-rose-400 font-outfit">5.1%</div>
                      <p className="text-[11px] text-zinc-400 mt-1">2023 Reality (-76% Deficit)</p>
                    </div>
                  </div>
                </div>
              )}

              {activeScene.graphicType === 'complicity' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400 border-b border-white/5 pb-2">
                    <span>THE SPECTRUM OF GENERATIONAL COMPLICITY</span>
                    <span className="text-red-400">Accountability Architecture</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20">
                      <div className="font-bold text-rose-400 font-outfit mb-1 flex items-center gap-1.5">
                        <Vote className="w-3.5 h-3.5" />
                        <span>1. The Technocrats</span>
                      </div>
                      <p className="text-zinc-400 text-[11px] leading-relaxed">
                        Central bankers and politicians who engineered zero interest rates and mortgage guarantees to prevent debt deflation.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/20">
                      <div className="font-bold text-amber-400 font-outfit mb-1 flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5" />
                        <span>2. The Willfully Blind</span>
                      </div>
                      <p className="text-zinc-400 text-[11px] leading-relaxed">
                        Landlords and NIMBY coalitions who celebrated rising portfolios while lobbying against house building to starve supply.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
                      <div className="font-bold text-emerald-400 font-outfit mb-1 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" />
                        <span>3. The Unaware</span>
                      </div>
                      <p className="text-zinc-400 text-[11px] leading-relaxed">
                        Ordinary families who signed mortgages in good faith, naive to how the debt engine extracts from their children.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeScene.graphicType === 'awakening' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400 border-b border-white/5 pb-2">
                    <span>THE SYSTEMIC RESTRUCTURING</span>
                    <span className="text-cyan-400">Zero-Type Exit Doctrine</span>
                  </div>
                  <div className="p-5 rounded-xl bg-gradient-to-r from-cyan-950/30 to-blue-950/30 border border-cyan-500/30 text-center">
                    <h5 className="text-lg font-bold text-white font-outfit mb-2">
                      "Fix the Money. Demolish the Vessel. Restore the Future."
                    </h5>
                    <p className="text-xs text-zinc-300 max-w-xl mx-auto leading-relaxed">
                      The solution is not more taxpayer debt guarantees or 40-year mortgages. It is stripping shelter of its speculative monetary premium and establishing transparent, hard-money economic primitives.
                    </p>
                  </div>
                </div>
              )}

              {/* Data Callout Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
                {activeScene.dataCallouts.map((dc, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-black/30 border border-white/5">
                    <div className="text-[10px] font-mono text-zinc-400 truncate">{dc.label}</div>
                    <div className="text-sm font-bold font-outfit mt-0.5 truncate" style={{ color: dc.color }}>
                      {dc.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Spoken Narration Script Box */}
            <div className="p-5 sm:p-6 rounded-2xl bg-black/60 border border-white/10 mt-2">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-400 mb-3 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-3.5 h-3.5 text-rose-400" />
                  <span>Voiceover Script (Scene {activeScene.id})</span>
                </div>
                {isPlaying && (
                  <div className="flex items-center gap-1 text-[11px] text-rose-400 animate-pulse">
                    <span className="w-1 h-3 bg-rose-500 rounded-full animate-bounce [animation-delay:0ms]" />
                    <span className="w-1 h-4 bg-rose-500 rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-1 h-2 bg-rose-500 rounded-full animate-bounce [animation-delay:300ms]" />
                    <span className="ml-1">Playing Audio</span>
                  </div>
                )}
              </div>
              <div className="space-y-2.5 text-sm sm:text-base text-zinc-200 leading-relaxed font-sans">
                {activeScene.narration.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Player Controls */}
          <div className="p-5 bg-black/80 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Playback Button Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                disabled={currentSceneIdx === 0}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 disabled:opacity-30 disabled:pointer-events-none transition-all"
                aria-label="Previous scene"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={togglePlay}
                id="play-narrative-btn"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-sm transition-all shadow-lg shadow-rose-900/30"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
                <span>{isPlaying ? 'Pause Story' : 'Play Narrative'}</span>
              </button>

              <button
                onClick={handleNext}
                disabled={currentSceneIdx === scenes.length - 1}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 disabled:opacity-30 disabled:pointer-events-none transition-all"
                aria-label="Next scene"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                onClick={handleReset}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all ml-1"
                title="Restart narrative"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Playback Speed Controls */}
            <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-lg border border-white/5 text-xs font-mono">
              {[1.0, 1.25, 1.5].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setPlaybackRate(rate)}
                  className={`px-2 py-0.5 rounded text-[11px] transition-colors ${
                    playbackRate === rate ? 'bg-rose-500 text-white font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>

            {/* Audio Toggle & Download Link */}
            <div className="flex items-center gap-4 text-xs font-mono">
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                <span>{isMuted ? 'Muted' : 'Narrator Active'}</span>
              </button>

              <div className="h-4 w-px bg-white/10" />

              <a
                href="/audio/The_Stolen_Future_Script.md"
                download
                className="flex items-center gap-1.5 text-zinc-400 hover:text-rose-300 transition-colors"
                title="Download formatted NotebookLM script"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Script (.MD)</span>
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* Production Guide & NotebookLM Prompt Integration */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        
        {/* NotebookLM Instructions */}
        <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-outfit">Generate with NotebookLM</h3>
              <p className="text-xs text-zinc-400 font-mono">Google NotebookLM Audio Deep Dive</p>
            </div>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed mb-4">
            The script has been formulated as a standalone source document inside <code className="text-purple-300 bg-purple-950/40 px-1.5 py-0.5 rounded">notebooklm_sources/the_stolen_future_story.md</code>. Upload it to NotebookLM with the included prompt to generate a studio-grade, dual-host podcast episode explaining Maya's story and the macroeconomic math.
          </p>
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 font-mono text-xs text-zinc-400">
            <strong>Target Hosts:</strong> Host 1 represents Maya's generation realizing the theft; Host 2 explains the 1971 monetary physics, Cantillon effect, and spectrum of complicity.
          </div>
        </div>

        {/* Video Production Blueprint */}
        <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-outfit">Video Storyboard Guide</h3>
              <p className="text-xs text-zinc-400 font-mono">2.5-Minute YouTube / Social Asset</p>
            </div>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed mb-4">
            Designed for 16:9 widescreen or 9:16 vertical shorts. Pair the voiceover track with minimalist 2D motion graphics: animated price-to-income divergence curves, the dinner table salt pot animation, and the three-tier complicity hierarchy.
          </p>
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 font-mono text-xs text-zinc-400">
            <strong>Key Visual Invariant:</strong> Never depict the house physically growing. Show the flooded currency rising while young people drown in debt.
          </div>
        </div>

      </section>

      {/* Navigation Footer */}
      <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link 
          href="/the-generational-betrayal" 
          className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Module 05: The Generational Betrayal</span>
        </Link>

        <Link 
          href="/dispatches/the-call-to-action" 
          className="flex items-center gap-2 text-sm text-rose-400 hover:text-rose-300 transition-colors font-medium"
        >
          <span>Continue to The Call to Action</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}
