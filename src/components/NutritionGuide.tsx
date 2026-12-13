import React, { useMemo, useState } from 'react';
import {
  Apple,
  BookmarkCheck,
  CheckCircle2,
  HeartPulse,
  Info,
  Loader2,
  ShieldAlert,
  Stethoscope,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { LanguageCode, MedicalKeyPoint } from '../services/storage';
import { speakText, stopSpeaking } from '../services/voice';

interface NutritionQaResult {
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

interface NutritionGuideProps {
  t: TranslationBundle;
  language: LanguageCode;
  isOnline: boolean;
  lmpDate: string;
  onSaveToHistory: (payload: {
    title: string;
    summary: string;
    details: string;
    category: 'cycle' | 'pregnancy';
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

export const NutritionGuide: React.FC<NutritionGuideProps> = ({
  t,
  language,
  isOnline,
  lmpDate,
  onSaveToHistory,
  onSaveDirectMedical,
}) => {
  const defaultTrimester = useMemo(() => {
    const [y, m, d] = lmpDate.split('-').map(Number);
    const lmp = new Date(y || 2026, (m || 1) - 1, d || 1);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffDays = Math.max(0, Math.floor((today.getTime() - lmp.getTime()) / 86400000));
    const week = Math.floor(diffDays / 7);
    if (week >= 28) return 3 as const;
    if (week >= 14) return 2 as const;
    return 1 as const;
  }, [lmpDate]);

  const [mode, setMode] = useState<'cycle' | 'pregnancy'>('cycle');
  const [cycleStage, setCycleStage] = useState<'during' | 'pms' | 'post'>('during');
  const [trimester, setTrimester] = useState<1 | 2 | 3>(defaultTrimester);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const [question, setQuestion] = useState('');
  const [qaLoading, setQaLoading] = useState(false);
  const [qaError, setQaError] = useState<string | null>(null);
  const [qaResult, setQaResult] = useState<NutritionQaResult | null>(null);

  const activeContent = useMemo(() => {
    if (mode === 'cycle') {
      if (cycleStage === 'during') {
        return {
          subtitle: t.timingDuring,
          eatBody: t.nutritionCycleEatMenstrual,
          avoidBody: t.nutritionCycleLimitMenstrual,
          extraTitle: t.cycleNutritionTitle,
          extraBody: t.cyclePhaseTipMenstrual,
        };
      }
      if (cycleStage === 'pms') {
        return {
          subtitle: t.timingPms,
          eatBody: t.nutritionCycleEatPms,
          avoidBody: t.nutritionCycleLimitPms,
          extraTitle: t.cycleNutritionTitle,
          extraBody: t.cyclePhaseTipLuteal,
        };
      }
      return {
        subtitle: t.timingPost,
        eatBody: t.nutritionCycleEatPost,
        avoidBody: t.nutritionCycleLimitPost,
        extraTitle: t.cycleNutritionTitle,
        extraBody: t.cyclePhaseTipFollicular,
      };
    }

    const trimesterTitle =
      trimester === 1 ? t.trimester1 : trimester === 2 ? t.trimester2 : t.trimester3;
    const eatBody =
      trimester === 1
        ? t.pregNutritionBody1
        : trimester === 2
        ? t.pregNutritionBody2
        : t.pregNutritionBody3;

    return {
      subtitle: trimesterTitle,
      eatBody,
      avoidBody: t.nutritionPregAvoidBody,
      extraTitle: t.pregWahamTitle,
      extraBody: t.pregWahamBody,
    };
  }, [mode, cycleStage, trimester, t]);

  const handleListen = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const speech = `${activeContent.subtitle}. ${t.nutritionEatTitle}: ${activeContent.eatBody}. ${t.nutritionAvoidTitle}: ${activeContent.avoidBody}. ${activeContent.extraTitle}: ${activeContent.extraBody}`;
    setIsSpeaking(true);
    const ok = speakText(speech, language, () => setIsSpeaking(false));
    if (!ok) setIsSpeaking(false);
  };

  const handleSavePlan = async () => {
    await onSaveToHistory({
      category: mode,
      title: `${t.nutritionTitle} · ${activeContent.subtitle}`,
      summary: activeContent.eatBody,
      details: `${t.nutritionAvoidTitle}: ${activeContent.avoidBody}`,
    });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2600);
  };

  const handleAskNutrition = async () => {
    setQaError(null);
    const trimmed = question.trim();
    if (!trimmed) {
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
          uiLanguage: language,
          contextMode: 'nutrition_qa',
          topicFocus: mode === 'cycle' ? 'cycle_nutrition' : 'pregnancy_nutrition',
          cyclePhaseTiming: mode === 'cycle' ? activeContent.subtitle : undefined,
          pregnancyInfo: mode === 'pregnancy' ? activeContent.subtitle : undefined,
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
            'Could not retrieve nutrition guidance. Please try again.'
        );
        return;
      }

      const parsed = data as NutritionQaResult;
      setQaResult(parsed);

      if (onSaveDirectMedical) {
        await onSaveDirectMedical({
          title: parsed.title,
          summary: trimmed,
          details: `${t.nutritionTitle} · ${activeContent.subtitle}`,
          symptoms: [trimmed],
          duration: activeContent.subtitle,
          severity: mode === 'cycle' ? t.nutritionModeCycle : t.nutritionModePregnancy,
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
          ? 'Connection interrupted while preparing nutrition answer. Please try again.'
          : t.offlineAiNotice
      );
    } finally {
      setQaLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Nutrition Hub */}
      <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-5">
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 rounded-2xl bg-[#EBF3F0] text-[#3D7068] flex items-center justify-center shrink-0">
              <Apple className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900">
                {t.nutritionTitle}
              </h2>
              <p className="mt-1 text-sm text-stone-600 leading-relaxed max-w-2xl">
                {t.nutritionSubtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleListen}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-300 bg-white text-stone-800 text-xs sm:text-sm font-medium hover:bg-stone-50 inline-flex items-center gap-1.5 cursor-pointer"
            >
              {isSpeaking ? (
                <VolumeX className="w-4 h-4 text-[#9D4E63]" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#3D7068]" />
              )}
              <span>{isSpeaking ? t.stopListeningButton : t.listenButton}</span>
            </button>

            <button
              type="button"
              onClick={handleSavePlan}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#3D7068] text-white text-xs sm:text-sm font-medium hover:bg-[#315B54] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>{t.nutritionSaveLog}</span>
            </button>
          </div>
        </div>

        {justSaved && (
          <p className="text-sm text-[#3D7068] font-medium" role="status">
            {t.savedToast}
          </p>
        )}

        {/* Primary Mode Switch: Menstrual Cycle Nutrition vs Pregnancy Nutrition */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 bg-stone-100 rounded-2xl max-w-xl">
          <button
            type="button"
            onClick={() => setMode('cycle')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              mode === 'cycle'
                ? 'bg-[#9D4E63] text-white shadow-sm'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            {t.nutritionModeCycle}
          </button>
          <button
            type="button"
            onClick={() => setMode('pregnancy')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              mode === 'pregnancy'
                ? 'bg-[#3D7068] text-white shadow-sm'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            {t.nutritionModePregnancy}
          </button>
        </div>

        {/* Sub-Stage Switcher */}
        {mode === 'cycle' ? (
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'during' as const, label: t.timingDuring },
                { id: 'pms' as const, label: t.timingPms },
                { id: 'post' as const, label: t.timingPost },
              ]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCycleStage(item.id)}
                className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  cycleStage === item.id
                    ? 'bg-[#F3ECEE] border-[#9D4E63] text-[#9D4E63]'
                    : 'bg-[#FAF9F7] border-stone-200 text-stone-700 hover:border-stone-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 1 as const, label: t.trimester1 },
                { id: 2 as const, label: t.trimester2 },
                { id: 3 as const, label: t.trimester3 },
              ]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTrimester(item.id)}
                className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  trimester === item.id
                    ? 'bg-[#EBF3F0] border-[#3D7068] text-[#234741]'
                    : 'bg-[#FAF9F7] border-stone-200 text-stone-700 hover:border-stone-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        {/* Structured Nutrition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#F4F8F6] border border-[#3D7068]/20 p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#3D7068]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <h3 className="text-sm sm:text-base font-semibold text-stone-900">
                {t.nutritionEatTitle} · {activeContent.subtitle}
              </h3>
            </div>
            <p className="text-sm text-stone-700 leading-relaxed">
              {activeContent.eatBody}
            </p>
          </div>

          <div className="rounded-2xl bg-[#F7F1F3] border border-[#9D4E63]/20 p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#9D4E63]">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <h3 className="text-sm sm:text-base font-semibold text-stone-900">
                {t.nutritionAvoidTitle}
              </h3>
            </div>
            <p className="text-sm text-stone-800 leading-relaxed">
              {activeContent.avoidBody}
            </p>
          </div>
        </div>

        {/* Extra Practical Guidance (Morning Sickness/Waham or Cycle Hydration) */}
        <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/80 p-5 space-y-1.5">
          <h4 className="text-sm font-semibold text-stone-900">
            {activeContent.extraTitle}
          </h4>
          <p className="text-sm text-stone-700 leading-relaxed">
            {activeContent.extraBody}
          </p>
        </div>
      </section>

      {/* Direct Nutrition Medical Q&A Box */}
      <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 space-y-4">
        <div className="border-b border-stone-100 pb-4">
          <h3 className="font-display text-2xl font-semibold text-stone-900">
            {t.nutritionAskTitle}
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            {t.askMedicalDirectHint}
          </p>
        </div>

        <textarea
          rows={2}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t.nutritionAskPlaceholder}
          className="w-full rounded-xl border border-stone-300 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#3D7068]/30 focus:border-[#3D7068]"
        />

        {qaError && (
          <p
            className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5"
            role="alert"
          >
            {qaError}
          </p>
        )}

        <button
          type="button"
          onClick={handleAskNutrition}
          disabled={qaLoading}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#9D4E63] text-white text-sm font-semibold hover:bg-[#873F52] disabled:opacity-60 transition-colors inline-flex items-center gap-2 cursor-pointer"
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
