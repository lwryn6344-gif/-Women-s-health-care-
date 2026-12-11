import React, { useState } from 'react';
import { Mic, MicOff, X } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { getLanguageMeta } from '../i18n/translations';
import type { LanguageCode } from '../services/storage';
import { parseVoiceCommand, type VoiceAction } from '../services/voice';

interface QuickVoiceAssistantProps {
  t: TranslationBundle;
  language: LanguageCode;
  isRtl: boolean;
  onAction: (action: VoiceAction) => void;
}

export const QuickVoiceAssistant: React.FC<QuickVoiceAssistantProps> = ({
  t,
  language,
  isRtl,
  onAction,
}) => {
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const startVoiceCapture = () => {
    setOpen(true);
    setFeedback(null);

    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => any })
        .webkitSpeechRecognition;

    if (!SpeechRec) {
      setFeedback(t.voiceNotSupported);
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = getLanguageMeta(language).bcp47;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setListening(true);
    setTranscript('');

    recognition.onresult = (event: any) => {
      const spoken = event?.results?.[0]?.[0]?.transcript || '';
      setTranscript(spoken);
      setListening(false);
      if (spoken) {
        const action = parseVoiceCommand(spoken);
        setFeedback(t.voiceCommandMatched);
        onAction(action);
      }
    };
    recognition.onerror = () => {
      setListening(false);
    };
    recognition.onend = () => {
      setListening(false);
    };

    try {
      recognition.start();
    } catch {
      setListening(false);
    }
  };

  return (
    <>
      {/* Floating Quick Voice Help Button */}
      <button
        type="button"
        onClick={startVoiceCapture}
        aria-label={t.voiceHelpButton}
        className={`fixed bottom-20 md:bottom-6 z-40 min-h-[48px] px-4 py-3 rounded-full bg-[#9D4E63] text-white shadow-lg hover:bg-[#873F52] active:scale-[0.98] transition-all inline-flex items-center gap-2 cursor-pointer ${
          isRtl ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
        }`}
      >
        {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
          {t.voiceHelpButton}
        </span>
      </button>

      {/* Compact Voice Command Panel */}
      {open && (
        <div
          className={`fixed bottom-36 md:bottom-22 z-40 w-[calc(100vw-2rem)] max-w-sm rounded-2xl bg-white border border-stone-200 p-4 shadow-xl space-y-3 ${
            isRtl ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
          }`}
          role="region"
          aria-label={t.voiceHelpButton}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-stone-900">
              {listening ? t.voiceListeningLabel : t.voiceHelpButton}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="min-h-[36px] min-w-[36px] rounded-lg text-stone-500 hover:bg-stone-100 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed">{t.voicePromptHint}</p>

          {transcript && (
            <div className="rounded-xl bg-[#FAF9F7] border border-stone-200 px-3 py-2 text-xs text-stone-800">
              “{transcript}”
            </div>
          )}

          {feedback && (
            <p className="text-xs font-medium text-[#3D7068]">{feedback}</p>
          )}

          <button
            type="button"
            onClick={startVoiceCapture}
            className="w-full min-h-[42px] rounded-xl bg-[#3D7068] text-white text-xs font-semibold hover:bg-[#315B54] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Mic className="w-4 h-4" />
            <span>{listening ? t.voiceListeningLabel : t.voiceHelpButton}</span>
          </button>
        </div>
      )}
    </>
  );
};
