import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  FileText,
  Loader2,
  Mic,
  MicOff,
  Trash2,
  Volume2,
  VolumeX,
  WifiOff,
  ShieldAlert,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { getLanguageMeta } from '../i18n/translations';
import type { LanguageCode, MedicalKeyPoint } from '../services/storage';
import { speakText, stopSpeaking } from '../services/voice';

interface AnalysisResult {
  title: string;
  detectedLanguage: string;
  reassuringSummary: string;
  keyPoints: MedicalKeyPoint[];
  generalGuidance: string;
  questionsForDoctor: string[];
  disclaimer: string;
}

interface MedicalScannerProps {
  t: TranslationBundle;
  language: LanguageCode;
  isOnline: boolean;
  externalQuestion?: string;
  onConsumeExternalQuestion?: () => void;
  onSaveAnalysis: (payload: {
    title: string;
    summary: string;
    details: string;
    keyPoints: MedicalKeyPoint[];
    guidance: string;
    questionsForDoctor: string[];
    disclaimer: string;
    language: string;
  }) => Promise<void>;
}

async function compressImageToBase64(
  file: File
): Promise<{ base64: string; mimeType: string; previewUrl: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => {
        resolve({
          base64: dataUrl,
          mimeType: file.type || 'image/jpeg',
          previewUrl: dataUrl,
        });
      };
      img.onload = () => {
        const maxDim = 1400;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const scale = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({
            base64: dataUrl,
            mimeType: file.type || 'image/jpeg',
            previewUrl: dataUrl,
          });
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressedUrl = canvas.toDataURL('image/jpeg', 0.85);
        resolve({
          base64: compressedUrl,
          mimeType: 'image/jpeg',
          previewUrl: compressedUrl,
        });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export const MedicalScanner: React.FC<MedicalScannerProps> = ({
  t,
  language,
  isOnline,
  externalQuestion,
  onConsumeExternalQuestion,
  onSaveAnalysis,
}) => {
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isDictating, setIsDictating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (externalQuestion && externalQuestion.trim()) {
      setQuestion(externalQuestion);
      onConsumeExternalQuestion?.();
    }
  }, [externalQuestion, onConsumeExternalQuestion]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    try {
      const processed = await compressImageToBase64(file);
      setImageBase64(processed.base64);
      setMimeType(processed.mimeType);
    } catch {
      setErrorMsg('Unable to read the selected image.');
    }
  };

  const handleDictate = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => any })
        .webkitSpeechRecognition;
    if (!SpeechRec) {
      setErrorMsg(t.voiceNotSupported);
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = getLanguageMeta(language).bcp47;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsDictating(true);
    setErrorMsg(null);

    recognition.onresult = (event: any) => {
      const transcript = event?.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setQuestion((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
      setIsDictating(false);
    };
    recognition.onerror = () => setIsDictating(false);
    recognition.onend = () => setIsDictating(false);

    try {
      recognition.start();
    } catch {
      setIsDictating(false);
    }
  };

  const handleAnalyze = async () => {
    setErrorMsg(null);
    if (!imageBase64 && !question.trim()) {
      setErrorMsg(t.questionPlaceholder);
      return;
    }

    if (!isOnline) {
      setErrorMsg(t.offlineAiNotice);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/analyze-medical', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          question: question.trim(),
          uiLanguage: language,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || 'Analysis could not be completed.');
        setLoading(false);
        return;
      }

      const parsed = data as AnalysisResult;
      setResult(parsed);

      await onSaveAnalysis({
        title: parsed.title,
        summary: parsed.reassuringSummary,
        details: parsed.generalGuidance,
        keyPoints: parsed.keyPoints || [],
        guidance: parsed.generalGuidance,
        questionsForDoctor: parsed.questionsForDoctor || [],
        disclaimer: parsed.disclaimer || t.scannerDisclaimerDefault,
        language: parsed.detectedLanguage || language,
      });
    } catch {
      setErrorMsg(t.offlineAiNotice);
    } finally {
      setLoading(false);
    }
  };

  const handleListenResult = () => {
    if (!result) return;
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const fullText = [
      result.title,
      result.reassuringSummary,
      ...result.keyPoints.map((kp) => `${kp.label}: ${kp.explanation}`),
      result.generalGuidance,
      result.disclaimer,
    ].join('. ');
    const targetLang = (result.detectedLanguage?.slice(0, 2) as LanguageCode) || language;
    setIsSpeaking(true);
    const ok = speakText(fullText, targetLang, () => setIsSpeaking(false));
    if (!ok) setIsSpeaking(false);
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Input Column */}
      <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 text-balance">
              {t.scannerTitle}
            </h2>
            <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
              {t.scannerSubtitle}
            </p>
          </div>
          <div className="h-11 w-11 rounded-2xl bg-[#F3ECEE] text-[#9D4E63] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        {!isOnline && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900 flex items-start gap-3">
            <WifiOff className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{t.offlineAiNotice}</span>
          </div>
        )}

        {/* Photo Upload / Camera Capture */}
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="hidden"
          />

          {!imageBase64 ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full min-h-[132px] rounded-2xl border-2 border-dashed border-stone-300 bg-[#FAF9F7] hover:border-[#9D4E63] hover:bg-[#F7F1F3] transition-colors p-5 flex flex-col items-center justify-center gap-2 text-center cursor-pointer"
            >
              <Camera className="w-7 h-7 text-[#9D4E63]" />
              <span className="text-sm font-semibold text-stone-900">
                {t.uploadPhotoPrompt}
              </span>
              <span className="text-xs text-stone-500">{t.takeOrChoosePhoto}</span>
            </button>
          ) : (
            <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-50">
              <img
                src={imageBase64}
                alt="Uploaded medical report or medication"
                className="w-full max-h-56 object-contain bg-stone-100"
              />
              <button
                type="button"
                onClick={() => {
                  setImageBase64(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="mt-2 w-full min-h-[44px] py-2 px-4 text-xs font-medium text-rose-700 hover:bg-rose-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t.removePhoto}</span>
              </button>
            </div>
          )}
        </div>

        {/* Question + Voice Dictation */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="scanner-question" className="text-sm font-medium text-stone-800">
              {t.questionLabel}
            </label>
            <button
              type="button"
              onClick={handleDictate}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                isDictating
                  ? 'bg-[#9D4E63] text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {isDictating ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{isDictating ? t.voiceListeningLabel : t.voiceHelpButton}</span>
            </button>
          </div>

          <textarea
            id="scanner-question"
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t.questionPlaceholder}
            className="w-full rounded-xl border border-stone-300 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#9D4E63]/30 focus:border-[#9D4E63]"
          />
        </div>

        {errorMsg && (
          <p className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5" role="alert">
            {errorMsg}
          </p>
        )}

        <button
          type="button"
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#9D4E63] text-white text-sm font-semibold hover:bg-[#873F52] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{t.analyzingButton}</span>
            </>
          ) : (
            <span>{t.analyzeButton}</span>
          )}
        </button>
      </div>

      {/* Output Column */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 space-y-6">
        {!result ? (
          <div className="min-h-[320px] flex flex-col justify-center space-y-4">
            <h3 className="font-display text-2xl font-semibold text-stone-900">
              {t.scannerSummaryLabel}
            </h3>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl">
              {t.scannerSubtitle}
            </p>
            <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/80 p-4 flex items-start gap-3 text-xs sm:text-sm text-stone-600">
              <ShieldAlert className="w-5 h-5 text-[#3D7068] shrink-0 mt-0.5" />
              <p className="leading-relaxed">{t.scannerDisclaimerDefault}</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-4">
              <div>
                <p className="text-xs text-[#3D7068] font-medium">{t.savedToast}</p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-stone-900">
                  {result.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleListenResult}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm font-medium hover:bg-stone-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isSpeaking ? (
                  <VolumeX className="w-4 h-4 text-[#9D4E63]" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[#3D7068]" />
                )}
                <span>{isSpeaking ? t.stopListeningButton : t.listenButton}</span>
              </button>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-stone-900">
                {t.scannerSummaryLabel}
              </h4>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {result.reassuringSummary}
              </p>
            </div>

            {result.keyPoints && result.keyPoints.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-stone-900">
                  {t.scannerKeyPointsLabel}
                </h4>
                <div className="divide-y divide-stone-100 rounded-2xl border border-stone-200/80 bg-[#FAF9F7]">
                  {result.keyPoints.map((kp, idx) => (
                    <div key={`${kp.label}-${idx}`} className="p-4 space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-stone-900">
                          {kp.label}
                        </span>
                        <span className="text-xs text-[#3D7068] font-medium">
                          {kp.statusNote}
                        </span>
                      </div>
                      <p className="text-sm text-stone-700 leading-relaxed">
                        {kp.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.generalGuidance && (
              <div className="space-y-1.5">
                <h4 className="text-sm font-semibold text-stone-900">
                  {t.scannerGuidanceLabel}
                </h4>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {result.generalGuidance}
                </p>
              </div>
            )}

            {result.questionsForDoctor && result.questionsForDoctor.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-stone-900">
                  {t.scannerQuestionsLabel}
                </h4>
                <ul className="space-y-1.5 text-sm text-stone-700 list-disc ps-5">
                  {result.questionsForDoctor.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl bg-[#F3ECEE]/70 border border-[#9D4E63]/20 p-4 flex items-start gap-3 text-xs sm:text-sm text-stone-800">
              <ShieldAlert className="w-5 h-5 text-[#9D4E63] shrink-0 mt-0.5" />
              <p className="leading-relaxed">{result.disclaimer || t.scannerDisclaimerDefault}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
