import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, Music } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { LanguageCode } from '../services/storage';
import { playBreathChime, speakText, stopSpeaking } from '../services/voice';
import { ResilientImage } from './ResilientImage';

interface CalmOasisProps {
  t: TranslationBundle;
  language: LanguageCode;
  autoStartSignal?: number;
}

type BreathPhase = 'ready' | 'inhale' | 'hold' | 'exhale';

export const CalmOasis: React.FC<CalmOasisProps> = ({
  t,
  language,
  autoStartSignal = 0,
}) => {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>('ready');
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cycles, setCycles] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [chimeEnabled, setChimeEnabled] = useState(true);

  useEffect(() => {
    if (autoStartSignal > 0) {
      setPhase('inhale');
      setSecondsLeft(4);
      setRunning(true);
    }
  }, [autoStartSignal]);

  useEffect(() => {
    if (!running) return;
    if (phase === 'ready') {
      setPhase('inhale');
      setSecondsLeft(4);
      return;
    }

    if (secondsLeft === 4) {
      if (chimeEnabled) playBreathChime(phase);
      if (voiceEnabled) {
        const prompt =
          phase === 'inhale' ? t.inhale : phase === 'hold' ? t.hold : t.exhale;
        speakText(prompt, language);
      }
    }

    const timer = window.setTimeout(() => {
      if (secondsLeft > 1) {
        setSecondsLeft((s) => s - 1);
      } else {
        if (phase === 'inhale') {
          setPhase('hold');
          setSecondsLeft(4);
        } else if (phase === 'hold') {
          setPhase('exhale');
          setSecondsLeft(4);
        } else {
          setCycles((c) => c + 1);
          setPhase('inhale');
          setSecondsLeft(4);
        }
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [running, phase, secondsLeft, chimeEnabled, voiceEnabled, language, t]);

  const handleReset = () => {
    setRunning(false);
    setPhase('ready');
    setSecondsLeft(4);
    setCycles(0);
    stopSpeaking();
  };

  const phaseLabel =
    phase === 'inhale'
      ? t.inhale
      : phase === 'hold'
      ? t.hold
      : phase === 'exhale'
      ? t.exhale
      : t.readyBreath;

  const circleScale =
    phase === 'inhale' || phase === 'hold' ? 'scale-110' : 'scale-75';

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive Breathing Circle */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 flex flex-col items-center justify-between space-y-6">
        <div className="w-full text-center space-y-1.5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900">
            {t.oasisTitle}
          </h2>
          <p className="text-sm text-stone-600 max-w-lg mx-auto">{t.oasisSubtitle}</p>
        </div>

        {/* Breathing Circle Stage */}
        <div className="relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72 my-2">
          <div
            className={`absolute inset-4 rounded-full bg-[#3D7068]/10 transition-transform duration-[4000ms] ease-in-out ${circleScale}`}
          />
          <div
            className={`relative w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br from-[#3D7068] to-[#528980] text-white shadow-lg flex flex-col items-center justify-center transition-transform duration-[4000ms] ease-in-out ${circleScale}`}
          >
            <span className="font-display text-2xl sm:text-3xl font-semibold">
              {phaseLabel}
            </span>
            {running && (
              <span className="mt-1 font-mono text-2xl font-medium tabular-nums opacity-90">
                {secondsLeft}
              </span>
            )}
          </div>
        </div>

        {/* Controls & Toggles */}
        <div className="w-full flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (running) {
                  setRunning(false);
                  stopSpeaking();
                } else {
                  if (phase === 'ready') {
                    setPhase('inhale');
                    setSecondsLeft(4);
                  }
                  setRunning(true);
                }
              }}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#3D7068] text-white text-sm font-semibold hover:bg-[#315B54] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{running ? t.pauseBreathing : t.startBreathing}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="min-h-[46px] px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-700 text-sm font-medium hover:bg-stone-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.resetBreathing}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-stone-600 pt-1">
            <span className="tabular-nums">
              {t.cyclesCompleted}: <strong className="text-stone-900">{cycles}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setVoiceEnabled((v) => !v)}
              className={`min-h-[36px] px-3 py-1 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                voiceEnabled ? 'bg-[#EBF3F0] text-[#3D7068] font-medium' : 'bg-stone-100 text-stone-500'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{t.voiceGuidanceToggle}</span>
            </button>
            <button
              type="button"
              onClick={() => setChimeEnabled((c) => !c)}
              className={`min-h-[36px] px-3 py-1 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                chimeEnabled ? 'bg-[#EBF3F0] text-[#3D7068] font-medium' : 'bg-stone-100 text-stone-500'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              <span>{t.chimeToggle}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Nature Sanctuary Visual Card */}
      <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/90 overflow-hidden flex flex-col">
        <div className="relative h-64 sm:h-72 lg:h-full lg:min-h-[360px] w-full">
          <ResilientImage
            src="/src/assets/images/calm_oasis_nature_1796979091578.jpg"
            alt={t.oasisTitle}
            variant="oasis"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex flex-col justify-end p-6 text-white space-y-2">
            <p className="font-display text-2xl font-semibold">4s · 4s · 4s</p>
            <p className="text-sm text-white/90">
              {t.inhale} · {t.hold} · {t.exhale}
            </p>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed pt-1">
              {t.oasisStressNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
