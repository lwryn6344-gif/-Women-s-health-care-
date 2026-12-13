import type { LanguageCode } from '../services/storage';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  bcp47: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'ar', nativeName: 'العربية', dir: 'rtl', bcp47: 'ar-SA' },
  { code: 'en', nativeName: 'English', dir: 'ltr', bcp47: 'en-US' },
  { code: 'fr', nativeName: 'Français', dir: 'ltr', bcp47: 'fr-FR' },
  { code: 'es', nativeName: 'Español', dir: 'ltr', bcp47: 'es-ES' },
  { code: 'de', nativeName: 'Deutsch', dir: 'ltr', bcp47: 'de-DE' },
  { code: 'tr', nativeName: 'Türkçe', dir: 'ltr', bcp47: 'tr-TR' },
  { code: 'hi', nativeName: 'हिन्दी', dir: 'ltr', bcp47: 'hi-IN' },
  { code: 'zh', nativeName: '中文', dir: 'ltr', bcp47: 'zh-CN' },
  { code: 'ja', nativeName: '日本語', dir: 'ltr', bcp47: 'ja-JP' },
  { code: 'pt', nativeName: 'Português', dir: 'ltr', bcp47: 'pt-BR' },
  { code: 'ur', nativeName: 'اردو', dir: 'rtl', bcp47: 'ur-PK' },
  { code: 'id', nativeName: 'Bahasa Indonesia', dir: 'ltr', bcp47: 'id-ID' },
];

export interface TranslationBundle {
  appName: string;
  privacyBanner: string;
  offlineNoticeBanner: string;
  installApp: string;
  iosInstallTitle: string;
  iosInstallSteps: string;
  close: string;
  lockScreenButton: string;
  navCycle: string;
  navPregnancy: string;
  navScanner: string;
  navOasis: string;
  navHistory: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  cycleTitle: string;
  cycleSubtitle: string;
  lastPeriodLabel: string;
  cycleLengthLabel: string;
  periodDurationLabel: string;
  daysUnit: string;
  nextPeriodLabel: string;
  ovulationDateLabel: string;
  fertileWindowLabel: string;
  daysRemainingLabel: string;
  currentPhaseLabel: string;
  phaseMenstrual: string;
  phaseFollicular: string;
  phaseOvulation: string;
  phaseLuteal: string;
  saveCycleLog: string;
  savedToast: string;
  listenButton: string;
  stopListeningButton: string;
  pregnancyTitle: string;
  pregnancySubtitle: string;
  lmpLabel: string;
  currentWeekLabel: string;
  weekWord: string;
  dayWord: string;
  trimesterLabel: string;
  trimester1: string;
  trimester2: string;
  trimester3: string;
  dueDateLabel: string;
  progressLabel: string;
  weeklyCareTipLabel: string;
  savePregnancyLog: string;
  scannerTitle: string;
  scannerSubtitle: string;
  uploadPhotoPrompt: string;
  takeOrChoosePhoto: string;
  removePhoto: string;
  questionLabel: string;
  questionPlaceholder: string;
  analyzeButton: string;
  analyzingButton: string;
  offlineAiNotice: string;
  scannerSummaryLabel: string;
  scannerKeyPointsLabel: string;
  scannerGuidanceLabel: string;
  scannerQuestionsLabel: string;
  scannerDisclaimerDefault: string;
  oasisTitle: string;
  oasisSubtitle: string;
  inhale: string;
  hold: string;
  exhale: string;
  readyBreath: string;
  startBreathing: string;
  pauseBreathing: string;
  resetBreathing: string;
  cyclesCompleted: string;
  voiceGuidanceToggle: string;
  chimeToggle: string;
  historyTitle: string;
  historySubtitle: string;
  filterAll: string;
  filterCycle: string;
  filterPregnancy: string;
  filterMedical: string;
  clearAllData: string;
  clearConfirmTitle: string;
  clearConfirmBody: string;
  confirmClear: string;
  cancel: string;
  emptyHistory: string;
  deleteEntry: string;
  voiceHelpButton: string;
  voiceListeningLabel: string;
  voicePromptHint: string;
  voiceNotSupported: string;
  voiceCommandMatched: string;
  lockModalTitle: string;
  lockModalSubtitle: string;
  enableLockLabel: string;
  setPinLabel: string;
  pinPlaceholder: string;
  savePinButton: string;
  setupBiometricButton: string;
  biometricReady: string;
  biometricUnsupported: string;
  lockNowButton: string;
  lockedTitle: string;
  lockedSubtitle: string;
  unlockBiometricButton: string;
  enterPinLabel: string;
  unlockButton: string;
  wrongPinError: string;
  disableLockButton: string;
  tipEarly: string;
  tipSecond: string;
  tipThird: string;
  cycleSummarySpeech: string;
  pregnancySummarySpeech: string;
  symptomsSectionTitle: string;
  symptomsSectionSubtitle: string;
  timingPms: string;
  timingDuring: string;
  timingPost: string;
  symptomCramps: string;
  symptomFatigue: string;
  symptomMood: string;
  symptomBloating: string;
  symptomHeadache: string;
  symptomBreast: string;
  symptomBackache: string;
  symptomStress: string;
  symptomNotesLabel: string;
  symptomNotesPlaceholder: string;
  saveSymptomsLog: string;
  stressReliefShortcut: string;
  oasisStressNote: string;
}

