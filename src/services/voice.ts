import type { ActiveTab, LanguageCode } from './storage';
import { getLanguageMeta } from '../i18n/translations';

export function speakText(
  text: string,
  langCode: LanguageCode,
  onEnd?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const meta = getLanguageMeta(langCode);
    utterance.lang = meta.bcp47;
    utterance.rate = 0.93;
    utterance.pitch = 1.02;

    const voices = window.speechSynthesis.getVoices();
    const exactMatch = voices.find((v) =>
      v.lang.toLowerCase().startsWith(langCode.toLowerCase())
    );
    if (exactMatch) {
      utterance.voice = exactMatch;
    }

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

let audioCtx: AudioContext | null = null;

export function playBreathChime(phase: 'inhale' | 'hold' | 'exhale'): void {
  if (typeof window === 'undefined') return;
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    const freq = phase === 'inhale' ? 432 : phase === 'hold' ? 528 : 342;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.055, audioCtx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.65);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.7);
  } catch {
    // Ignore audio context restrictions
  }
}

export type VoiceAction =
  | { type: 'navigate'; tab: ActiveTab }
  | { type: 'start_breathing' }
  | { type: 'pause_breathing' }
  | { type: 'lock_app' }
  | { type: 'ask_ai'; question: string };

export function parseVoiceCommand(rawTranscript: string): VoiceAction {
  const t = rawTranscript.toLowerCase().trim();

  // Breathing / Calm Oasis
  if (
    /breath|calm|oasis|relax|inhale|exhale|تنفس|واحة|هدوء|استرخ|شهيق|زفير|respir|atmen|nefes|सांस|呼吸/i.test(
      t
    )
  ) {
    if (/stop|pause|توقف|إيقاف|قف|arrête|pausa|dur/i.test(t)) {
      return { type: 'pause_breathing' };
    }
    return { type: 'start_breathing' };
  }

  // Nutrition guide
  if (/nutrit|food|diet|eat|meal|تغذية|أكل|طعام|وجب|وحام|غذاء|nutrici|ernähr|beslen|पोषण|营养|栄養/i.test(t)) {
    return { type: 'navigate', tab: 'nutrition' };
  }

  // Pregnancy tracker
  if (/pregnan|trimester|due date|baby|حمل|الحمل|ولادة|جنين|grossesse|embarazo|schwanger|gebelik|गर्भ|孕|妊娠/i.test(t)) {
    return { type: 'navigate', tab: 'pregnancy' };
  }

  // Cycle tracker
  if (/cycle|period|ovulation|fertile|دورة|الدورة|حيض|تبويض|خصوبة|règles|ciclo|zyklus|adet|चक्र|经期|生理/i.test(t)) {
    return { type: 'navigate', tab: 'cycle' };
  }

  // History
  if (/history|log|record|saved|سجل|متابعتي|تاريخ|محفوظ|historique|historial|verlauf|geçmiş|इतिहास|档案|履歴/i.test(t)) {
    return { type: 'navigate', tab: 'history' };
  }

  // Lock app
  if (/lock|privacy|pin|biometric|قفل|بصمة|خصوصية|verrou|bloqueo|sperren|kilit/i.test(t)) {
    return { type: 'lock_app' };
  }

  // Scanner navigation alone
  if (/^(open |go to |show )?(scanner|lab|med|report|تحليل|تحاليل|دواء|أدوية|تقرير)$/i.test(t)) {
    return { type: 'navigate', tab: 'scanner' };
  }

  // Otherwise treat as spoken health question for AI Scanner
  return { type: 'ask_ai', question: rawTranscript.trim() };
}
