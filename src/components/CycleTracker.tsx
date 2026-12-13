import React, { useMemo, useState } from 'react';
import { Calendar, Volume2, VolumeX, BookmarkCheck, Wind, Sparkles } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { getLanguageMeta } from '../i18n/translations';
import type { LanguageCode, SymptomTiming } from '../services/storage';
import { speakText, stopSpeaking } from '../services/voice';

interface CycleTrackerProps {
  t: TranslationBundle;
  language: LanguageCode;
  lastPeriodDate: string;
  cycleLength: number;
  periodDuration: number;
  symptomTiming: SymptomTiming;
  selectedSymptoms: string[];
  symptomNotes: string;
  onUpdate: (patch: {
    lastPeriodDate?: string;
    cycleLength?: number;
    periodDuration?: number;
    symptomTiming?: SymptomTiming;
    selectedSymptoms?: string[];
    symptomNotes?: string;
  }) => void;
  onSaveToHistory: (payload: {
    title: string;
    summary: string;
    details: string;
  }) => Promise<void>;
  onOpenStressRelief: () => void;
}

function addDays(dateStr: string, days: number): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y || 2026, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + days);
  return dt;
}

function formatDate(dt: Date, bcp47: string): string {
  try {
    return new Intl.DateTimeFormat(bcp47, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(dt);
  } catch {
    return dt.toLocaleDateString();
  }
}

export const CycleTracker: React.FC<CycleTrackerProps> = ({
  t,
  language,
  lastPeriodDate,
  cycleLength,
  periodDuration,
  symptomTiming,
  selectedSymptoms,
  symptomNotes,
  onUpdate,
  onSaveToHistory,
  onOpenStressRelief,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [symptomsSaved, setSymptomsSaved] = useState(false);

  const meta = getLanguageMeta(language);

  const stats = useMemo(() => {
    const start = addDays(lastPeriodDate, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const nextPeriod = addDays(lastPeriodDate, cycleLength);
    // Advance cycles forward if lastPeriodDate was more than 1 cycle ago
    while (nextPeriod.getTime() < today.getTime()) {
      nextPeriod.setDate(nextPeriod.getDate() + cycleLength);
    }

    const currentCycleStart = new Date(nextPeriod);
    currentCycleStart.setDate(currentCycleStart.getDate() - cycleLength);

    const ovulation = new Date(nextPeriod);
    ovulation.setDate(ovulation.getDate() - 14);

    const fertileStart = new Date(ovulation);
    fertileStart.setDate(fertileStart.getDate() - 5);

    const fertileEnd = new Date(ovulation);
    fertileEnd.setDate(fertileEnd.getDate() + 1);

    const msPerDay = 86400000;
    const daysRemaining = Math.max(
      0,
      Math.ceil((nextPeriod.getTime() - today.getTime()) / msPerDay)
    );
    const cycleDay = Math.max(
      1,
      Math.min(
        cycleLength,
        Math.floor((today.getTime() - currentCycleStart.getTime()) / msPerDay) + 1
      )
    );

    const ovulationDayIndex = Math.max(1, cycleLength - 14);
    let phase = t.phaseLuteal;
    if (cycleDay <= periodDuration) {
      phase = t.phaseMenstrual;
    } else if (cycleDay < ovulationDayIndex - 4) {
      phase = t.phaseFollicular;
    } else if (cycleDay <= ovulationDayIndex + 1) {
      phase = t.phaseOvulation;
    }

    return {
      start,
      nextPeriod,
      ovulation,
      fertileStart,
      fertileEnd,
      daysRemaining,
      cycleDay,
      ovulationDayIndex,
      phase,
    };
  }, [lastPeriodDate, cycleLength, periodDuration, t]);

  const nextPeriodStr = formatDate(stats.nextPeriod, meta.bcp47);
  const ovulationStr = formatDate(stats.ovulation, meta.bcp47);
  const fertileStr = `${formatDate(stats.fertileStart, meta.bcp47)} — ${formatDate(
    stats.fertileEnd,
    meta.bcp47
  )}`;

  const handleListen = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const speech = t.cycleSummarySpeech
      .replace('{nextPeriod}', nextPeriodStr)
      .replace('{days}', String(stats.daysRemaining))
      .replace('{ovulation}', ovulationStr);
    setIsSpeaking(true);
    const started = speakText(speech, language, () => setIsSpeaking(false));
    if (!started) setIsSpeaking(false);
  };

  const handleSave = async () => {
    await onSaveToHistory({
      title: `${t.cycleTitle} · ${nextPeriodStr}`,
      summary: `${t.nextPeriodLabel}: ${nextPeriodStr} · ${t.ovulationDateLabel}: ${ovulationStr}`,
      details: `${t.lastPeriodLabel}: ${lastPeriodDate} · ${t.cycleLengthLabel}: ${cycleLength} ${t.daysUnit} · ${t.fertileWindowLabel}: ${fertileStr}`,
    });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2600);
  };

  const symptomOptions: Array<{ id: string; label: string }> = [
    { id: 'cramps', label: t.symptomCramps },
    { id: 'fatigue', label: t.symptomFatigue },
    { id: 'mood', label: t.symptomMood },
    { id: 'bloating', label: t.symptomBloating },
    { id: 'headache', label: t.symptomHeadache },
    { id: 'breast', label: t.symptomBreast },
    { id: 'backache', label: t.symptomBackache },
    { id: 'stress', label: t.symptomStress },
  ];

  const toggleSymptom = (id: string) => {
    const exists = selectedSymptoms.includes(id);
    const next = exists
      ? selectedSymptoms.filter((item) => item !== id)
      : [...selectedSymptoms, id];
    onUpdate({ selectedSymptoms: next });
  };

  const handleSaveSymptoms = async () => {
    const timingLabel =
      symptomTiming === 'pms'
        ? t.timingPms
        : symptomTiming === 'during'
        ? t.timingDuring
        : t.timingPost;
    const activeLabels = symptomOptions
      .filter((opt) => selectedSymptoms.includes(opt.id))
      .map((opt) => opt.label);

    if (activeLabels.length === 0 && !symptomNotes.trim()) {
      return;
    }

    await onSaveToHistory({
      title: `${t.symptomsSectionTitle} · ${timingLabel}`,
      summary: activeLabels.length > 0 ? activeLabels.join(' · ') : symptomNotes.trim(),
      details: [
        `${t.lastPeriodLabel}: ${lastPeriodDate}`,
        symptomNotes.trim() ? `${t.symptomNotesLabel}: ${symptomNotes.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' · '),
    });
    setSymptomsSaved(true);
    setTimeout(() => setSymptomsSaved(false), 2600);
  };

  const progressPct = Math.round((stats.cycleDay / cycleLength) * 100);

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Inputs Card */}
      <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 text-balance">
              {t.cycleTitle}
            </h2>
            <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
              {t.cycleSubtitle}
            </p>
          </div>
          <div className="h-11 w-11 rounded-2xl bg-[#F3ECEE] text-[#9D4E63] flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="block text-sm font-medium text-stone-800 mb-1.5">
              {t.lastPeriodLabel}
            </span>
            <input
              type="date"
              value={lastPeriodDate}
              onChange={(e) => onUpdate({ lastPeriodDate: e.target.value })}
              className="w-full min-h-[44px] rounded-xl border border-stone-300 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-stone-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#9D4E63]/30 focus:border-[#9D4E63]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-sm font-medium text-stone-800 mb-1.5">
                {t.cycleLengthLabel} ({cycleLength} {t.daysUnit})
              </span>
              <input
                type="range"
                min={21}
                max={45}
                value={cycleLength}
                onChange={(e) => onUpdate({ cycleLength: Number(e.target.value) })}
                className="w-full accent-[#9D4E63] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-stone-500 tabular-nums mt-1">
                <span>21</span>
                <span>28</span>
                <span>45</span>
              </div>
            </label>

            <label className="block">
              <span className="block text-sm font-medium text-stone-800 mb-1.5">
                {t.periodDurationLabel} ({periodDuration} {t.daysUnit})
              </span>
              <input
                type="range"
                min={2}
                max={10}
                value={periodDuration}
                onChange={(e) => onUpdate({ periodDuration: Number(e.target.value) })}
                className="w-full accent-[#9D4E63] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-stone-500 tabular-nums mt-1">
                <span>2</span>
                <span>5</span>
                <span>10</span>
              </div>
            </label>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#9D4E63] text-white text-sm font-medium hover:bg-[#873F52] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookmarkCheck className="w-4 h-4" />
            <span>{t.saveCycleLog}</span>
          </button>

          <button
            type="button"
            onClick={handleListen}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm font-medium hover:bg-stone-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isSpeaking ? <VolumeX className="w-4 h-4 text-[#9D4E63]" /> : <Volume2 className="w-4 h-4 text-[#3D7068]" />}
            <span>{isSpeaking ? t.stopListeningButton : t.listenButton}</span>
          </button>
        </div>

        {justSaved && (
          <p className="text-sm text-[#3D7068] font-medium" role="status">
            {t.savedToast}
          </p>
        )}
      </div>

      {/* Right: Forecast & Visual Timeline */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-stone-100 pb-5">
          <div>
            <p className="text-xs font-medium text-stone-500">{t.currentPhaseLabel}</p>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-stone-900">
              {stats.phase}
            </p>
          </div>
          <div className="text-start sm:text-end">
            <p className="text-xs text-stone-500">{t.daysRemainingLabel}</p>
            <p className="mt-0.5 font-mono text-3xl font-semibold text-[#9D4E63] tabular-nums">
              {stats.daysRemaining} <span className="text-base font-sans font-normal text-stone-600">{t.daysUnit}</span>
            </p>
          </div>
        </div>

        {/* Visual Cycle Progress Bar */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-stone-600 tabular-nums">
            <span>
              {t.dayWord} {stats.cycleDay} / {cycleLength}
            </span>
            <span>{progressPct}%</span>
          </div>
          <div className="relative h-3 w-full rounded-full bg-stone-100 overflow-hidden flex">
            <div
              className="h-full bg-[#9D4E63]/80"
              style={{ width: `${(periodDuration / cycleLength) * 100}%` }}
              title={t.phaseMenstrual}
            />
            <div
              className="h-full bg-stone-200/70"
              style={{
                width: `${Math.max(0, ((stats.ovulationDayIndex - 5 - periodDuration) / cycleLength) * 100)}%`,
              }}
            />
            <div
              className="h-full bg-[#3D7068]/80"
              style={{ width: `${(6 / cycleLength) * 100}%` }}
              title={t.fertileWindowLabel}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500 pt-1">
            <span>{t.phaseMenstrual} (1–{periodDuration})</span>
            <span aria-hidden="true">·</span>
            <span>{t.fertileWindowLabel} ({Math.max(1, stats.ovulationDayIndex - 5)}–{stats.ovulationDayIndex + 1})</span>
          </div>
        </div>

        {/* 3 Clean Key Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/70 p-4">
            <p className="text-xs text-stone-500">{t.nextPeriodLabel}</p>
            <p className="mt-1.5 text-base font-semibold text-stone-900 tabular-nums">
              {nextPeriodStr}
            </p>
          </div>

          <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/70 p-4">
            <p className="text-xs text-stone-500">{t.ovulationDateLabel}</p>
            <p className="mt-1.5 text-base font-semibold text-[#3D7068] tabular-nums">
              {ovulationStr}
            </p>
          </div>

          <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/70 p-4">
            <p className="text-xs text-stone-500">{t.fertileWindowLabel}</p>
            <p className="mt-1.5 text-sm font-semibold text-stone-900 tabular-nums leading-snug">
              {fertileStr}
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Pre-Menstrual & Post-Menstrual Symptoms Journal */}
    <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-4">
        <div>
          <h3 className="font-display text-2xl font-semibold text-stone-900">
            {t.symptomsSectionTitle}
          </h3>
          <p className="mt-1 text-sm text-stone-600 leading-relaxed">
            {t.symptomsSectionSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenStressRelief}
          className="min-h-[42px] px-4 py-2 rounded-xl bg-[#EBF3F0] text-[#234741] text-xs sm:text-sm font-semibold hover:bg-[#DCEBE4] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Wind className="w-4 h-4 text-[#3D7068]" />
          <span>{t.stressReliefShortcut}</span>
        </button>
      </div>

      {/* Phase Toggle: Before (PMS) / During / After Period */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-stone-100 rounded-xl w-fit">
        {(
          [
            { id: 'pms', label: t.timingPms },
            { id: 'during', label: t.timingDuring },
            { id: 'post', label: t.timingPost },
          ] as Array<{ id: SymptomTiming; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onUpdate({ symptomTiming: tab.id })}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              symptomTiming === tab.id
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Symptom Quick-Select Buttons */}
      <div className="flex flex-wrap gap-2">
        {symptomOptions.map((opt) => {
          const active = selectedSymptoms.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => toggleSymptom(opt.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#F3ECEE] border-[#9D4E63] text-[#9D4E63]'
                  : 'bg-[#FAF9F7] border-stone-200 text-stone-700 hover:border-stone-300'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Free-text Symptom Notes */}
      <div className="space-y-1.5">
        <label htmlFor="cycle-symptom-notes" className="block text-sm font-medium text-stone-800">
          {t.symptomNotesLabel}
        </label>
        <textarea
          id="cycle-symptom-notes"
          rows={3}
          value={symptomNotes}
          onChange={(e) => onUpdate({ symptomNotes: e.target.value })}
          placeholder={t.symptomNotesPlaceholder}
          className="w-full rounded-xl border border-stone-300 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#9D4E63]/30 focus:border-[#9D4E63]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleSaveSymptoms}
          disabled={selectedSymptoms.length === 0 && !symptomNotes.trim()}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#9D4E63] text-white text-sm font-medium hover:bg-[#873F52] disabled:opacity-45 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>{t.saveSymptomsLog}</span>
        </button>

        {symptomsSaved && (
          <span className="text-sm text-[#3D7068] font-medium" role="status">
            {t.savedToast}
          </span>
        )}
      </div>
    </section>
  </div>
  );
};