const EN: TranslationBundle = {
  appName: "Women's Care",
  privacyBanner: '100% Private Local Storage — Your health logs, dates, and report summaries stay strictly on this device and are never saved on external servers.',
  offlineNoticeBanner: 'Offline Mode — Trackers, History, Calm Oasis, Lock, and Voice Commands remain fully active.',
  installApp: 'Install App',
  iosInstallTitle: 'Install on iPhone or iPad',
  iosInstallSteps: 'Tap the Share button in Safari, then choose Add to Home Screen for instant offline access.',
  close: 'Close',
  lockScreenButton: 'Privacy Lock',
  navCycle: 'Cycle',
  navPregnancy: 'Pregnancy',
  navScanner: 'Lab & Meds',
  navOasis: 'Calm Oasis',
  navHistory: 'My History',
  heroTitle: 'Gentle clarity for your cycle, pregnancy, and peace of mind.',
  heroSubtitle: 'Track dates offline, translate confusing lab reports or medication boxes into calm everyday language, and breathe through stressful moments.',
  heroPrimaryCta: 'Scan Lab or Medication',
  heroSecondaryCta: 'Start Calm Breathing',
  cycleTitle: 'Period & Ovulation Tracker',
  cycleSubtitle: 'Works 100% offline. Adjust your dates to forecast your cycle and fertile window.',
  lastPeriodLabel: 'First Day of Last Period',
  cycleLengthLabel: 'Average Cycle Length',
  periodDurationLabel: 'Period Duration',
  daysUnit: 'days',
  nextPeriodLabel: 'Next Expected Period',
  ovulationDateLabel: 'Estimated Ovulation',
  fertileWindowLabel: 'Fertile Window',
  daysRemainingLabel: 'Days Until Next Period',
  currentPhaseLabel: 'Current Phase',
  phaseMenstrual: 'Menstrual Phase',
  phaseFollicular: 'Follicular Phase',
  phaseOvulation: 'Ovulation Window',
  phaseLuteal: 'Luteal Phase',
  saveCycleLog: 'Save to My History',
  savedToast: 'Saved locally to your Health History.',
  listenButton: 'Listen',
  stopListeningButton: 'Stop Audio',
  pregnancyTitle: 'Pregnancy Care Tracker',
  pregnancySubtitle: 'Follow your weekly journey, trimester milestones, and due date completely offline.',
  lmpLabel: 'Last Menstrual Period (LMP)',
  currentWeekLabel: 'Current Progress',
  weekWord: 'Week',
  dayWord: 'Day',
  trimesterLabel: 'Trimester',
  trimester1: '1st Trimester',
  trimester2: '2nd Trimester',
  trimester3: '3rd Trimester',
  dueDateLabel: 'Estimated Due Date',
  progressLabel: 'Journey Progress',
  weeklyCareTipLabel: 'Weekly Care Note',
  savePregnancyLog: 'Save Milestone to History',
  scannerTitle: 'Medical Report & Medication Simplifier',
  scannerSubtitle: 'Snap a photo of a lab test, medical report, or vitamin/medication box, or ask in any language.',
  uploadPhotoPrompt: 'Upload or Capture Photo',
  takeOrChoosePhoto: 'Choose photo or open camera (JPG, PNG, WebP)',
  removePhoto: 'Remove photo',
  questionLabel: 'Your Question (Optional — Any World Language)',
  questionPlaceholder: 'Example: Is my ferritin result normal? Or what is this vitamin used for?',
  analyzeButton: 'Simplify & Explain',
  analyzingButton: 'Reading carefully...',
  offlineAiNotice: 'You appear to be offline. Cloud AI report analysis needs an internet connection, while your Cycle Tracker, Pregnancy Tracker, History, Calm Oasis, and Lock continue working offline.',
  scannerSummaryLabel: 'Simple Summary',
  scannerKeyPointsLabel: 'Key Details Explained',
  scannerGuidanceLabel: 'General Wellness Notes',
  scannerQuestionsLabel: 'Helpful Questions for Your Doctor',
  scannerDisclaimerDefault: 'This gentle explanation is for educational clarity only. Always confirm lab interpretations and medication dosages with your qualified doctor or pharmacist.',
  oasisTitle: 'Calm Oasis Breathing',
  oasisSubtitle: 'Follow the steady rhythm (4s Inhale · 4s Hold · 4s Exhale) to ease tension immediately.',
  inhale: 'Inhale',
  hold: 'Hold',
  exhale: 'Exhale',
  readyBreath: 'Ready',
  startBreathing: 'Begin Session',
  pauseBreathing: 'Pause',
  resetBreathing: 'Reset',
  cyclesCompleted: 'Breaths completed',
  voiceGuidanceToggle: 'Voice cues',
  chimeToggle: 'Soft chime',
  historyTitle: 'My Health History',
  historySubtitle: 'Permanently stored on your device for personal review or doctor visits — even without internet.',
  filterAll: 'All Records',
  filterCycle: 'Cycle',
  filterPregnancy: 'Pregnancy',
  filterMedical: 'Reports & Meds',
  clearAllData: 'Clear All Data',
  clearConfirmTitle: 'Erase all local health records?',
  clearConfirmBody: 'This permanently deletes all saved cycle dates, pregnancy milestones, medical summaries, and lock settings from this device.',
  confirmClear: 'Yes, Clear Everything',
  cancel: 'Cancel',
  emptyHistory: 'No saved records yet. Save a cycle date, pregnancy milestone, or simplified report to build your private offline log.',
  deleteEntry: 'Remove',
  voiceHelpButton: 'Quick Voice Help',
  voiceListeningLabel: 'Listening... speak naturally',
  voicePromptHint: 'Say "Open pregnancy", "Start breathing", "Show history", or ask any health question.',
  voiceNotSupported: 'Voice recognition is not available in this browser, though Listen audio playback works.',
  voiceCommandMatched: 'Voice command applied',
  lockModalTitle: 'Biometric & PIN Privacy Lock',
  lockModalSubtitle: 'Protect your personal health history with device Fingerprint / FaceID and a 4-digit PIN backup.',
  enableLockLabel: 'Require unlock when opening app',
  setPinLabel: '4-Digit Backup PIN',
  pinPlaceholder: 'Enter 4 digits',
  savePinButton: 'Save PIN & Enable Lock',
  setupBiometricButton: 'Register Fingerprint / FaceID',
  biometricReady: 'Biometric passkey registered on this device.',
  biometricUnsupported: 'Device biometrics unavailable here — your 4-digit PIN works on all devices.',
  lockNowButton: 'Lock App Now',
  lockedTitle: 'Private Sanctuary Locked',
  lockedSubtitle: 'Verify with your Fingerprint / FaceID or 4-digit PIN to view your local health records.',
  unlockBiometricButton: 'Unlock with Fingerprint / FaceID',
  enterPinLabel: 'Or enter 4-digit PIN',
  unlockButton: 'Unlock',
  wrongPinError: 'Incorrect PIN. Please try again.',
  disableLockButton: 'Turn Off Lock',
  tipEarly: 'Focus on gentle hydration, folic acid / prenatal vitamins as advised by your doctor, and unhurried rest as your body builds the foundation.',
  tipSecond: 'Energy often settles in the second trimester. Gentle daily walks, iron-rich nourishing meals, and side-sleeping support comfort.',
  tipThird: 'Keep regular prenatal checkups, elevate your feet when resting, practice calm Oasis breathing, and prepare your hospital bag peacefully.',
  cycleSummarySpeech: 'Your next period is expected on {nextPeriod}, in {days} days. Your estimated ovulation date is {ovulation}.',
  pregnancySummarySpeech: 'You are in week {week}, day {day} of your pregnancy, in the {trimester}. Your estimated due date is {dueDate}.',
  symptomsSectionTitle: 'Pre- & Post-Menstrual Symptoms Log',
  symptomsSectionSubtitle: 'Record how you feel before, during, or after your period to track patterns and reduce stress.',
  timingPms: 'Before Period (PMS)',
  timingDuring: 'During Period',
  timingPost: 'After Period',
  symptomCramps: 'Cramps',
  symptomFatigue: 'Fatigue',
  symptomMood: 'Mood changes',
  symptomBloating: 'Bloating',
  symptomHeadache: 'Headache',
  symptomBreast: 'Tenderness',
  symptomBackache: 'Backache',
  symptomStress: 'Stress / Anxiety',
  symptomNotesLabel: 'Personal Symptom Notes',
  symptomNotesPlaceholder: 'Write any pre-menstrual or post-menstrual symptoms, pain levels, or sleep notes...',
  saveSymptomsLog: 'Save Symptoms to History',
  stressReliefShortcut: 'Ease Stress in Calm Oasis',
  oasisStressNote: 'Slow, rhythmic 4-4-4 breathing signals safety to your nervous system, lowering cortisol and easing physical tension in under two minutes.',
};

