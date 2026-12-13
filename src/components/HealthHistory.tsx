import React, { useState } from 'react';
import {
  Trash2,
  Volume2,
  VolumeX,
  AlertTriangle,
  CalendarHeart,
  Baby,
  FileText,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { getLanguageMeta } from '../i18n/translations';
import type { HealthHistoryEntry, LanguageCode } from '../services/storage';
import { speakText, stopSpeaking } from '../services/voice';

interface HealthHistoryProps {
  t: TranslationBundle;
  language: LanguageCode;
  entries: HealthHistoryEntry[];
  onDeleteEntry: (id: string) => Promise<void>;
  onClearAll: () => Promise<void>;
}

type FilterType = 'all' | 'cycle' | 'pregnancy' | 'medical';

export const HealthHistory: React.FC<HealthHistoryProps> = ({
  t,
  language,
  entries,
  onDeleteEntry,
  onClearAll,
}) => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const meta = getLanguageMeta(language);

  const filtered = entries.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const formatTimestamp = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(meta.bcp47, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 16).replace('T', ' ');
    }
  };

  const getCategoryLabel = (cat: HealthHistoryEntry['category']) => {
    if (cat === 'cycle') return t.filterCycle;
    if (cat === 'pregnancy') return t.filterPregnancy;
    return t.filterMedical;
  };

  const getCategoryIcon = (cat: HealthHistoryEntry['category']) => {
    if (cat === 'cycle') return <CalendarHeart className="w-4 h-4 text-[#9D4E63]" />;
    if (cat === 'pregnancy') return <Baby className="w-4 h-4 text-[#3D7068]" />;
    return <FileText className="w-4 h-4 text-[#9D4E63]" />;
  };

  const handleToggleSpeak = (entry: HealthHistoryEntry) => {
    if (speakingId === entry.id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    const text = [
      entry.title,
      entry.summary,
      entry.possibleCauses,
      entry.homeRemedies,
      entry.whenToSeeDoctor,
      entry.details,
    ]
      .filter(Boolean)
      .join('. ');
    const targetLang = (entry.language?.slice(0, 2) as LanguageCode) || language;
    setSpeakingId(entry.id);
    const ok = speakText(text, targetLang, () => setSpeakingId(null));
    if (!ok) setSpeakingId(null);
  };

  return (
    <section className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-5">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900">
            {t.historyTitle}
          </h2>
          <p className="mt-1.5 text-sm text-stone-600 max-w-2xl leading-relaxed">
            {t.historySubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowClearConfirm(true)}
          disabled={entries.length === 0}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 disabled:opacity-40 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>{t.clearAllData}</span>
        </button>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-stone-100 rounded-xl w-fit">
        {(
          [
            { id: 'all', label: t.filterAll },
            { id: 'cycle', label: t.filterCycle },
            { id: 'pregnancy', label: t.filterPregnancy },
            { id: 'medical', label: t.filterMedical },
          ] as Array<{ id: FilterType; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === tab.id
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Expandable History Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/70 p-8 text-center">
          <p className="text-sm sm:text-base text-stone-600 max-w-lg mx-auto leading-relaxed">
            {t.emptyHistory}
          </p>
        </div>
      ) : (
        <div className="divide-y divide-stone-200/80 border border-stone-200/80 rounded-2xl bg-[#FAF9F7]">
          {filtered.map((entry) => {
            const isExpanded = Boolean(expandedIds[entry.id]);
            const hasRichSections = Boolean(
              entry.possibleCauses ||
                entry.homeRemedies ||
                entry.whenToSeeDoctor ||
                (entry.keyPoints && entry.keyPoints.length > 0)
            );

            return (
              <article key={entry.id} className="p-5 sm:p-6 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      {getCategoryIcon(entry.category)}
                      <span>{getCategoryLabel(entry.category)}</span>
                      <span aria-hidden="true">·</span>
                      <time className="tabular-nums">{formatTimestamp(entry.createdAt)}</time>
                      {entry.severity && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#9D4E63] font-medium">{entry.severity}</span>
                        </>
                      )}
                      {entry.duration && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{entry.duration}</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-stone-900">
                      {entry.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {hasRichSections && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(entry.id)}
                        className="min-h-[40px] px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-stone-800 text-xs font-medium hover:bg-stone-50 transition-colors inline-flex items-center gap-1 cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                        <span>{isExpanded ? t.hideDetails : t.showDetails}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleToggleSpeak(entry)}
                      className="min-h-[40px] px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-stone-700 text-xs font-medium hover:bg-stone-50 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {speakingId === entry.id ? (
                        <VolumeX className="w-3.5 h-3.5 text-[#9D4E63]" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-[#3D7068]" />
                      )}
                      <span>
                        {speakingId === entry.id ? t.stopListeningButton : t.listenButton}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      aria-label={t.deleteEntry}
                      className="min-h-[40px] min-w-[40px] p-2 rounded-lg text-stone-500 hover:text-rose-700 hover:bg-rose-50 transition-colors flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {entry.symptoms && entry.symptoms.length > 0 && (
                  <p className="text-xs sm:text-sm text-stone-700">
                    <span className="font-semibold text-stone-900">
                      {t.selectedSymptomsLabel}:{' '}
                    </span>
                    {entry.symptoms.join(' · ')}
                  </p>
                )}

                <p className="text-sm text-stone-800 leading-relaxed">{entry.summary}</p>
                {entry.details && !hasRichSections && (
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {entry.details}
                  </p>
                )}

                {isExpanded && hasRichSections && (
                  <div className="pt-3 space-y-3 border-t border-stone-200/70">
                    {entry.possibleCauses && (
                      <div className="rounded-xl bg-white border border-stone-200/80 p-4 space-y-1">
                        <p className="text-xs font-semibold text-[#9D4E63]">
                          {t.cardCausesTitle}
                        </p>
                        <p className="text-sm text-stone-700 leading-relaxed">
                          {entry.possibleCauses}
                        </p>
                      </div>
                    )}

                    {entry.homeRemedies && (
                      <div className="rounded-xl bg-white border border-stone-200/80 p-4 space-y-1.5">
                        <p className="text-xs font-semibold text-[#3D7068]">
                          {t.cardRemediesTitle}
                        </p>
                        <p className="text-sm text-stone-700 leading-relaxed">
                          {entry.homeRemedies}
                        </p>
                        {entry.homeRemediesTips && entry.homeRemediesTips.length > 0 && (
                          <ul className="space-y-1 text-xs sm:text-sm text-stone-700 list-disc ps-5">
                            {entry.homeRemediesTips.map((tip, idx) => (
                              <li key={idx}>{tip}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {entry.whenToSeeDoctor && (
                      <div className="rounded-xl bg-white border border-stone-200/80 p-4 space-y-1.5">
                        <p className="text-xs font-semibold text-stone-900">
                          {t.cardDoctorTitle}
                        </p>
                        <p className="text-sm text-stone-700 leading-relaxed">
                          {entry.whenToSeeDoctor}
                        </p>
                        {entry.warningSigns && entry.warningSigns.length > 0 && (
                          <ul className="space-y-1 text-xs sm:text-sm text-stone-700 list-disc ps-5">
                            {entry.warningSigns.map((sign, idx) => (
                              <li key={idx}>{sign}</li>
                            ))}
                          </ul>
                        )}
                        {entry.disclaimer && (
                          <p className="pt-1.5 text-xs text-stone-500 leading-relaxed">
                            {entry.disclaimer}
                          </p>
                        )}
                      </div>
                    )}

                    {entry.keyPoints && entry.keyPoints.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {entry.keyPoints.map((kp, i) => (
                          <div
                            key={`${kp.label}-${i}`}
                            className="rounded-xl bg-white border border-stone-200/80 p-3 text-xs space-y-0.5"
                          >
                            <div className="font-semibold text-stone-900">
                              {kp.label}{' '}
                              <span className="font-normal text-[#3D7068]">
                                · {kp.statusNote}
                              </span>
                            </div>
                            <p className="text-stone-600 leading-relaxed">
                              {kp.explanation}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Clear All Confirmation Modal */}
      {showClearConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-stone-900">
                  {t.clearConfirmTitle}
                </h3>
                <p className="mt-1 text-sm text-stone-600 leading-relaxed">
                  {t.clearConfirmBody}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-300 bg-white text-stone-700 text-sm font-medium hover:bg-stone-50 cursor-pointer"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={async () => {
                  await onClearAll();
                  setShowClearConfirm(false);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 cursor-pointer"
              >
                {t.confirmClear}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
