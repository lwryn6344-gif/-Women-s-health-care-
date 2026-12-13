import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  HeartHandshake,
  Volume2,
  VolumeX,
  BookmarkCheck,
  Stethoscope,
  Mic,
  Square,
  Trash2,
  Loader2,
  Info,
  HeartPulse,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { getLanguageMeta } from '../i18n/translations';
import type { LanguageCode, MedicalKeyPoint } from '../services/storage';
import { speakText, stopSpeaking } from '../services/voice';
import { ResilientImage } from './ResilientImage';

interface PregnancyQaResult {
  title: string;
  detectedLanguage: string;
  possibleCauses: string;
  homeRemedies: string;
  homeRemediesTips: string[];
  whenToSeeDoctor: string;
  warningSigns: string[];
  keyPoints: MedicalKeyPoint[];
  disclaimer: string;
}

interface PregnancyTrackerProps {
  t: TranslationBundle;
  language: LanguageCode;
  isOnline: boolean;
  lmpDate: string;
  onUpdateLmp: (lmpDate: string) => void;
  onSaveToHistory: (payload: {
    title: string;
    summary: string;
    details: string;
  }) => Promise<void>;
  onSaveDirectMedical?: (payload: {
    title: string;
    summary: string;
    details: string;
    symptoms: string[];
    duration: string;
    severity: string;
    possibleCauses: string;
    homeRemedies: string;
    homeRemediesTips: string[];
    whenToSeeDoctor: string;
    warningSigns: string[];
    keyPoints: MedicalKeyPoint[];
    disclaimer: string;
    language: string;
  }) => Promise<void>;
}