const AR: TranslationBundle = {
  appName: 'العناية بالمرأة',
  privacyBanner: 'خصوصية تامة ١٠٠٪ — جميع بياناتك وسجلاتك الصحية وتقاريرك تبقى محفوظة داخل جهازك فقط ولا تُرسل لأي خادم خارجي.',
  offlineNoticeBanner: 'وضع عدم الاتصال — متابعة الدورة، متابعة الحمل، سجل متابعتي، واحة الهدوء، والقفل تعمل بدون إنترنت.',
  installApp: 'تثبيت التطبيق',
  iosInstallTitle: 'التثبيت على الآيفون والآيباد',
  iosInstallSteps: 'اضغطي على زر المشاركة في متصفح سفاري ثم اختاري «إضافة إلى الشاشة الرئيسية» للعمل بدون إنترنت.',
  close: 'إغلاق',
  lockScreenButton: 'قفل الخصوصية',
  navCycle: 'الدورة',
  navPregnancy: 'الحمل',
  navScanner: 'التحاليل والأدوية',
  navOasis: 'واحة الهدوء',
  navHistory: 'سجل متابعتي',
  heroTitle: 'طمأنينة ووضوح لمتابعة دورتكِ وحملكِ وصحتكِ اليومية.',
  heroSubtitle: 'تابعي مواعيدكِ بدون إنترنت، وبسّطي نتائج التحاليل وعلب الأدوية بلغة مطمئنة وواضحة، وتنفسي بهدوء في لحظات التوتر.',
  heroPrimaryCta: 'فحص تحليل أو دواء',
  heroSecondaryCta: 'بدء تنفس واحة الهدوء',
  cycleTitle: 'متابعة الدورة والتبويض',
  cycleSubtitle: 'يعمل ١٠٠٪ بدون إنترنت. حدّدي تاريخ آخر دورة وطولها لحساب المواعيد بدقة.',
  lastPeriodLabel: 'تاريخ أول يوم لآخر دورة',
  cycleLengthLabel: 'متوسط طول الدورة',
  periodDurationLabel: 'مدة الحيض',
  daysUnit: 'يوم',
  nextPeriodLabel: 'موعد الدورة القادمة المتوقع',
  ovulationDateLabel: 'يوم التبويض المتوقع',
  fertileWindowLabel: 'فترة الخصوبة',
  daysRemainingLabel: 'الأيام المتبقية للدورة',
  currentPhaseLabel: 'المرحلة الحالية',
  phaseMenstrual: 'مرحلة الحيض',
  phaseFollicular: 'المرحلة الجريبية',
  phaseOvulation: 'فترة التبويض',
  phaseLuteal: 'المرحلة الأصفرية',
  saveCycleLog: 'حفظ في سجل متابعتي',
  savedToast: 'تم الحفظ في ذاكرة جهازك المحلية.',
  listenButton: 'استماع',
  stopListeningButton: 'إيقاف الصوت',
  pregnancyTitle: 'متابعة الحمل',
  pregnancySubtitle: 'تابعي أسبوع الحمل الحالي، الثلث، وموعد الولادة المتوقع مع نصائح أسبوعية بدون إنترنت.',
  lmpLabel: 'أول يوم لآخر دورة شهرية (LMP)',
  currentWeekLabel: 'التقدم الحالي',
  weekWord: 'الأسبوع',
  dayWord: 'اليوم',
  trimesterLabel: 'المرحلة',
  trimester1: 'الثلث الأول',
  trimester2: 'الثلث الثاني',
  trimester3: 'الثلث الثالث',
  dueDateLabel: 'موعد الولادة المتوقع',
  progressLabel: 'نسبة التقدم',
  weeklyCareTipLabel: 'نصيحة العناية الأسبوعية',
  savePregnancyLog: 'حفظ التقدم في سجل متابعتي',
  scannerTitle: 'قارئ ومبسّط التحاليل والأدوية',
  scannerSubtitle: 'صوّري نتيجة تحليل طبي، تقريراً، أو علبة دواء وفيتامين، أو اسألي بصوتكِ أو كتابتكِ بأي لغة.',
  uploadPhotoPrompt: 'التقاط أو رفع صورة',
  takeOrChoosePhoto: 'اختاري صورة أو افتحي الكاميرا (JPG, PNG, WebP)',
  removePhoto: 'إزالة الصورة',
  questionLabel: 'سؤالكِ (اختياري — بأي لغة في العالم)',
  questionPlaceholder: 'مثال: هل نسبة الحديد طبيعية؟ أو ما فائدة هذا الدواء؟',
  analyzeButton: 'تبسيط وشرح النتيجة',
  analyzingButton: 'جارٍ القراءة بعناية...',
  offlineAiNotice: 'أنتِ حالياً بدون اتصال بالإنترنت. تحليل الصور والأسئلة عبر الذكاء الاصطناعي يحتاج إلى إنترنت، بينما متابعة الدورة والحمل وسجل متابعتي والتنفس والقفل تعمل جميعها بدون إنترنت.',
  scannerSummaryLabel: 'الملخص المبسط والمطمئن',
  scannerKeyPointsLabel: 'تفاصيل مبسطة',
  scannerGuidanceLabel: 'إرشادات عامة آمنة',
  scannerQuestionsLabel: 'أسئلة مفيدة لطبيبكِ',
  scannerDisclaimerDefault: 'هذا الشرح المبسط للتوضيح التثقيفي فقط، ويُرجى دائماً مراجعة طبيبكِ أو الصيدلي لتأكيد النتائج والجرعات المناسبة لحالتكِ.',
  oasisTitle: 'واحة الهدوء للتنفس',
  oasisSubtitle: 'اتّبعي الإيقاع الهادئ (٤ ثوانٍ شهيق · ٤ ثوانٍ حبس · ٤ ثوانٍ زفير) لتخفيف القلق والتوتر فوراً.',
  inhale: 'شهيق',
  hold: 'حبس',
  exhale: 'زفير',
  readyBreath: 'استعدي',
  startBreathing: 'بدء الجلسة',
  pauseBreathing: 'إيقاف مؤقت',
  resetBreathing: 'إعادة',
  cyclesCompleted: 'دورات تنفس مكتملة',
  voiceGuidanceToggle: 'توجيه صوتي',
  chimeToggle: 'نغمة هادئة',
  historyTitle: 'سجل متابعتي الصحي',
  historySubtitle: 'محفوظ بشكل دائم على هاتفكِ فقط لمراجعته في أي وقت أو عرضه على طبيبكِ حتى بدون إنترنت.',
  filterAll: 'الكل',
  filterCycle: 'الدورة',
  filterPregnancy: 'الحمل',
  filterMedical: 'التحاليل والأدوية',
  clearAllData: 'مسح البيانات',
  clearConfirmTitle: 'هل تريدين مسح جميع البيانات المحلية؟',
  clearConfirmBody: 'سيتم حذف جميع تواريخ الدورات، ومراحل الحمل، وملخصات التحاليل، وإعدادات القفل نهائياً من هذا الجهاز.',
  confirmClear: 'نعم، امسح الكل',
  cancel: 'إلغاء',
  emptyHistory: 'لا توجد سجلات محفوظة بعد. احفظي موعد دورة أو أسبوع حمل أو ملخص تحليل لبناء سجلكِ الصحي الخاص.',
  deleteEntry: 'حذف',
  voiceHelpButton: 'المساعدة الصوتية السريعة',
  voiceListeningLabel: 'أستمع إليكِ... تحدثي بهدوء',
  voicePromptHint: 'قولي «متابعة الحمل»، «بدء التنفس»، «سجل متابعتي»، أو اطرحي أي سؤال طبي.',
  voiceNotSupported: 'التعرف الصوتي غير مدعوم في هذا المتصفح، ولكن زر الاستماع الصوتي يعمل.',
  voiceCommandMatched: 'تم تنفيذ الأمر الصوتي',
  lockModalTitle: 'قفل البصمة والرمز السري',
  lockModalSubtitle: 'احمي سجلكِ الصحي ببصمة الإصبع أو الوجه (WebAuthn) مع رمز سري احتياطي من ٤ أرقام.',
  enableLockLabel: 'تفعيل القفل عند فتح التطبيق',
  setPinLabel: 'الرمز السري الاحتياطي (٤ أرقام)',
  pinPlaceholder: 'أدخلي ٤ أرقام',
  savePinButton: 'حفظ الرمز وتفعيل القفل',
  setupBiometricButton: 'تسجيل البصمة / الوجه',
  biometricReady: 'تم تسجيل البصمة الحيوية على هذا الجهاز.',
  biometricUnsupported: 'البصمة غير متاحة على هذا الجهاز حالياً — الرمز السري يعمل على جميع الأجهزة.',
  lockNowButton: 'قفل التطبيق الآن',
  lockedTitle: 'مساحتكِ الخاصة مقفلة',
  lockedSubtitle: 'استخدمي بصمة الإصبع / الوجه أو أدخلي الرمز السري المكون من ٤ أرقام.',
  unlockBiometricButton: 'فتح بالبصمة / الوجه',
  enterPinLabel: 'أو أدخلي الرمز السري',
  unlockButton: 'فتح التطبيق',
  wrongPinError: 'الرمز السري غير صحيح. حاولي مجدداً.',
  disableLockButton: 'إلغاء القفل',
  tipEarly: 'احرصي على شرب الماء بكثرة، وتناول حمض الفوليك والفيتامينات التي يصفها طبيبكِ، وأخذ قسط كافٍ من الراحة الهادئة.',
  tipSecond: 'غالباً ما تتحسن الطاقة في الثلث الثاني. المشي اللطيف والوجبات الغنية بالحديد والنوم على الجانب تدعم راحتكِ.',
  tipThird: 'التزمي بزيارات المتابعة الدورية، وارفعي قدميكِ عند الراحة، ومارسي تنفس واحة الهدوء، وجهّزي حقيبة الولادة بهدوء.',
  cycleSummarySpeech: 'موعد دورتكِ القادمة المتوقع هو {nextPeriod}، بعد {days} يوماً. يوم التبويض المتوقع هو {ovulation}.',
  pregnancySummarySpeech: 'أنتِ الآن في الأسبوع {week} واليوم {day} من الحمل، في {trimester}. موعد الولادة المتوقع هو {dueDate}.',
  symptomsSectionTitle: 'سجل أعراض ما قبل الدورة وما بعدها',
  symptomsSectionSubtitle: 'دوّني مشاعركِ وأعراضكِ قبل الدورة الشهرية أو أثناءها أو بعدها لمتابعة صحتكِ وتخفيف التوتر.',
  timingPms: 'ما قبل الدورة (PMS)',
  timingDuring: 'أثناء الدورة',
  timingPost: 'ما بعد الدورة',
  symptomCramps: 'تقلصات',
  symptomFatigue: 'إرهاق وتعب',
  symptomMood: 'تقلب المزاج',
  symptomBloating: 'انتفاخ',
  symptomHeadache: 'صداع',
  symptomBreast: 'ألم الثدي',
  symptomBackache: 'ألم الظهر',
  symptomStress: 'ضغط نفسي / قلق',
  symptomNotesLabel: 'ملاحظات الأعراض الشخصية',
  symptomNotesPlaceholder: 'اكتبي أعراض ما قبل الدورة أو ما بعدها، أو مستوى الألم والنوم...',
  saveSymptomsLog: 'حفظ الأعراض في سجل متابعتي',
  stressReliefShortcut: 'تقليل الضغط النفسي (واحة الهدوء)',
  oasisStressNote: 'التنفس المنتظم (٤-٤-٤) يرسل إشارة أمان للجهاز العصبي، مما يهدئ القلق ويخفف التوتر النفسي والجسدي خلال دقائق.',
};

