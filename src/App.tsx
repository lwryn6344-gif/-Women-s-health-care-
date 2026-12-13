import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Apple,
  Baby,
  CalendarHeart,
  FileSearch,
  Globe,
  History,
  Lock,
  ShieldCheck,
  WifiOff,
  Wind,
} from 'lucide-react';
import {
  addHistoryEntry,
  clearAllLocalData,
  deleteHistoryEntry,
  getAllHistory,
  getDefaultSettings,
  loadSettings,
  saveSettings,
  type ActiveTab,
  type AppSettings,
  type HealthHistoryEntry,
  type LanguageCode,
  type MedicalKeyPoint,
} from './services/storage';
import { getLanguageMeta, getTranslation, LANGUAGES } from './i18n/translations';
import { useOnlineStatus } from './hooks/usePWA';
import { ResilientImage } from './components/ResilientImage';
import { CycleTracker } from './components/CycleTracker';
import { PregnancyTracker } from './components/PregnancyTracker';
import { NutritionGuide } from './components/NutritionGuide';
import { MedicalScanner } from './components/MedicalScanner';
import { CalmOasis } from './components/CalmOasis';
import { HealthHistory } from './components/HealthHistory';
import { LockScreen, LockSettingsModal } from './components/BiometricLock';
import { QuickVoiceAssistant } from './components/QuickVoiceAssistant';
import { PWAInstallButton } from './components/PWAInstallButton';
import type { VoiceAction } from './services/voice';

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [history, setHistory] = useState<HealthHistoryEntry[]>([]);
  const [isLocked, setIsLocked] = useState<boolean>(() => {
    const initial = loadSettings();
    return Boolean(initial.lockEnabled && (initial.pinHash || initial.webAuthnCredentialId));
  });
  const [showLockModal, setShowLockModal] = useState(false);
  const [oasisAutoStartSignal, setOasisAutoStartSignal] = useState(0);
  const [externalVoiceQuestion, setExternalVoiceQuestion] = useState<string>('');

  const isOnline = useOnlineStatus();
  const langMeta = useMemo(() => getLanguageMeta(settings.language), [settings.language]);
  const t = useMemo(() => getTranslation(settings.language), [settings.language]);
  const isRtl = langMeta.dir === 'rtl';

  // Sync HTML dir & lang attributes whenever language changes
  useEffect(() => {
    document.documentElement.dir = langMeta.dir;
    document.documentElement.lang = langMeta.code;
  }, [langMeta]);

  // Persist settings changes
  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  // Load IndexedDB health history on mount
  useEffect(() => {
    getAllHistory().then(setHistory).catch(() => {});
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleSaveCycleToHistory = useCallback(
    async (payload: { title: string; summary: string; details: string }) => {
      const entry: HealthHistoryEntry = {
        id: `cycle-${Date.now()}`,
        category: 'cycle',
        createdAt: new Date().toISOString(),
        title: payload.title,
        summary: payload.summary,
        details: payload.details,
        language: settings.language,
      };
      const updated = await addHistoryEntry(entry);
      setHistory(updated);
    },
    [settings.language]
  );

  const handleSavePregnancyToHistory = useCallback(
    async (payload: { title: string; summary: string; details: string }) => {
      const entry: HealthHistoryEntry = {
        id: `preg-${Date.now()}`,
        category: 'pregnancy',
        createdAt: new Date().toISOString(),
        title: payload.title,
        summary: payload.summary,
        details: payload.details,
        language: settings.language,
      };
      const updated = await addHistoryEntry(entry);
      setHistory(updated);
    },
    [settings.language]
  );

  const handleSaveMedicalToHistory = useCallback(
    async (payload: {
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
    }) => {
      const entry: HealthHistoryEntry = {
        id: `med-${Date.now()}`,
        category: 'medical',
        createdAt: new Date().toISOString(),
        title: payload.title,
        summary: payload.summary,
        details: payload.details,
        symptoms: payload.symptoms,
        duration: payload.duration,
        severity: payload.severity,
        possibleCauses: payload.possibleCauses,
        homeRemedies: payload.homeRemedies,
        homeRemediesTips: payload.homeRemediesTips,
        whenToSeeDoctor: payload.whenToSeeDoctor,
        warningSigns: payload.warningSigns,
        keyPoints: payload.keyPoints,
        disclaimer: payload.disclaimer,
        language: payload.language,
      };
      const updated = await addHistoryEntry(entry);
      setHistory(updated);
    },
    []
  );

  const handleDeleteEntry = useCallback(async (id: string) => {
    const updated = await deleteHistoryEntry(id);
    setHistory(updated);
  }, []);

  const handleClearAll = useCallback(async () => {
    await clearAllLocalData();
    setHistory([]);
    const reset = getDefaultSettings();
    setSettings({ ...reset, language: settings.language });
    setIsLocked(false);
  }, [settings.language]);

  const handleVoiceAction = useCallback(
    (action: VoiceAction) => {
      if (action.type === 'navigate') {
        updateSettings({ activeTab: action.tab });
      } else if (action.type === 'start_breathing') {
        updateSettings({ activeTab: 'oasis' });
        setOasisAutoStartSignal((n) => n + 1);
      } else if (action.type === 'pause_breathing') {
        updateSettings({ activeTab: 'oasis' });
      } else if (action.type === 'lock_app') {
        if (settings.lockEnabled && (settings.pinHash || settings.webAuthnCredentialId)) {
          setIsLocked(true);
        } else {
          setShowLockModal(true);
        }
      } else if (action.type === 'ask_ai') {
        setExternalVoiceQuestion(action.question);
        updateSettings({ activeTab: 'scanner' });
      }
    },
    [settings.lockEnabled, settings.pinHash, settings.webAuthnCredentialId, updateSettings]
  );

  const navItems: Array<{ id: ActiveTab; label: string; icon: React.ReactNode }> = [
    { id: 'cycle', label: t.navCycle, icon: <CalendarHeart className="w-5 h-5" /> },
    { id: 'pregnancy', label: t.navPregnancy, icon: <Baby className="w-5 h-5" /> },
    { id: 'nutrition', label: t.navNutrition, icon: <Apple className="w-5 h-5" /> },
    { id: 'scanner', label: t.navScanner, icon: <FileSearch className="w-5 h-5" /> },
    { id: 'oasis', label: t.navOasis, icon: <Wind className="w-5 h-5" /> },
    { id: 'history', label: t.navHistory, icon: <History className="w-5 h-5" /> },
  ];

  if (isLocked) {
    return (
      <LockScreen
        t={t}
        pinHash={settings.pinHash}
        webAuthnCredentialId={settings.webAuthnCredentialId}
        onUnlock={() => setIsLocked(false)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#1C1917] pb-20 md:pb-8">
      {/* Green Privacy-First Banner */}
      <div className="bg-[#EAF3EE] border-b border-[#3D7068]/20 text-[#234741] px-4 py-2 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <ShieldCheck className="w-4 h-4 shrink-0 text-[#3D7068]" />
          <span>{t.privacyBanner}</span>
        </div>
      </div>

      {/* Compact Sticky Top Navigation Header */}
      <header className="sticky top-0 z-30 bg-[#FAF9F7]/90 backdrop-blur-md border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
          >
            {t.appName}
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => updateSettings({ activeTab: item.id })}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  settings.activeTab === item.id
                    ? 'border-[#9D4E63] text-stone-900 font-semibold'
                    : 'border-transparent hover:text-stone-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <label className="relative inline-flex items-center">
              <Globe className="w-4 h-4 text-stone-500 absolute start-2.5 pointer-events-none" />
              <select
                aria-label="Language"
                value={settings.language}
                onChange={(e) =>
                  updateSettings({ language: e.target.value as LanguageCode })
                }
                className="min-h-[40px] ps-8 pe-3 py-1.5 rounded-xl border border-stone-300 bg-white text-xs sm:text-sm font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#9D4E63]/30 cursor-pointer"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName}
                  </option>
                ))}
              </select>
            </label>

            <PWAInstallButton t={t} />

            <button
              type="button"
              onClick={() => setShowLockModal(true)}
              aria-label={t.lockScreenButton}
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-stone-300 bg-white text-stone-800 text-xs font-medium hover:bg-stone-50 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-[#9D4E63]" />
              <span className="hidden sm:inline">{t.lockScreenButton}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Subtle Offline Mode Notice */}
      {!isOnline && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-xs sm:text-sm text-amber-900">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>{t.offlineNoticeBanner}</span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Serene Editorial Hero */}
        <section className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-center space-y-5">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-900 leading-[1.15] text-balance max-w-2xl">
              {t.heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => updateSettings({ activeTab: 'scanner' })}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#9D4E63] text-white text-sm font-semibold hover:bg-[#873F52] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.heroPrimaryCta}
              </button>
              <button
                type="button"
                onClick={() => {
                  updateSettings({ activeTab: 'oasis' });
                  setOasisAutoStartSignal((n) => n + 1);
                }}
                className="min-h-[46px] px-5 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm font-medium hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.heroSecondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px]">
            <ResilientImage
              src="/src/assets/images/wellness_hero_1796979091187.jpg"
              alt={t.appName}
              variant="hero"
              className="w-full h-56 sm:h-72 lg:h-full object-cover"
            />
          </div>
        </section>

        {/* Interactive Mode Switcher (Tablet & Desktop) */}
        <div className="hidden sm:flex items-center gap-1.5 p-1.5 bg-stone-200/70 rounded-2xl w-fit max-w-full overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => updateSettings({ activeTab: item.id })}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                settings.activeTab === item.id
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.id === 'history' && history.length > 0 && (
                <span className="text-xs text-stone-500 tabular-nums">
                  ({history.length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Active Workspace View */}
        {settings.activeTab === 'cycle' && (
          <CycleTracker
            t={t}
            language={settings.language}
            isOnline={isOnline}
            lastPeriodDate={settings.lastPeriodDate}
            cycleLength={settings.cycleLength}
            periodDuration={settings.periodDuration}
            symptomTiming={settings.symptomTiming}
            selectedSymptoms={settings.selectedSymptoms}
            symptomNotes={settings.symptomNotes}
            onUpdate={(patch) => updateSettings(patch)}
            onSaveToHistory={handleSaveCycleToHistory}
            onSaveDirectMedical={handleSaveMedicalToHistory}
            onOpenStressRelief={() => {
              updateSettings({ activeTab: 'oasis' });
              setOasisAutoStartSignal((n) => n + 1);
            }}
          />
        )}

        {settings.activeTab === 'pregnancy' && (
          <PregnancyTracker
            t={t}
            language={settings.language}
            isOnline={isOnline}
            lmpDate={settings.lmpDate}
            onUpdateLmp={(lmpDate) => updateSettings({ lmpDate })}
            onSaveToHistory={handleSavePregnancyToHistory}
            onSaveDirectMedical={handleSaveMedicalToHistory}
          />
        )}

        {settings.activeTab === 'nutrition' && (
          <NutritionGuide
            t={t}
            language={settings.language}
            isOnline={isOnline}
            lmpDate={settings.lmpDate}
            onSaveToHistory={async (payload) => {
              if (payload.category === 'pregnancy') {
                await handleSavePregnancyToHistory(payload);
              } else {
                await handleSaveCycleToHistory(payload);
              }
            }}
            onSaveDirectMedical={handleSaveMedicalToHistory}
          />
        )}

        {settings.activeTab === 'scanner' && (
          <MedicalScanner
            t={t}
            language={settings.language}
            isOnline={isOnline}
            externalQuestion={externalVoiceQuestion}
            onConsumeExternalQuestion={() => setExternalVoiceQuestion('')}
            onSaveAnalysis={handleSaveMedicalToHistory}
          />
        )}

        {settings.activeTab === 'oasis' && (
          <CalmOasis
            t={t}
            language={settings.language}
            autoStartSignal={oasisAutoStartSignal}
          />
        )}

        {settings.activeTab === 'history' && (
          <HealthHistory
            t={t}
            language={settings.language}
            entries={history}
            onDeleteEntry={handleDeleteEntry}
            onClearAll={handleClearAll}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar (Natural Thumb Zone, <= 64px height) */}
      <nav
        aria-label="Primary Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-stone-200 grid grid-cols-6 h-16"
      >
        {navItems.map((item) => {
          const active = settings.activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => updateSettings({ activeTab: item.id })}
              className={`flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors cursor-pointer ${
                active ? 'text-[#9D4E63] font-semibold' : 'text-stone-500'
              }`}
            >
              {item.icon}
              <span className="mt-0.5 text-[10px] leading-tight truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Floating Hands-Free Voice Assistant */}
      <QuickVoiceAssistant
        t={t}
        language={settings.language}
        isRtl={isRtl}
        onAction={handleVoiceAction}
      />

      {/* Biometric & PIN Privacy Lock Modal */}
      <LockSettingsModal
        t={t}
        isOpen={showLockModal}
        lockEnabled={settings.lockEnabled}
        hasBiometric={Boolean(settings.webAuthnCredentialId)}
        onClose={() => setShowLockModal(false)}
        onSaveLockConfig={(patch) => updateSettings(patch)}
        onLockNow={() => setIsLocked(true)}
      />
    </div>
  );
}
