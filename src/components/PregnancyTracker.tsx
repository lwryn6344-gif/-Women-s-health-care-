import React, { useMemo, useState } from 'react';
import { HeartHandshake, Volume2, VolumeX, BookmarkCheck } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { getLanguageMeta } from '../i18n/translations';
import type { LanguageCode } from '../services/storage';
import { speakText, stopSpeaking } from '../services/voice';
import { ResilientImage } from './ResilientImage';

interface PregnancyTrackerProps {
  t: TranslationBundle;
  language: LanguageCode;
  lmpDate: string;
  onUpdateLmp: (lmpDate: string) => void;
  onSaveToHistory: (payload: {
    title: string;
    summary: string;
    details: string;
  }) => Promise<void>;
}

export const PregnancyTracker: React.FC<PregnancyTrackerProps> = ({
  t,
  language,
  lmpDate,
  onUpdateLmp,
  onSaveToHistory,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const meta = getLanguageMeta(language);

  const calc = useMemo(() => {
    const [y, m, d] = lmpDate.split('-').map(Number);
    const lmp = new Date(y || 2026, (m || 1) - 1, d || 1);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const diffDays = Math.max(0, Math.floor((today.getTime() - lmp.getTime()) / 86400000));
    const week = Math.min(42, Math.floor(diffDays / 7));
    const day = diffDays % 7;

    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280);

    let trimester = t.trimester1;
    let tip = t.tipEarly;
    if (week >= 14 && week < 28) {
      trimester = t.trimester2;
      tip = t.tipSecond;
    } else if (week >= 28) {
      trimester = t.trimester3;
      tip = t.tipThird;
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

    return { week, day, trimester, tip, progressPct, dueDateFormatted };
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

  return (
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
            <p className="text-xs font-medium text-white/85">{calc.trimester}</p>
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
  );
};