const FR: Partial<TranslationBundle> = {
  appName: 'Santé Femme',
  privacyBanner: '100% Privé et Local — Vos données de santé, dates et résumés restent uniquement sur cet appareil et ne sont jamais stockés sur un serveur.',
  offlineNoticeBanner: 'Mode Hors Ligne — Suivi de cycle, grossesse, historique, Oasis Calme et verrouillage restent disponibles.',
  installApp: "Installer l'app",
  lockScreenButton: 'Verrouillage',
  navCycle: 'Cycle',
  navPregnancy: 'Grossesse',
  navScanner: 'Analyses & Méd.',
  navOasis: 'Oasis Calme',
  navHistory: 'Mon Historique',
  heroTitle: 'Clarté et sérénité pour votre cycle, votre grossesse et votre bien-être.',
  heroSubtitle: 'Suivez vos dates hors ligne, simplifiez vos bilans ou médicaments et respirez calmement à tout moment.',
  heroPrimaryCta: 'Analyser un document',
  heroSecondaryCta: 'Respiration Calme',
  cycleTitle: 'Suivi du Cycle & Ovulation',
  lastPeriodLabel: 'Premier jour des dernières règles',
  cycleLengthLabel: 'Durée du cycle',
  periodDurationLabel: 'Durée des règles',
  daysUnit: 'jours',
  nextPeriodLabel: 'Prochaines règles prévues',
  ovulationDateLabel: 'Ovulation estimée',
  fertileWindowLabel: 'Fenêtre fertile',
  daysRemainingLabel: 'Jours restants',
  saveCycleLog: "Enregistrer dans l'historique",
  listenButton: 'Écouter',
  stopListeningButton: 'Arrêter',
  pregnancyTitle: 'Suivi de Grossesse',
  lmpLabel: 'Dernières règles (LMP)',
  weekWord: 'Semaine',
  dayWord: 'Jour',
  trimester1: '1er Trimestre',
  trimester2: '2e Trimestre',
  trimester3: '3e Trimestre',
  dueDateLabel: "Date d'accouchement prévue",
  scannerTitle: 'Analyseur Médical & Médicaments',
  analyzeButton: 'Simplifier et expliquer',
  oasisTitle: 'Oasis Calme — Respiration',
  inhale: 'Inspirer',
  hold: 'Retenir',
  exhale: 'Expirer',
  startBreathing: 'Commencer',
  pauseBreathing: 'Pause',
  historyTitle: 'Mon Historique de Santé',
  clearAllData: 'Effacer les données',
  voiceHelpButton: 'Aide Vocale Rapide',
  symptomsSectionTitle: 'Journal des symptômes pré et post-menstruels',
  timingPms: 'Avant les règles (SPM)',
  timingDuring: 'Pendant les règles',
  timingPost: 'Après les règles',
  saveSymptomsLog: 'Enregistrer les symptômes',
  stressReliefShortcut: 'Apaiser le stress (Oasis Calme)',
};