export const PregnancyTracker: React.FC<PregnancyTrackerProps> = ({
  t,
  language,
  isOnline,
  lmpDate,
  onUpdateLmp,
  onSaveToHistory,
  onSaveDirectMedical,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const [pregQuestion, setPregQuestion] = useState('');
  const [pregAudioBase64, setPregAudioBase64] = useState<string | null>(null);
  const [pregAudioMime, setPregAudioMime] = useState('audio/webm');
  const [isRecording, setIsRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const [qaLoading, setQaLoading] = useState(false);
  const [qaError, setQaError] = useState<string | null>(null);
  const [qaResult, setQaResult] = useState<PregnancyQaResult | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recTimerRef = useRef<number | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    return () => {
      if (recTimerRef.current) window.clearInterval(recTimerRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const meta = getLanguageMeta(language);

  const calc = useMemo(() => {
    const [y, m, d] = lmpDate.split('-').map(Number);
    const lmp = new Date(y || 2026, (m || 1) - 1, d || 1);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const diffDays = Math.max(0, Math.floor((today.getTime() - lmp.getTime()) / 86400000));
    const pregDay = Math.min(280, diffDays);
    const week = Math.min(42, Math.floor(diffDays / 7));
    const day = diffDays % 7;

    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280);

    let trimester = t.trimester1;
    let tip = t.tipEarly;
    let trimesterSymptoms = t.pregTrimester1Symptoms;
    let trimesterNutrition = t.pregNutritionBody1;
    if (week >= 14 && week < 28) {
      trimester = t.trimester2;
      tip = t.tipSecond;
      trimesterSymptoms = t.pregTrimester2Symptoms;
      trimesterNutrition = t.pregNutritionBody2;
    } else if (week >= 28) {
      trimester = t.trimester3;
      tip = t.tipThird;
      trimesterSymptoms = t.pregTrimester3Symptoms;
      trimesterNutrition = t.pregNutritionBody3;
    }

    const progressPct = Math.min(100, Math.max(0, Math.round((diffDays / 280) * 100)));

    let dueDateFormatted = '';
    try {
      dueDateFormatted = new Intl.DateTimeFormat(meta.bcp47, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(dueDate);
    } catch {
      dueDateFormatted = dueDate.toLocaleDateString();
    }

    return {
      pregDay,
      week,
      day,
      trimester,
      tip,
      trimesterSymptoms,
      trimesterNutrition,
      progressPct,
      dueDateFormatted,
    };
  }, [lmpDate, meta.bcp47, t]);

  const handleListen = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const speech =
      t.pregnancySummarySpeech
        .replace('{week}', String(calc.week))
        .replace('{day}', String(calc.day))
        .replace('{trimester}', calc.trimester)
        .replace('{dueDate}', calc.dueDateFormatted) +
      ' ' +
      calc.tip;
    setIsSpeaking(true);
    const ok = speakText(speech, language, () => setIsSpeaking(false));
    if (!ok) setIsSpeaking(false);
  };

  const handleSave = async () => {
    await onSaveToHistory({
      title: `${t.pregnancyTitle} · ${t.weekWord} ${calc.week}, ${t.dayWord} ${calc.day}`,
      summary: `${calc.trimester} · ${t.dueDateLabel}: ${calc.dueDateFormatted}`,
      details: `${t.lmpLabel}: ${lmpDate} · ${calc.tip}`,
    });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2600);
  };

  const startPregVoiceRecord = async () => {
    setQaError(null);
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setQaError(t.micPermissionError);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferred = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const chosen = preferred.find((type) => MediaRecorder.isTypeSupported(type));
      const recorder = chosen
        ? new MediaRecorder(stream, { mimeType: chosen })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        if (recTimerRef.current) {
          window.clearInterval(recTimerRef.current);
          recTimerRef.current = null;
        }
        setIsRecording(false);
        const actualMime = recorder.mimeType || chosen || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: actualMime });
        if (blob.size > 0) {
          const reader = new FileReader();
          reader.onloadend = () => {
            setPregAudioBase64(String(reader.result || ''));
            setPregAudioMime(actualMime);
          };
          reader.readAsDataURL(blob);
        }
      };

      recorder.start();
      setIsRecording(true);
      setRecSeconds(0);
      recTimerRef.current = window.setInterval(() => {
        setRecSeconds((s) => {
          if (s >= 59) {
            recorder.stop();
            return 60;
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      setQaError(t.micPermissionError);
      setIsRecording(false);
    }
  };

  const stopPregVoiceRecord = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  const handleAskPregMedical = async () => {
    setQaError(null);
    const trimmed = pregQuestion.trim();
    if (!trimmed && !pregAudioBase64) {
      setQaError(t.stepValidationError);
      return;
    }
    if (!isOnline) {
      setQaError(t.offlineAiNotice);
      return;
    }

    setQaLoading(true);
    try {
      const response = await fetch('/api/analyze-medical', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          audioBase64: pregAudioBase64 || undefined,
          audioMimeType: pregAudioBase64 ? pregAudioMime : undefined,
          uiLanguage: language,
          contextMode: 'pregnancy_symptom',
          topicFocus: 'pregnancy',
          pregnancyInfo: `${t.weekWord} ${calc.week}, ${t.dayWord} ${calc.day} (${calc.trimester}, ${t.pregDayCounterLabel.replace('{day}', String(calc.pregDay))})`,
        }),
      });

      let data: any = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok) {
        setQaError(
          (data && typeof data.error === 'string' && data.error) ||
            'Could not retrieve medical answer. Please try again.'
        );
        return;
      }

      const parsed = data as PregnancyQaResult;
      setQaResult(parsed);

      if (onSaveDirectMedical) {
        await onSaveDirectMedical({
          title: parsed.title,
          summary: trimmed || parsed.possibleCauses,
          details: `${calc.trimester} · ${t.weekWord} ${calc.week}, ${t.dayWord} ${calc.day}`,
          symptoms: trimmed ? [trimmed] : [],
          duration: `${t.weekWord} ${calc.week}`,
          severity: calc.trimester,
          possibleCauses: parsed.possibleCauses,
          homeRemedies: parsed.homeRemedies,
          homeRemediesTips: parsed.homeRemediesTips || [],
          whenToSeeDoctor: parsed.whenToSeeDoctor,
          warningSigns: parsed.warningSigns || [],
          keyPoints: parsed.keyPoints || [],
          disclaimer: parsed.disclaimer || t.scannerDisclaimerDefault,
          language: parsed.detectedLanguage || language,
        });
      }
    } catch {
      setQaError(
        isOnline
          ? 'Connection interrupted while preparing medical answer. Please try again.'
          : t.offlineAiNotice
      );
    } finally {
      setQaLoading(false);
    }
  };

  return (
    <div className="space-y-6">
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Photo & Visual Warmth */}
      <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/90 overflow-hidden flex flex-col">
        <div className="relative h-64 sm:h-72 lg:h-full lg:min-h-[360px] w-full">
          <ResilientImage
            src="/src/assets/images/motherhood_pregnancy_1796979091677.jpg"
            alt={t.pregnancyTitle}
            variant="pregnancy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col justify-end p-6 text-white">
            <p className="text-xs font-medium text-white/85 tabular-nums">
              {calc.trimester} · {t.pregDayCounterLabel.replace('{day}', String(calc.pregDay))}
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-balance">
              {t.weekWord} {calc.week}, {t.dayWord} {calc.day}
            </h2>
            <p className="mt-1 text-sm text-white/90 tabular-nums">
              {t.dueDateLabel}: {calc.dueDateFormatted}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Controls, Progress, Weekly Care Tips */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 flex flex-col justify-between space-y-6">
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900">
                {t.pregnancyTitle}
              </h3>
              <p className="mt-1 text-sm text-stone-600">{t.pregnancySubtitle}</p>
            </div>
            <div className="h-11 w-11 rounded-2xl bg-[#EBF3F0] text-[#3D7068] flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <label className="block">
              <span className="block text-sm font-medium text-stone-800 mb-1.5">
                {t.lmpLabel}
              </span>
              <input
                type="date"
                value={lmpDate}
                onChange={(e) => onUpdateLmp(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-stone-300 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-stone-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#3D7068]/30 focus:border-[#3D7068]"
              />
            </label>

            <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/70 px-4 py-3">
              <div className="flex items-center justify-between text-xs text-stone-600">
                <span>{t.progressLabel}</span>
                <span className="font-mono font-medium text-stone-900 tabular-nums">
                  {calc.progressPct}%
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full rounded-full bg-stone-200 overflow-hidden">
                <div
                  className="h-full bg-[#3D7068] transition-all duration-300"
                  style={{ width: `${calc.progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Weekly Care Tip */}
          <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/80 p-5 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-stone-900">
                {t.weeklyCareTipLabel}
              </p>
              <span className="text-xs text-stone-500 tabular-nums">
                {calc.trimester} · {t.weekWord} {calc.week}
              </span>
            </div>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              {calc.tip}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={handleSave}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#3D7068] text-white text-sm font-medium hover:bg-[#315B54] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookmarkCheck className="w-4 h-4" />
            <span>{t.savePregnancyLog}</span>
          </button>

          <button
            type="button"
            onClick={handleListen}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm font-medium hover:bg-stone-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isSpeaking ? (
              <VolumeX className="w-4 h-4 text-[#9D4E63]" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#3D7068]" />
            )}
            <span>{isSpeaking ? t.stopListeningButton : t.listenButton}</span>
          </button>

          {justSaved && (
            <span className="text-sm text-[#3D7068] font-medium" role="status">
              {t.savedToast}
            </span>
          )}
        </div>
      </div>
    </section>

    {/* Trimester Symptoms & When to See a Doctor */}
    <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/80 p-5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[#3D7068]">
            <Stethoscope className="w-4 h-4 shrink-0" />
            <h4 className="text-sm font-semibold text-stone-900">
              {t.pregSymptomsTitle}
            </h4>
          </div>
          <span className="text-xs text-stone-500">{calc.trimester}</span>
        </div>
        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
          {calc.trimesterSymptoms}
        </p>
      </div>

      <div className="rounded-2xl bg-[#F7F1F3] border border-[#9D4E63]/20 p-5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-[#9D4E63]">
            {t.pregDoctorTitle}
          </h4>
          <button
            type="button"
            onClick={() =>
              speakText(`${calc.trimesterSymptoms}. ${t.pregDoctorBody}`, language)
            }
            className="min-h-[44px] px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-stone-700 text-xs font-medium hover:bg-stone-50 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Volume2 className="w-3.5 h-3.5 text-[#3D7068]" />
            <span>{t.listenButton}</span>
          </button>
        </div>
        <p className="text-xs sm:text-sm text-stone-800 leading-relaxed">
          {t.pregDoctorBody}
        </p>
      </div>
    </section>

    {/* Pregnancy Nutrition, Health & Morning Sickness (Waham) Guidance */}
    <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-[#F4F8F6] border border-[#3D7068]/20 p-5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-[#234741]">
            {t.pregNutritionTitle}
          </h4>
          <button
            type="button"
            onClick={() =>
              speakText(`${calc.trimesterNutrition}. ${t.pregWahamTitle}: ${t.pregWahamBody}`, language)
            }
            className="min-h-[44px] px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-stone-700 text-xs font-medium hover:bg-stone-50 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Volume2 className="w-3.5 h-3.5 text-[#3D7068]" />
            <span>{t.listenButton}</span>
          </button>
        </div>
        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
          {calc.trimesterNutrition}
        </p>
      </div>

      <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/80 p-5 space-y-2">
        <h4 className="text-sm font-semibold text-stone-900">
          {t.pregWahamTitle}
        </h4>
        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
          {t.pregWahamBody}
        </p>
      </div>
    </section>

    {/* Dedicated Pregnancy Direct Medical Question Box */}
    <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 space-y-4">
      <div className="border-b border-stone-100 pb-4">
        <h3 className="font-display text-2xl font-semibold text-stone-900">
          {t.pregDirectQuestionTitle}
        </h3>
        <p className="mt-1 text-sm text-stone-600">{t.pregDirectQuestionHint}</p>
      </div>

      <textarea
        rows={3}
        value={pregQuestion}
        onChange={(e) => setPregQuestion(e.target.value)}
        placeholder={t.pregDirectQuestionPlaceholder}
        className="w-full rounded-xl border border-stone-300 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#3D7068]/30 focus:border-[#3D7068]"
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleAskPregMedical}
          disabled={qaLoading}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#3D7068] text-white text-sm font-semibold hover:bg-[#315B54] disabled:opacity-60 transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          {qaLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{t.askMedicalDirectLoading}</span>
            </>
          ) : (
            <>
              <Stethoscope className="w-4 h-4" />
              <span>{t.askMedicalDirectButton}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={isRecording ? stopPregVoiceRecord : startPregVoiceRecord}
          className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
            isRecording
              ? 'bg-rose-600 text-white hover:bg-rose-700'
              : 'bg-[#F3ECEE] text-[#9D4E63] hover:bg-[#EBDDE1]'
          }`}
        >
          {isRecording ? (
            <>
              <Square className="w-4 h-4 fill-current" />
              <span className="tabular-nums">
                {t.recordVoiceStop.replace('{sec}', String(recSeconds))}
              </span>
            </>
          ) : (
            <>
              <Mic className="w-4 h-4" />
              <span>{t.recordVoiceStart}</span>
            </>
          )}
        </button>

        {pregAudioBase64 && (
          <button
            type="button"
            onClick={() => {
              setPregAudioBase64(null);
              setRecSeconds(0);
            }}
            className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium text-rose-700 hover:bg-rose-50 inline-flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.removeVoice}</span>
          </button>
        )}
      </div>

      {pregAudioBase64 && (
        <audio controls src={pregAudioBase64} className="w-full h-9" />
      )}

      {qaError && (
        <p
          className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5"
          role="alert"
        >
          {qaError}
        </p>
      )}

      {qaResult && (
        <div className="pt-4 border-t border-stone-100 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#3D7068]">{t.savedToast}</p>
              <h4 className="mt-0.5 font-display text-xl sm:text-2xl font-semibold text-stone-900">
                {qaResult.title}
              </h4>
            </div>
            <button
              type="button"
              onClick={() =>
                speakText(
                  `${qaResult.title}. ${qaResult.possibleCauses}. ${qaResult.homeRemedies}. ${qaResult.whenToSeeDoctor}`,
                  (qaResult.detectedLanguage?.slice(0, 2) as LanguageCode) || language
                )
              }
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-stone-800 text-xs sm:text-sm font-medium hover:bg-stone-50 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-[#3D7068]" />
              <span>{t.listenButton}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/80 p-4 space-y-2">
              <div className="flex items-center gap-2 text-[#9D4E63]">
                <Info className="w-4 h-4 shrink-0" />
                <p className="text-sm font-semibold text-stone-900">{t.cardCausesTitle}</p>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {qaResult.possibleCauses}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F4F8F6] border border-[#3D7068]/20 p-4 space-y-2">
              <div className="flex items-center gap-2 text-[#3D7068]">
                <HeartPulse className="w-4 h-4 shrink-0" />
                <p className="text-sm font-semibold text-stone-900">{t.cardRemediesTitle}</p>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {qaResult.homeRemedies}
              </p>
              {qaResult.homeRemediesTips?.length > 0 && (
                <ul className="space-y-1 text-xs text-stone-700 list-disc ps-4">
                  {qaResult.homeRemediesTips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-2xl bg-[#F7F1F3] border border-[#9D4E63]/20 p-4 space-y-2">
              <div className="flex items-center gap-2 text-[#9D4E63]">
                <Stethoscope className="w-4 h-4 shrink-0" />
                <p className="text-sm font-semibold text-stone-900">{t.cardDoctorTitle}</p>
              </div>
              <p className="text-xs sm:text-sm text-stone-800 leading-relaxed">
                {qaResult.whenToSeeDoctor}
              </p>
              {qaResult.warningSigns?.length > 0 && (
                <ul className="space-y-1 text-xs text-stone-800 list-disc ps-4">
                  {qaResult.warningSigns.map((sign, i) => (
                    <li key={i}>{sign}</li>
                  ))}
                </ul>
              )}
              <p className="pt-2 border-t border-[#9D4E63]/15 text-[11px] text-stone-600 leading-relaxed">
                {qaResult.disclaimer || t.scannerDisclaimerDefault}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
    </div>
  );
};
