import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  HeartPulse,
  ImagePlus,
  Info,
  Loader2,
  Mic,
  MicOff,
  Plus,
  RotateCcw,
  ShieldAlert,
  Square,
  Stethoscope,
  Trash2,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { getLanguageMeta } from '../i18n/translations';
import type { LanguageCode, MedicalKeyPoint } from '../services/storage';
import { speakText, stopSpeaking } from '../services/voice';

interface AnalysisResult {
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

async function compressImageToBase64(
  file: File
): Promise<{ base64: string; mimeType: string }> {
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
          });
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressedUrl = canvas.toDataURL('image/jpeg', 0.85);
        resolve({
          base64: compressedUrl,
          mimeType: 'image/jpeg',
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
  const isRtl = getLanguageMeta(language).dir === 'rtl';

  const [mode, setMode] = useState<'direct' | 'steps'>('direct');
  const [topicFocus, setTopicFocus] = useState<'cycle' | 'pregnancy' | 'lab'>('cycle');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [otherSymptom, setOtherSymptom] = useState('');
  const [durationKey, setDurationKey] = useState<'today' | 'days' | 'week'>('today');
  const [severityKey, setSeverityKey] = useState<'mild' | 'moderate' | 'severe'>('mild');
  const [medications, setMedications] = useState('');
  const [question, setQuestion] = useState('');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');

  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [audioMimeType, setAudioMimeType] = useState<string>('audio/webm');
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isDictating, setIsDictating] = useState(false);

  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const otherInputRef = useRef<HTMLInputElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingTimerRef = useRef<number | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    if (externalQuestion && externalQuestion.trim()) {
      setQuestion(externalQuestion);
      setMode('direct');
      onConsumeExternalQuestion?.();
    }
  }, [externalQuestion, onConsumeExternalQuestion]);

  useEffect(() => {
    return () => {
      if (recordingTimerRef.current) {
        window.clearInterval(recordingTimerRef.current);
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const symptomPresets = [
    { id: 'lethargy', label: t.symLethargy },
    { id: 'headache', label: t.symHeadache },
    { id: 'period_pain', label: t.symPeriodPain },
    { id: 'abdominal_pain', label: t.symAbdominalPain },
    { id: 'nausea', label: t.symNausea },
    { id: 'dizziness', label: t.symDizziness },
  ];

  const durationOptions = [
    { id: 'today' as const, label: t.durToday },
    { id: 'days' as const, label: t.durDays },
    { id: 'week' as const, label: t.durWeek },
  ];

  const severityOptions = [
    { id: 'mild' as const, label: t.sevMild },
    { id: 'moderate' as const, label: t.sevModerate },
    { id: 'severe' as const, label: t.sevSevere },
  ];

  const toggleSymptom = (id: string) => {
    setErrorMsg(null);
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleOther = () => {
    setErrorMsg(null);
    setShowOtherInput(true);
    window.setTimeout(() => {
      otherInputRef.current?.focus();
    }, 30);
  };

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
      (window as unknown as {
        SpeechRecognition?: new () => any;
        webkitSpeechRecognition?: new () => any;
      }).SpeechRecognition ||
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

  const startVoiceRecording = async () => {
    setErrorMsg(null);
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      handleDictate();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const chosenType = preferredTypes.find((type) =>
        MediaRecorder.isTypeSupported(type)
      );
      const recorder = chosenType
        ? new MediaRecorder(stream, { mimeType: chosenType })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        if (recordingTimerRef.current) {
          window.clearInterval(recordingTimerRef.current);
          recordingTimerRef.current = null;
        }
        setIsRecordingAudio(false);

        const actualMime = recorder.mimeType || chosenType || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type: actualMime });
        if (blob.size > 0) {
          const reader = new FileReader();
          reader.onloadend = () => {
            setAudioBase64(String(reader.result || ''));
            setAudioMimeType(actualMime);
          };
          reader.readAsDataURL(blob);
        }
      };

      recorder.start();
      setIsRecordingAudio(true);
      setRecordingSeconds(0);
      recordingTimerRef.current = window.setInterval(() => {
        setRecordingSeconds((sec) => {
          if (sec >= 59) {
            recorder.stop();
            return 60;
          }
          return sec + 1;
        });
      }, 1000);
    } catch {
      setErrorMsg(t.micPermissionError);
      setIsRecordingAudio(false);
    }
  };

  const stopVoiceRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  const handleAnalyze = async () => {
    setErrorMsg(null);

    const activeSymptomLabels = symptomPresets
      .filter((item) => selectedSymptoms.includes(item.id))
      .map((item) => item.label);
    const trimmedOther = otherSymptom.trim();
    const trimmedQuestion = question.trim();
    const trimmedMeds = medications.trim();

    if (
      activeSymptomLabels.length === 0 &&
      !trimmedOther &&
      !trimmedQuestion &&
      !trimmedMeds &&
      !imageBase64 &&
      !audioBase64
    ) {
      setErrorMsg(t.stepValidationError);
      return;
    }

    if (!isOnline) {
      setErrorMsg(t.offlineAiNotice);
      return;
    }

    const durationLabel =
      mode === 'direct'
        ? topicFocus === 'cycle'
          ? t.topicCycle
          : topicFocus === 'pregnancy'
          ? t.topicPregnancy
          : t.topicLab
        : durationOptions.find((d) => d.id === durationKey)?.label || t.durToday;
    const severityLabel =
      mode === 'direct'
        ? t.scannerModeDirect
        : severityOptions.find((s) => s.id === severityKey)?.label || t.sevMild;

    const allSymptoms = trimmedOther
      ? [...activeSymptomLabels, trimmedOther]
      : activeSymptomLabels;

    setLoading(true);
    try {
      const response = await fetch('/api/analyze-medical', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imageBase64 || undefined,
          mimeType: imageBase64 ? mimeType : undefined,
          audioBase64: audioBase64 || undefined,
          audioMimeType: audioBase64 ? audioMimeType : undefined,
          symptoms: mode === 'steps' ? activeSymptomLabels : [],
          otherSymptom: mode === 'steps' ? trimmedOther : '',
          duration: durationLabel,
          severity: severityLabel,
          medications: trimmedMeds,
          question: trimmedQuestion,
          uiLanguage: language,
          contextMode: mode === 'direct' ? `direct_${topicFocus}` : 'symptom_steps',
          topicFocus: mode === 'direct' ? topicFocus : undefined,
        }),
      });

      let data: any = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok) {
        setErrorMsg(
          (data && typeof data.error === 'string' && data.error) ||
            'Could not complete analysis. Please try again.'
        );
        return;
      }

      const parsed = data as AnalysisResult;
      setResult(parsed);

      const summaryParts = [
        allSymptoms.length > 0 ? allSymptoms.join(' · ') : '',
        parsed.possibleCauses,
      ].filter(Boolean);

      await onSaveAnalysis({
        title: parsed.title,
        summary: summaryParts[0] || parsed.possibleCauses,
        details: `${durationLabel} · ${severityLabel}`,
        symptoms: allSymptoms,
        duration: durationLabel,
        severity: severityLabel,
        possibleCauses: parsed.possibleCauses,
        homeRemedies: parsed.homeRemedies,
        homeRemediesTips: parsed.homeRemediesTips || [],
        whenToSeeDoctor: parsed.whenToSeeDoctor,
        warningSigns: parsed.warningSigns || [],
        keyPoints: parsed.keyPoints || [],
        disclaimer: parsed.disclaimer || t.scannerDisclaimerDefault,
        language: parsed.detectedLanguage || language,
      });
    } catch {
      setErrorMsg(
        isOnline
          ? 'Connection interrupted while analyzing. Please try again.'
          : t.offlineAiNotice
      );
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
      t.cardCausesTitle,
      result.possibleCauses,
      t.cardRemediesTitle,
      result.homeRemedies,
      ...(result.homeRemediesTips || []),
      t.cardDoctorTitle,
      result.whenToSeeDoctor,
      result.disclaimer,
    ].join('. ');
    const targetLang =
      (result.detectedLanguage?.slice(0, 2) as LanguageCode) || language;
    setIsSpeaking(true);
    const ok = speakText(fullText, targetLang, () => setIsSpeaking(false));
    if (!ok) setIsSpeaking(false);
  };

  const handleResetFlow = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setResult(null);
    setStep(1);
    setSelectedSymptoms([]);
    setShowOtherInput(false);
    setOtherSymptom('');
    setMedications('');
    setQuestion('');
    setImageBase64(null);
    setAudioBase64(null);
    setRecordingSeconds(0);
    setErrorMsg(null);
    if (galleryInputRef.current) galleryInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const NextIcon = isRtl ? ChevronLeft : ChevronRight;
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: 3-Step Symptom & Medical Input Flow */}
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

        {/* Shared hidden inputs for Camera & Gallery */}
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          className="hidden"
        />
        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Clear Mode Switcher: Direct Q&A + Voice + Photo vs 3-Step Symptom Check */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-stone-100 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setMode('direct');
            }}
            className={`min-h-[44px] px-2.5 py-2 rounded-lg text-xs font-medium transition-colors text-center cursor-pointer ${
              mode === 'direct'
                ? 'bg-white text-stone-900 shadow-sm font-semibold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {t.scannerModeDirect}
          </button>
          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setMode('steps');
            }}
            className={`min-h-[44px] px-2.5 py-2 rounded-lg text-xs font-medium transition-colors text-center cursor-pointer ${
              mode === 'steps'
                ? 'bg-white text-stone-900 shadow-sm font-semibold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {t.scannerModeSteps}
          </button>
        </div>

        {/* DIRECT MODE: Immediate Cycle/Pregnancy Medical Question + Voice Recording + Photo Upload */}
        {mode === 'direct' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-stone-900">{t.directTopicLabel}</p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'cycle' as const, label: t.topicCycle },
                    { id: 'pregnancy' as const, label: t.topicPregnancy },
                    { id: 'lab' as const, label: t.topicLab },
                  ]
                ).map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setTopicFocus(topic.id)}
                    className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                      topicFocus === topic.id
                        ? 'bg-[#9D4E63] border-[#9D4E63] text-white'
                        : 'bg-[#FAF9F7] border-stone-200 text-stone-800 hover:border-[#9D4E63]/50'
                    }`}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Medical Question Box */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="direct-medical-question" className="text-sm font-medium text-stone-800">
                  {t.questionLabel}
                </label>
                <button
                  type="button"
                  onClick={handleDictate}
                  className={`min-h-[38px] px-3 py-1 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isDictating
                      ? 'bg-[#9D4E63] text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {isDictating ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                  <span>{isDictating ? t.voiceListeningLabel : t.cycleQuestionMicButton}</span>
                </button>
              </div>
              <textarea
                id="direct-medical-question"
                rows={3}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={t.directQuestionPlaceholder}
                className="w-full rounded-xl border border-stone-300 bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#9D4E63]/30 focus:border-[#9D4E63]"
              />
            </div>

            {/* Real Voice Note Recording */}
            <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/80 p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={isRecordingAudio ? stopVoiceRecording : startVoiceRecording}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    isRecordingAudio
                      ? 'bg-rose-600 text-white hover:bg-rose-700'
                      : 'bg-[#EBF3F0] text-[#234741] hover:bg-[#DCEBE4]'
                  }`}
                >
                  {isRecordingAudio ? (
                    <>
                      <Square className="w-4 h-4 fill-current" />
                      <span className="tabular-nums">
                        {t.recordVoiceStop.replace('{sec}', String(recordingSeconds))}
                      </span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4 text-[#3D7068]" />
                      <span>{t.recordVoiceStart}</span>
                    </>
                  )}
                </button>

                {audioBase64 && (
                  <button
                    type="button"
                    onClick={() => {
                      setAudioBase64(null);
                      setRecordingSeconds(0);
                    }}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium text-rose-700 hover:bg-rose-50 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.removeVoice}</span>
                  </button>
                )}
              </div>

              {audioBase64 && (
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[#3D7068] tabular-nums">
                    {t.voiceRecordedReady.replace('{sec}', String(recordingSeconds))}
                  </p>
                  <audio controls src={audioBase64} className="w-full h-9" />
                </div>
              )}
            </div>

            {/* Immediate Camera & Gallery Photo Upload for Lab Reports / Medications */}
            <div className="space-y-2">
              <span className="block text-sm font-medium text-stone-800">
                {t.uploadPhotoPrompt}
              </span>
              {!imageBase64 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="min-h-[56px] rounded-2xl border border-stone-300 bg-[#FAF9F7] hover:border-[#9D4E63] hover:bg-[#F7F1F3] transition-colors px-4 py-2.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-stone-900 cursor-pointer"
                  >
                    <Camera className="w-4 h-4 text-[#9D4E63] shrink-0" />
                    <span>{t.takeCameraPhoto}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => galleryInputRef.current?.click()}
                    className="min-h-[56px] rounded-2xl border border-stone-300 bg-[#FAF9F7] hover:border-[#3D7068] hover:bg-[#F4F8F6] transition-colors px-4 py-2.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-stone-900 cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4 text-[#3D7068] shrink-0" />
                    <span>{t.chooseGalleryPhoto}</span>
                  </button>
                </div>
              ) : (
                <div className="rounded-2xl overflow-hidden border border-stone-200 bg-stone-50">
                  <img
                    src={imageBase64}
                    alt="Uploaded medical report or medication"
                    className="w-full max-h-48 object-contain bg-stone-100"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setImageBase64(null);
                      if (galleryInputRef.current) galleryInputRef.current.value = '';
                      if (cameraInputRef.current) cameraInputRef.current.value = '';
                    }}
                    className="w-full min-h-[42px] py-2 px-4 text-xs font-medium text-rose-700 hover:bg-rose-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.removePhoto}</span>
                  </button>
                </div>
              )}
            </div>

            {errorMsg && (
              <p
                className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5"
                role="alert"
              >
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
                <>
                  <Stethoscope className="w-4 h-4" />
                  <span>{t.analyzeButton}</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* 3-STEP SYMPTOM CHECKER MODE */}
        {mode === 'steps' && (
          <>
            {/* 3-Step Interactive Progress Header */}
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-stone-100 rounded-xl">
              {(
                [
                  { num: 1 as const, title: t.step1Title },
                  { num: 2 as const, title: t.step2Title },
                  { num: 3 as const, title: t.step3Title },
                ]
              ).map((item) => {
                const active = step === item.num;
                const completed = step > item.num;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => {
                      setErrorMsg(null);
                      setStep(item.num);
                    }}
                    className={`min-h-[42px] px-2 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      active
                        ? 'bg-white text-stone-900 shadow-sm font-semibold'
                        : completed
                        ? 'text-[#3D7068]'
                        : 'text-stone-500 hover:text-stone-800'
                    }`}
                  >
                    <span className="tabular-nums font-mono">{item.num}.</span>
                    <span className="truncate">{item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Step 1: Primary Symptoms */}
            {step === 1 && (
              <div className="space-y-4">
                <p className="text-sm font-semibold text-stone-900">
                  {t.stepWord} 1 · {t.step1Title}
                </p>

                <div className="flex flex-wrap gap-2">
                  {symptomPresets.map((item) => {
                    const active = selectedSymptoms.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleSymptom(item.id)}
                        className={`min-h-[42px] px-3.5 py-2 rounded-full border text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                          active
                            ? 'bg-[#9D4E63] border-[#9D4E63] text-white'
                            : 'bg-[#FAF9F7] border-stone-200 text-stone-800 hover:border-[#9D4E63]/50'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={handleToggleOther}
                    className={`min-h-[42px] px-3.5 py-2 rounded-full border text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                      showOtherInput || otherSymptom.trim().length > 0
                        ? 'bg-[#F3ECEE] border-[#9D4E63] text-[#9D4E63]'
                        : 'bg-white border-dashed border-stone-300 text-stone-700 hover:border-[#9D4E63]'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.symOtherButton}</span>
                  </button>
                </div>

                {(showOtherInput || otherSymptom.trim().length > 0) && (
                  <div className="space-y-1.5 pt-1">
                    <input
                      ref={otherInputRef}
                      type="text"
                      value={otherSymptom}
                      onChange={(e) => setOtherSymptom(e.target.value)}
                      placeholder={t.symOtherPlaceholder}
                      className="w-full min-h-[44px] rounded-xl border border-[#9D4E63]/40 bg-[#FAF9F7] px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#9D4E63]/30 focus:border-[#9D4E63]"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Duration & Severity */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="space-y-2.5">
                  <p className="text-sm font-semibold text-stone-900">{t.durationLabel}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {durationOptions.map((opt) => {
                      const active = durationKey === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setDurationKey(opt.id)}
                          className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#9D4E63] border-[#9D4E63] text-white'
                              : 'bg-[#FAF9F7] border-stone-200 text-stone-800 hover:border-[#9D4E63]/50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-sm font-semibold text-stone-900">{t.severityLabel}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {severityOptions.map((opt) => {
                      const active = severityKey === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSeverityKey(opt.id)}
                          className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#3D7068] border-[#3D7068] text-white'
                              : 'bg-[#FAF9F7] border-stone-200 text-stone-800 hover:border-[#3D7068]/50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Extra Notes, Voice Recording, Current Medications & Optional Image */}
            {step === 3 && (
              <div className="space-y-4">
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
                      {isDictating ? (
                        <MicOff className="w-3.5 h-3.5" />
                      ) : (
                        <Mic className="w-3.5 h-3.5" />
                      )}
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

                <div className="space-y-1.5">
                  <label htmlFor="scanner-meds" className="block text-sm font-medium text-stone-800">
                    {t.medicationsLabel}
                  </label>
                  <input
                    id="scanner-meds"
                    type="text"
                    value={medications}
                    onChange={(e) => setMedications(e.target.value)}
                    placeholder={t.medicationsPlaceholder}
                    className="w-full min-h-[44px] rounded-xl border border-stone-300 bg-[#FAF9F7] px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#9D4E63]/30 focus:border-[#9D4E63]"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-sm font-medium text-stone-800">
                    {t.optionalPhotoLabel}
                  </span>

                  {!imageBase64 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => cameraInputRef.current?.click()}
                        className="min-h-[56px] rounded-2xl border border-stone-300 bg-[#FAF9F7] hover:border-[#9D4E63] hover:bg-[#F7F1F3] transition-colors px-4 py-2.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-stone-900 cursor-pointer"
                      >
                        <Camera className="w-4 h-4 text-[#9D4E63]" />
                        <span>{t.takeCameraPhoto}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => galleryInputRef.current?.click()}
                        className="min-h-[56px] rounded-2xl border border-stone-300 bg-[#FAF9F7] hover:border-[#3D7068] hover:bg-[#F4F8F6] transition-colors px-4 py-2.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-stone-900 cursor-pointer"
                      >
                        <ImagePlus className="w-4 h-4 text-[#3D7068]" />
                        <span>{t.chooseGalleryPhoto}</span>
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-2xl overflow-hidden border border-stone-200 bg-stone-50">
                      <img
                        src={imageBase64}
                        alt="Uploaded medical report or medication"
                        className="w-full max-h-48 object-contain bg-stone-100"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImageBase64(null);
                          if (galleryInputRef.current) galleryInputRef.current.value = '';
                          if (cameraInputRef.current) cameraInputRef.current.value = '';
                        }}
                        className="w-full min-h-[42px] py-2 px-4 text-xs font-medium text-rose-700 hover:bg-rose-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.removePhoto}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {errorMsg && (
              <p
                className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5"
                role="alert"
              >
                {errorMsg}
              </p>
            )}

            {/* Step Navigation Buttons */}
            <div className="flex items-center justify-between gap-3 pt-1">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setStep((s) => (s === 3 ? 2 : 1));
                  }}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm font-medium hover:bg-stone-50 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <PrevIcon className="w-4 h-4" />
                  <span>{t.prevButton}</span>
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setStep((s) => (s === 1 ? 2 : 3));
                  }}
                  className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#9D4E63] text-white text-sm font-semibold hover:bg-[#873F52] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{t.nextButton}</span>
                  <NextIcon className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#9D4E63] text-white text-sm font-semibold hover:bg-[#873F52] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer"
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
              )}
            </div>
          </>
        )}
      </div>

      {/* Right: 3 Structured AI Output Cards */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 space-y-5">
        {!result ? (
          <div className="min-h-[340px] flex flex-col justify-center space-y-4">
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
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-4">
              <div>
                <p className="text-xs text-[#3D7068] font-medium">{t.savedToast}</p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-stone-900">
                  {result.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleListenResult}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-stone-800 text-xs sm:text-sm font-medium hover:bg-stone-50 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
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
                  onClick={handleResetFlow}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl border border-stone-200 bg-[#FAF9F7] text-stone-700 text-xs sm:text-sm font-medium hover:bg-stone-100 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.newCheckButton}</span>
                </button>
              </div>
            </div>

            {/* Card 1: Why Does This Happen? (Possible Causes) */}
            <div className="rounded-2xl bg-[#FAF9F7] border border-stone-200/80 p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#9D4E63]">
                <Info className="w-4 h-4 shrink-0" />
                <h4 className="text-sm sm:text-base font-semibold text-stone-900">
                  {t.cardCausesTitle}
                </h4>
              </div>
              <p className="text-sm text-stone-700 leading-relaxed">
                {result.possibleCauses}
              </p>
            </div>

            {/* Card 2: Relief & Home Care Tips */}
            <div className="rounded-2xl bg-[#F4F8F6] border border-[#3D7068]/20 p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-[#3D7068]">
                <HeartPulse className="w-4 h-4 shrink-0" />
                <h4 className="text-sm sm:text-base font-semibold text-stone-900">
                  {t.cardRemediesTitle}
                </h4>
              </div>
              <p className="text-sm text-stone-700 leading-relaxed">
                {result.homeRemedies}
              </p>
              {result.homeRemediesTips && result.homeRemediesTips.length > 0 && (
                <ul className="space-y-1.5 text-sm text-stone-700 list-disc ps-5 pt-1">
                  {result.homeRemediesTips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Optional Lab/Medication Breakdown if image or meds provided */}
            {result.keyPoints && result.keyPoints.length > 0 && (
              <div className="space-y-2.5">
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

            {/* Card 3: When to Consult a Doctor? + Medical Disclaimer */}
            <div className="rounded-2xl bg-[#F7F1F3] border border-[#9D4E63]/25 p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-[#9D4E63]">
                <Stethoscope className="w-4 h-4 shrink-0" />
                <h4 className="text-sm sm:text-base font-semibold text-stone-900">
                  {t.cardDoctorTitle}
                </h4>
              </div>
              <p className="text-sm text-stone-800 leading-relaxed">
                {result.whenToSeeDoctor}
              </p>
              {result.warningSigns && result.warningSigns.length > 0 && (
                <ul className="space-y-1.5 text-sm text-stone-800 list-disc ps-5">
                  {result.warningSigns.map((sign, i) => (
                    <li key={i}>{sign}</li>
                  ))}
                </ul>
              )}
              <p className="pt-2 border-t border-[#9D4E63]/15 text-xs text-stone-600 leading-relaxed">
                {result.disclaimer || t.scannerDisclaimerDefault}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