const ES: Partial<TranslationBundle> = {
  appName: 'Cuidado Femenino',
  privacyBanner: '100% Privado y Local — Tus datos de salud, fechas y resúmenes permanecen solo en este dispositivo, nunca en servidores externos.',
  offlineNoticeBanner: 'Modo Sin Conexión — Seguimiento, Embarazo, Historial, Oasis de Calma y Bloqueo siguen funcionando.',
  installApp: 'Instalar App',
  lockScreenButton: 'Bloqueo',
  navCycle: 'Ciclo',
  navPregnancy: 'Embarazo',
  navScanner: 'Análisis y Med.',
  navOasis: 'Oasis Calma',
  navHistory: 'Mi Historial',
  heroTitle: 'Claridad y calma para tu ciclo, embarazo y tranquilidad diaria.',
  heroSubtitle: 'Registra tus fechas sin conexión, traduce informes médicos o medicamentos a un lenguaje sencillo y respira con serenidad.',
  heroPrimaryCta: 'Escanear Informe o Medicina',
  heroSecondaryCta: 'Iniciar Respiración',
  cycleTitle: 'Seguimiento de Ciclo y Ovulación',
  lastPeriodLabel: 'Primer día del último período',
  cycleLengthLabel: 'Duración del ciclo',
  daysUnit: 'días',
  nextPeriodLabel: 'Próximo período esperado',
  ovulationDateLabel: 'Ovulación estimada',
  fertileWindowLabel: 'Ventana fértil',
  saveCycleLog: 'Guardar en Mi Historial',
  listenButton: 'Escuchar',
  stopListeningButton: 'Detener',
  pregnancyTitle: 'Seguimiento del Embarazo',
  weekWord: 'Semana',
  dayWord: 'Día',
  trimester1: '1.er Trimestre',
  trimester2: '2.º Trimestre',
  trimester3: '3.er Trimestre',
  dueDateLabel: 'Fecha probable de parto',
  scannerTitle: 'Escáner de Análisis y Medicamentos',
  analyzeButton: 'Simplificar y Explicar',
  oasisTitle: 'Oasis de Calma',
  inhale: 'Inhalar',
  hold: 'Mantener',
  exhale: 'Exhalar',
  startBreathing: 'Iniciar',
  pauseBreathing: 'Pausa',
  historyTitle: 'Mi Historial de Salud',
  clearAllData: 'Borrar Todos los Datos',
  voiceHelpButton: 'Ayuda por Voz Rápida',
  symptomsSectionTitle: 'Registro de síntomas pre y postmenstruales',
  timingPms: 'Antes del período (SPM)',
  timingDuring: 'Durante el período',
  timingPost: 'Después del período',
  saveSymptomsLog: 'Guardar síntomas',
  stressReliefShortcut: 'Reducir estrés en Oasis Calma',
};

const DE: Partial<TranslationBundle> = {
  appName: 'Frauengesundheit',
  privacyBanner: '100% Lokal & Privat — Alle Gesundheitsdaten bleiben ausschließlich auf diesem Gerät und werden nicht auf externen Servern gespeichert.',
  navCycle: 'Zyklus',
  navPregnancy: 'Schwangerschaft',
  navScanner: 'Befunde & Med.',
  navOasis: 'Ruhe-Oase',
  navHistory: 'Mein Verlauf',
  cycleTitle: 'Zyklus- & Eisprung-Tracker',
  pregnancyTitle: 'Schwangerschafts-Tracker',
  scannerTitle: 'Befund- & Medikamenten-Helfer',
  oasisTitle: 'Ruhe-Oase Atemübung',
  inhale: 'Einatmen',
  hold: 'Halten',
  exhale: 'Ausatmen',
  historyTitle: 'Mein Gesundheitsverlauf',
  clearAllData: 'Alle Daten löschen',
  listenButton: 'Anhören',
  voiceHelpButton: 'Schnelle Sprachhilfe',
};

const TR: Partial<TranslationBundle> = {
  appName: 'Kadın Sağlığı',
  privacyBanner: '%100 Yerel Gizlilik — Tüm sağlık verileriniz yalnızca bu cihazda saklanır, asla harici sunuculara kaydedilmez.',
  navCycle: 'Döngü',
  navPregnancy: 'Gebelik',
  navScanner: 'Tahlil & İlaç',
  navOasis: 'Sakin Vaha',
  navHistory: 'Geçmişim',
  cycleTitle: 'Adet ve Yumurtlama Takibi',
  pregnancyTitle: 'Gebelik Takibi',
  scannerTitle: 'Tahlil ve İlaç Açıklayıcı',
  oasisTitle: 'Sakin Vaha Nefes Egzersizi',
  inhale: 'Nefes Al',
  hold: 'Tut',
  exhale: 'Nefes Ver',
  historyTitle: 'Sağlık Geçmişim',
  clearAllData: 'Tüm Verileri Sil',
  listenButton: 'Dinle',
  voiceHelpButton: 'Hızlı Sesli Yardım',
};

const HI: Partial<TranslationBundle> = {
  appName: 'महिला स्वास्थ्य',
  privacyBanner: '100% निजी और लोकल — आपका सभी स्वास्थ्य डेटा केवल आपके डिवाइस में सुरक्षित रहता है, किसी बाहरी सर्वर पर नहीं भेजा जाता।',
  navCycle: 'मासिक चक्र',
  navPregnancy: 'गर्भावस्था',
  navScanner: 'रिपोर्ट व दवा',
  navOasis: 'शांत श्वास',
  navHistory: 'मेरा इतिहास',
  inhale: 'सांस लें',
  hold: 'रोकें',
  exhale: 'छोड़ें',
  clearAllData: 'सभी डेटा मिटाएं',
  listenButton: 'सुनें',
  voiceHelpButton: 'त्वरित वॉइस सहायता',
};

const ZH: Partial<TranslationBundle> = {
  appName: '女性健康关怀',
  privacyBanner: '100% 本地隐私存储 — 您的所有健康记录、日期和报告摘要仅保存在本设备中，绝不上传至外部服务器。',
  navCycle: '经期',
  navPregnancy: '孕期',
  navScanner: '化验与用药',
  navOasis: '静心呼吸',
  navHistory: '健康档案',
  inhale: '吸气',
  hold: '屏息',
  exhale: '呼气',
  clearAllData: '清除所有数据',
  listenButton: '朗读',
  voiceHelpButton: '快速语音助手',
};

const JA: Partial<TranslationBundle> = {
  appName: 'ウィメンズケア',
  privacyBanner: '100%ローカル保護 — 健康記録や検査の要約はこの端末内にのみ保存され、外部サーバーに保存されることはありません。',
  navCycle: '生理周期',
  navPregnancy: '妊娠ケア',
  navScanner: '検査・お薬',
  navOasis: '静かな呼吸',
  navHistory: '健康履歴',
  inhale: '吸う',
  hold: '止める',
  exhale: '吐く',
  clearAllData: '全データを削除',
  listenButton: '音声で聴く',
  voiceHelpButton: '音声アシスタント',
};

const PT: Partial<TranslationBundle> = {
  appName: 'Cuidado Feminino',
  privacyBanner: '100% Privado e Local — Seus registros de saúde permanecem exclusivamente neste dispositivo.',
  navCycle: 'Ciclo',
  navPregnancy: 'Gravidez',
  navScanner: 'Exames & Meds',
  navOasis: 'Oásis Calmo',
  navHistory: 'Meu Histórico',
  inhale: 'Inspirar',
  hold: 'Segurar',
  exhale: 'Expirar',
  clearAllData: 'Limpar Tudo',
  listenButton: 'Ouvir',
  voiceHelpButton: 'Ajuda por Voz',
};

const UR: Partial<TranslationBundle> = {
  appName: 'خواتین کی صحت',
  privacyBanner: '١٠٠٪ نجی اور مقامی — آپ کا تمام صحت کا ریکارڈ صرف آپ کے فون میں محفوظ رہتا ہے اور کسی بیرونی سرور پر نہیں بھیجا جاتا۔',
  navCycle: 'ماہواری',
  navPregnancy: 'حمل کی دیکھ بھال',
  navScanner: 'ٹیسٹ اور دوائیں',
  navOasis: 'پرسکون سانس',
  navHistory: 'میرا ریکارڈ',
  inhale: 'سانس لیں',
  hold: 'روکیں',
  exhale: 'چھوڑیں',
  clearAllData: 'تمام ڈیٹا صاف کریں',
  listenButton: 'سنیں',
  voiceHelpButton: 'فوری صوتی مدد',
};

const ID: Partial<TranslationBundle> = {
  appName: 'Kesehatan Wanita',
  privacyBanner: '100% Privasi Lokal — Semua catatan kesehatan Anda disimpan hanya di perangkat ini dan tidak pernah dikirim ke server eksternal.',
  navCycle: 'Siklus',
  navPregnancy: 'Kehamilan',
  navScanner: 'Lab & Obat',
  navOasis: 'Oasis Tenang',
  navHistory: 'Riwayat Saya',
  inhale: 'Tarik Napas',
  hold: 'Tahan',
  exhale: 'Hembuskan',
  clearAllData: 'Hapus Semua Data',
  listenButton: 'Dengarkan',
  voiceHelpButton: 'Bantuan Suara Cepat',
};

const OVERRIDES: Record<LanguageCode, Partial<TranslationBundle>> = {
  en: EN,
  ar: AR,
  fr: FR,
  es: ES,
  de: DE,
  tr: TR,
  hi: HI,
  zh: ZH,
  ja: JA,
  pt: PT,
  ur: UR,
  id: ID,
};

export function getTranslation(code: LanguageCode): TranslationBundle {
  return { ...EN, ...(OVERRIDES[code] || {}) };
}

export function getLanguageMeta(code: LanguageCode): LanguageOption {
  return LANGUAGES.find((l) => l.code === code) || LANGUAGES[1];
}
