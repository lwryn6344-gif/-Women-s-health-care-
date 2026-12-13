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
  navNutrition: string;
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
  stepWord: string;
  step1Title: string;
  step2Title: string;
  step3Title: string;
  nextButton: string;
  prevButton: string;
  symLethargy: string;
  symHeadache: string;
  symPeriodPain: string;
  symAbdominalPain: string;
  symNausea: string;
  symDizziness: string;
  symOtherButton: string;
  symOtherPlaceholder: string;
  durationLabel: string;
  durToday: string;
  durDays: string;
  durWeek: string;
  severityLabel: string;
  sevMild: string;
  sevModerate: string;
  sevSevere: string;
  medicationsLabel: string;
  medicationsPlaceholder: string;
  optionalPhotoLabel: string;
  stepValidationError: string;
  cardCausesTitle: string;
  cardRemediesTitle: string;
  cardDoctorTitle: string;
  showDetails: string;
  hideDetails: string;
  selectedSymptomsLabel: string;
  newCheckButton: string;
  medicalReasonTitle: string;
  reasonCramps: string;
  reasonFatigue: string;
  reasonMood: string;
  reasonBloating: string;
  reasonHeadache: string;
  reasonBreast: string;
  reasonBackache: string;
  reasonStress: string;
  reasonDefaultPms: string;
  reasonDefaultPost: string;
  delaySectionTitle: string;
  delayDaysNotice: string;
  delayCausesTitle: string;
  delayCausesBody: string;
  delaySymptomsTitle: string;
  delaySymptomsBody: string;
  delayDoctorTitle: string;
  delayDoctorBody: string;
  pregSymptomsTitle: string;
  pregTrimester1Symptoms: string;
  pregTrimester2Symptoms: string;
  pregTrimester3Symptoms: string;
  pregDoctorTitle: string;
  pregDoctorBody: string;
  pregDayCounterLabel: string;
  pregNutritionTitle: string;
  pregNutritionBody1: string;
  pregNutritionBody2: string;
  pregNutritionBody3: string;
  pregWahamTitle: string;
  pregWahamBody: string;
  cycleNutritionTitle: string;
  cyclePhaseTipMenstrual: string;
  cyclePhaseTipFollicular: string;
  cyclePhaseTipOvulation: string;
  cyclePhaseTipLuteal: string;
  askMedicalDirectButton: string;
  askMedicalDirectLoading: string;
  askMedicalDirectHint: string;
  cycleQuestionMicButton: string;
  scannerModeDirect: string;
  scannerModeSteps: string;
  directTopicLabel: string;
  topicCycle: string;
  topicPregnancy: string;
  topicLab: string;
  directQuestionPlaceholder: string;
  recordVoiceStart: string;
  recordVoiceStop: string;
  voiceRecordedReady: string;
  removeVoice: string;
  micPermissionError: string;
  takeCameraPhoto: string;
  chooseGalleryPhoto: string;
  pregDirectQuestionTitle: string;
  pregDirectQuestionHint: string;
  pregDirectQuestionPlaceholder: string;
  nutritionTitle: string;
  nutritionSubtitle: string;
  nutritionModeCycle: string;
  nutritionModePregnancy: string;
  nutritionEatTitle: string;
  nutritionAvoidTitle: string;
  nutritionCycleEatMenstrual: string;
  nutritionCycleLimitMenstrual: string;
  nutritionCycleEatPms: string;
  nutritionCycleLimitPms: string;
  nutritionCycleEatPost: string;
  nutritionCycleLimitPost: string;
  nutritionPregAvoidBody: string;
  nutritionSaveLog: string;
  nutritionAskTitle: string;
  nutritionAskPlaceholder: string;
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
  navNutrition: 'Nutrition',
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
  stepWord: 'Step',
  step1Title: 'Main Symptoms',
  step2Title: 'Duration & Severity',
  step3Title: 'Notes & Optional Photo',
  nextButton: 'Next',
  prevButton: 'Previous',
  symLethargy: 'Fatigue & Lethargy',
  symHeadache: 'Headache',
  symPeriodPain: 'Period Pain',
  symAbdominalPain: 'Abdominal Pain',
  symNausea: 'Nausea',
  symDizziness: 'Dizziness',
  symOtherButton: 'Other Symptoms',
  symOtherPlaceholder: 'Describe any other symptom in your own words...',
  durationLabel: 'How long has this lasted?',
  durToday: 'Since today',
  durDays: 'A few days',
  durWeek: 'Over a week',
  severityLabel: 'How strong is it?',
  sevMild: 'Mild',
  sevModerate: 'Moderate',
  sevSevere: 'Severe',
  medicationsLabel: 'Current Medications or Vitamins (Optional)',
  medicationsPlaceholder: 'Example: Iron supplement, Ibuprofen, Prenatal vitamin...',
  optionalPhotoLabel: 'Optional: Lab Test, Report, or Medication Photo',
  stepValidationError: 'Please select or write at least one symptom, note, or upload a photo.',
  cardCausesTitle: 'Why Does This Happen? (Possible Causes)',
  cardRemediesTitle: 'Relief & Home Care Tips',
  cardDoctorTitle: 'When to Consult a Doctor?',
  showDetails: 'Show Details',
  hideDetails: 'Hide Details',
  selectedSymptomsLabel: 'Symptoms',
  newCheckButton: 'New Check',
  medicalReasonTitle: 'Medical & Physiological Reason',
  reasonCramps: 'Before and during your period, the uterine lining releases natural hormone-like compounds called prostaglandins. Prostaglandins trigger smooth muscle contractions in the uterus to shed its lining, temporarily reducing blood flow and oxygen to the muscle—which causes lower abdominal cramping and can also stimulate nearby bowel muscles.',
  reasonFatigue: 'A rapid drop in estrogen and progesterone just before menstruation—combined with potential iron loss during bleeding and shifts in sleep architecture—lowers cellular energy and causes physical fatigue.',
  reasonMood: 'Declining estrogen before your period temporarily reduces brain serotonin (a key mood-stabilizing neurotransmitter), while progesterone fluctuations affect calming GABA receptors, leading to heightened sensitivity or mood swings.',
  reasonBloating: 'Progesterone slows intestinal motility before menstruation, while estrogen shifts increase kidney sodium and water retention—resulting in a feeling of fullness, gas, or mild abdominal swelling.',
  reasonHeadache: 'Hormonal headaches (menstrual migraines) are commonly triggered by the sharp natural drop in estrogen right before your period begins, which affects blood vessel dilation and pain signaling in the brain.',
  reasonBreast: 'Rising progesterone in the second half of the cycle causes mammary ducts and lobules to swell slightly and retain fluid, creating temporary fullness or tenderness that eases once bleeding begins.',
  reasonBackache: 'Uterine contractions driven by prostaglandins radiate along shared pelvic nerve pathways to the lower lumbar spine and pelvic ligaments, causing dull lower back discomfort.',
  reasonStress: 'Progesterone withdrawal in the late luteal phase lowers calming neurosteroid (allopregnanolone) support on GABA receptors, making the nervous system react more strongly to everyday stress.',
  reasonDefaultPms: 'In the days before menstruation, progesterone and estrogen drop sharply while prostaglandins rise—explaining lower belly discomfort, bloating, tenderness, and mood sensitivity.',
  reasonDefaultPost: 'After menstruation ends, estrogen gradually rises to rebuild the uterine lining; mild lingering fatigue or dryness can reflect recent blood/iron loss or normal hormonal rebalancing.',
  delaySectionTitle: 'Delayed Period: Medical Reasons & When to See a Doctor',
  delayDaysNotice: 'Based on your entered date, your period is {days} days past your {cycle}-day cycle.',
  delayCausesTitle: 'Why Does a Period Get Delayed?',
  delayCausesBody: 'A delay happens when ovulation shifts later than usual or is temporarily paused. Common medical causes include early pregnancy, high psychological stress (cortisol suppressing GnRH/ovulation), thyroid imbalances, polycystic ovary syndrome (PCOS), sudden weight or sleep shifts, or breastfeeding/prolactin.',
  delaySymptomsTitle: 'Common Delay Symptoms',
  delaySymptomsBody: 'You may feel mild pelvic heaviness, breast tenderness, bloating, or light cramping without bleeding due to prolonged progesterone exposure before flow begins.',
  delayDoctorTitle: 'Does It Need a Doctor Visit?',
  delayDoctorBody: 'A 2 to 7 day variation can be normal. Consult a doctor if your period is more than 7–10 days late (take a pregnancy test first), if you miss 2–3 cycles, or immediately if delay comes with severe one-sided pain, fever, dizziness, or unusual bleeding.',
  pregSymptomsTitle: 'Expected Symptoms & Medical Reason',
  pregTrimester1Symptoms: 'Weeks 1–13: Rising hCG and progesterone commonly cause morning nausea, fatigue, frequent urination, and breast fullness as blood flow increases and digestion slows.',
  pregTrimester2Symptoms: 'Weeks 14–27: Rapid uterine expansion stretches pelvic round ligaments (brief side twinges), while higher blood volume can cause mild nasal congestion or occasional dizziness.',
  pregTrimester3Symptoms: 'Weeks 28–40: The baby’s weight presses on the bladder, stomach, and lower back—causing heartburn, pelvic heaviness, ankle swelling, and mild irregular Braxton Hicks tightenings.',
  pregDoctorTitle: 'When to Contact Your Doctor Immediately',
  pregDoctorBody: 'Seek prompt medical care for any vaginal bleeding, severe or persistent abdominal pain, inability to keep fluids down, fever, severe headache with blurred vision or sudden face/hand swelling, leaking amniotic fluid, or noticeably reduced baby movements in the 3rd trimester.',
  pregDayCounterLabel: 'Day {day} of 280',
  pregNutritionTitle: 'Nutrition, Health & Morning Sickness Care',
  pregNutritionBody1: 'Trimester 1 Nutrition & Health: Prioritize folic acid (leafy greens, lentils, prescribed folate), Vitamin B6, small protein-rich snacks, and 8–10 cups of water daily. Avoid unpasteurized dairy, raw fish, and excess caffeine.',
  pregNutritionBody2: 'Trimester 2 Nutrition & Health: Focus on iron-rich foods (lean meat, spinach, dates, lentils paired with Vitamin C for absorption), calcium (yogurt, milk, sesame), dietary fiber for digestion, and 20–30 minutes of gentle walking.',
  pregNutritionBody3: 'Trimester 3 Nutrition & Health: Choose small frequent meals to prevent heartburn, include omega-3 (cooked salmon, walnuts) and calcium/protein for baby’s growth, rest on your left side, and stay steadily hydrated.',
  pregWahamTitle: 'Morning Sickness & Cravings (Or No Morning Sickness)',
  pregWahamBody: 'To ease nausea or food aversions: eat a couple of dry crackers before getting out of bed, have 5–6 small bland meals instead of large ones, sip ginger or lemon water between meals, and favor cool foods with milder aromas. If you have little or no morning sickness, that is also completely normal in many healthy pregnancies—rely on your scheduled checkups.',
  cycleNutritionTitle: 'Health & Nutrition Tips for Today’s Cycle Phase',
  cyclePhaseTipMenstrual: 'Menstrual Days: Replenish lost iron with lean protein, spinach, lentils, or beets paired with Vitamin C (citrus/bell pepper). Warm herbal teas (chamomile, ginger, cinnamon), a warm heating pad, and steady hydration ease uterine cramps.',
  cyclePhaseTipFollicular: 'Follicular Days: Rising estrogen boosts energy—focus on balanced protein, colorful vegetables, fermented foods, and light-to-moderate exercise to support healthy follicle maturation and mood.',
  cyclePhaseTipOvulation: 'Ovulation Days: Support egg quality and comfort with zinc and antioxidants (pumpkin seeds, nuts, berries, leafy greens), plenty of water, and gentle pelvic stretches if you notice mild ovulation twinges.',
  cyclePhaseTipLuteal: 'Pre-Period (Luteal) Days: Magnesium (almonds, dark chocolate, bananas), Vitamin B6, and complex carbs stabilize serotonin and ease PMS bloating/cramps. Reduce excess salt and caffeine, and prioritize 7–8 hours of sleep.',
  askMedicalDirectButton: 'Get Direct Medical Answer',
  askMedicalDirectLoading: 'Preparing medical answer...',
  askMedicalDirectHint: 'Type or speak ANY symptom or question about before, during, or after your period for a direct medical explanation.',
  cycleQuestionMicButton: 'Speak Question',
  scannerModeDirect: 'Direct Medical Question, Photo & Voice',
  scannerModeSteps: '3-Step Symptom Check',
  directTopicLabel: 'Topic of Question',
  topicCycle: 'Menstrual Cycle',
  topicPregnancy: 'Pregnancy',
  topicLab: 'Lab Report / Meds',
  directQuestionPlaceholder: 'Ask any medical question about period symptoms, pregnancy symptoms, morning sickness, or a lab result...',
  recordVoiceStart: 'Record Voice Note',
  recordVoiceStop: 'Stop Recording ({sec}s)',
  voiceRecordedReady: 'Voice recording attached ({sec}s)',
  removeVoice: 'Remove Voice',
  micPermissionError: 'Microphone permission was denied or unavailable. Please type your question below.',
  takeCameraPhoto: 'Take Photo (Camera)',
  chooseGalleryPhoto: 'Choose Image from Device',
  pregDirectQuestionTitle: 'Direct Medical Question for Pregnancy Symptoms',
  pregDirectQuestionHint: 'Type or speak any pregnancy symptom or worry (pain, nausea, swelling, movement) for a direct, clear medical answer.',
  pregDirectQuestionPlaceholder: 'Example: Why do I have lower belly tightness this week? Or sudden dizziness?',
  nutritionTitle: 'Nutrition & Healthy Eating Guide',
  nutritionSubtitle: 'Practical offline nutrition advice for every phase of your menstrual cycle and each trimester of pregnancy.',
  nutritionModeCycle: 'During Menstrual Cycle',
  nutritionModePregnancy: 'During Pregnancy',
  nutritionEatTitle: 'Recommended Foods & Drinks',
  nutritionAvoidTitle: 'Foods to Limit or Avoid',
  nutritionCycleEatMenstrual: 'Iron-rich foods (lentils, spinach, lean red meat, dates) paired with Vitamin C (lemon, orange, bell pepper) to boost absorption; plus warm chamomile, ginger, or cinnamon drinks and plenty of water.',
  nutritionCycleLimitMenstrual: 'Limit excess coffee/caffeine (which narrows blood vessels and can heighten cramps), very salty snacks, and heavy fried foods that worsen bloating.',
  nutritionCycleEatPms: 'Magnesium and Vitamin B6 sources (almonds, bananas, oats, chickpeas, dark chocolate, salmon/walnuts) plus complex whole grains to stabilize mood and reduce cramps.',
  nutritionCycleLimitPms: 'Cut back on salty processed foods, sugary sodas, and excess caffeine to prevent water retention, breast tenderness, and mood dips.',
  nutritionCycleEatPost: 'Fresh leafy greens, eggs, poultry or legumes, berries, pumpkin seeds (zinc), and balanced fluids to rebuild energy, iron stores, and prepare for ovulation.',
  nutritionCycleLimitPost: 'Avoid skipping meals or relying on ultra-processed sweets that spike and crash blood sugar and energy.',
  nutritionPregAvoidBody: 'Avoid raw or undercooked meat, fish, and eggs; unpasteurized milk or soft cheeses; high-mercury fish (shark, king mackerel); unwashed produce; and keep caffeine under 200 mg/day (about 1 small cup).',
  nutritionSaveLog: 'Save Nutrition Guide to History',
  nutritionAskTitle: 'Ask Any Nutrition Question (Cycle or Pregnancy)',
  nutritionAskPlaceholder: 'Example: What foods raise hemoglobin in pregnancy? Or are warm herbs safe during my period?',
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
  navNutrition: 'التغذية',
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
  stepWord: 'الخطوة',
  step1Title: 'الأعراض الرئيسية',
  step2Title: 'المدة والشدة',
  step3Title: 'ملاحظات وصورة اختيارية',
  nextButton: 'التالي',
  prevButton: 'السابق',
  symLethargy: 'تعب وخمول',
  symHeadache: 'صداع',
  symPeriodPain: 'ألم الدورة',
  symAbdominalPain: 'ألم بطن',
  symNausea: 'غثيان',
  symDizziness: 'دوخة',
  symOtherButton: 'أعراض أخرى',
  symOtherPlaceholder: 'اكتبي أي أعراض أخرى تشعرين بها بكلماتكِ...',
  durationLabel: 'منذ متى بدأت الأعراض؟',
  durToday: 'منذ اليوم',
  durDays: 'منذ أيام',
  durWeek: 'أكثر من أسبوع',
  severityLabel: 'ما درجة الشدة؟',
  sevMild: 'خفيف',
  sevModerate: 'متوسط',
  sevSevere: 'شديد',
  medicationsLabel: 'الأدوية أو الفيتامينات الحالية (اختياري)',
  medicationsPlaceholder: 'مثال: مكمل حديد، مسكن ألم، فيتامينات الحمل...',
  optionalPhotoLabel: 'اختياري: صورة تحليل، تقرير طبي، أو علبة دواء',
  stepValidationError: 'يرجى اختيار عرض واحد على الأقل، أو كتابة ملاحظة، أو إرفاق صورة.',
  cardCausesTitle: 'لماذا يحدث هذا؟ (الأسباب المحتملة)',
  cardRemediesTitle: 'طرق التخفيف والعلاج المنزلي',
  cardDoctorTitle: 'متى يجب استشارة الطبيب؟',
  showDetails: 'عرض التفاصيل',
  hideDetails: 'إخفاء التفاصيل',
  selectedSymptomsLabel: 'الأعراض المسجلة',
  newCheckButton: 'فحص جديد',
  medicalReasonTitle: 'التفسير الطبي الدقيق لهذه الأعراض',
  reasonCramps: 'قبل الدورة وأثناءها تفرز بطانة الرحم مواد طبيعية تُسمى «البروستاغلاندينات» (Prostaglandins)، وهي المسؤولة عن انقباض عضلات الرحم لتهيئته لنزول البطانة؛ مما يقلل تدفق الدم مؤقتاً فيسبب تقلصات أسفل البطن، كما قد يؤثر على حركة الأمعاء المجاورة فيسبب مغصاً أو اضطراباً بسيطاً.',
  reasonFatigue: 'الانخفاض السريع في هرمونَي الإستروجين والبروجستيرون قبل نزول الدورة—إلى جانب فقدان جزء من الحديد مع الدم وتغيّر جودة النوم العميق—يقلل مستوى النشاط ويسبب التعب والخمول.',
  reasonMood: 'هبوط هرمون الإستروجين قبل الدورة يقلل مؤقتاً من مستوى «السيروتونين» (ناقل عصبي مسؤول عن استقرار المزاج)، بينما يؤثر تذبذب البروجستيرون على مستقبلات الهدوء في الدماغ، مما يفسر تقلب المزاج والحساسية العاطفية.',
  reasonBloating: 'ارتفاع البروجستيرون في النصف الثاني من الدورة يبطئ حركة الأمعاء، كما تؤدي التغيرات الهرمونية إلى احتباس السوائل والأملاح مؤقتاً، فتشعرين بالامتلاء أو الانتفاخ في البطن.',
  reasonHeadache: 'الصداع قبل أو أثناء الدورة (الصداع الهرموني) ينتج غالباً عن الهبوط المفاجئ في هرمون الإستروجين، مما يؤثر على توسع الأوعية الدموية في الرأس وحساسية مراكز الألم.',
  reasonBreast: 'تأثير البروجستيرون والإستروجين في النصف الثاني من الدورة يسبب تمدداً بسيطاً في القنوات اللبنية واحتباساً خفيفاً للسوائل في أنسجة الثدي، ويزول تدريجياً بعد بدء النزيف.',
  reasonBackache: 'انقباضات الرحم الناتجة عن البروستاغلاندينات تنتقل عبر شبكة الأعصاب الحوضية المشتركة مع أسفل الظهر، مما يسبب ألماً ممتداً في منطقة الفقرات القطنية والحوض.',
  reasonStress: 'انخفاض البروجستيرون قبيل الدورة يقلل من دعم مستقبلات التهدئة العصبية (GABA)، فيصبح الجهاز العصبي أكثر حساسية للضغط النفسي والتوتر اليومي.',
  reasonDefaultPms: 'في الأيام التي تسبق الدورة ينخفض الإستروجين والبروجستيرون وترتفع البروستاغلاندينات، وهذا التبدل الهرموني يفسر ألم أسفل البطن والانتفاخ وتقلبات المزاج وتوتر الأعصاب.',
  reasonDefaultPost: 'بعد انتهاء الدورة يبدأ الإستروجين بالارتفاع تدريجياً لبناء البطانة من جديد؛ وإذا استمر تعب بسيط أو دوخة خفيفة فقد يعود ذلك لنقص الحديد والسوائل بعد الحيض أو لحاجة الجسم للتعافي.',
  delaySectionTitle: 'تأخر الدورة الشهرية: الأسباب الطبية ومتى تراجعين الطبيب؟',
  delayDaysNotice: 'حسب التاريخ المدخل، دورتكِ متأخرة بمقدار {days} يوماً عن طول الدورة المعتاد ({cycle} يوماً).',
  delayCausesTitle: 'لماذا تتأخر الدورة الشهرية؟',
  delayCausesBody: 'تتأخر الدورة عندما يتأخر التبويض أو يتوقف مؤقتاً. من أبرز الأسباب الطبية: حدوث حمل، الضغط النفسي الشديد (هرمون الكورتيزول يؤخر إشارة التبويض من الدماغ)، اضطراب الغدة الدرقية، تكيس المبايض (PCOS)، تغير الوزن أو السهر المفاجئ، الرضاعة الطبيعية (ارتفاع هرمون الحليب)، أو فقر الدم.',
  delaySymptomsTitle: 'أعراض تأخر الدورة الشائعة',
  delaySymptomsBody: 'قد تشعرين بثقل أسفل البطن، ألم أو حساسية في الثدي، انتفاخ، أو تقلصات خفيفة دون نزول دم بسبب بقاء تأثير هرمون البروجستيرون لفترة أطول.',
  delayDoctorTitle: 'هل يحتاج الأمر مراجعة الطبيب؟',
  delayDoctorBody: 'تأخر ٢ إلى ٧ أيام قد يكون طبيعياً أحياناً. يُنصح بمراجعة الطبيبة إذا تأخرت الدورة أكثر من ٧–١٠ أيام (مع إجراء اختبار حمل منزلي أولاً)، أو عند انقطاعها لدورتين متتاليتين، أو فوراً إذا رافق التأخر ألم شديد في جانب واحد، دوخة شديدة، حرارة، أو نزيف غير معتاد.',
  pregSymptomsTitle: 'أعراض هذه المرحلة وتفسيرها الطبي',
  pregTrimester1Symptoms: 'الأسابيع ١–١٣ (الثلث الأول): ارتفاع هرمون الحمل (hCG) والبروجستيرون يبطئ الهضم ويزيد تدفق الدم، مما يسبب الغثيان الصباحي، الخمول، كثرة التبول، وثقل الثدي.',
  pregTrimester2Symptoms: 'الأسابيع ١٤–٢٧ (الثلث الثاني): تمدد الرحم السريع يشد الأربطة الداعمة (وخز عابر في جانبي البطن)، وزيادة حجم الدم قد تسبب دوخة خفيفة إذا لم تشربي ماءً كافياً.',
  pregTrimester3Symptoms: 'الأسابيع ٢٨–٤٠ (الثلث الثالث): ضغط الجنين على الحوض والمعدة يفسر الحموضة، ألم أسفل الظهر، ثقل الحوض، وتقلصات تدريب خفيفة غير منتظمة (براكستون هيكس).',
  pregDoctorTitle: 'متى يجب مراجعة الطبيبة فوراً أثناء الحمل؟',
  pregDoctorBody: 'تواصلي مع طبيبتكِ فوراً عند حدوث أي نزيف مهبلي، ألم بطن حاد أو مستمر، قيء متكرر يمنع شرب السوائل، ارتفاع حرارة، صداع شديد مع زغللة نظر أو تورم مفاجئ بالوجه واليدين، نزول ماء الجنين، أو ضعف واضح في حركة الجنين بالثلث الثالث.',
  pregDayCounterLabel: 'اليوم {day} من ٢٨٠ يوماً',
  pregNutritionTitle: 'نصائح التغذية والصحة والوحام في هذه المرحلة',
  pregNutritionBody1: 'تغذية وصحة الثلث الأول: ركّزي على حمض الفوليك (السبانخ، العدس، والمكمل الموصوف)، وفيتامين B6، ووجبات خفيفة متكررة غنية بالبروتين مع ٨–١٠ أكواب ماء يومياً، وتجنّبي الأطعمة النيئة والأجبان غير المبسترة والإفراط في الكافيين.',
  pregNutritionBody2: 'تغذية وصحة الثلث الثاني: ادعمي دمكِ وعظامكِ بالأطعمة الغنية بالحديد (اللحوم الخالية من الدهون، السبانخ، العدس والتمر مع عصير ليمون أو برتقال لرفع الامتصاص) والكالسيوم (اللبن، الحليب، السمسم) والألياف لتجنب الإمساك، مع مشي لطيف ٢٠ دقيقة.',
  pregNutritionBody3: 'تغذية وصحة الثلث الثالث: تناولي وجبات صغيرة وخفيفة لتقليل الحموضة وضغط المعدة، واهتمي بأحماض أوميغا ٣ (الجوز والأسماك المطهوة الآمنة) والبروتين لنمو الجنين، مع النوم على الجانب الأيسر ورفع القدمين عند الجلوس.',
  pregWahamTitle: 'التعامل مع الوحام والغثيان (أو غياب الوحام)',
  pregWahamBody: 'لتخفيف الوحام والغثيان: تناولي قطعة بسكويت مملح أو توست جاف قبل النهوض من السرير، قسّمي طعامكِ إلى ٥–٦ وجبات صغيرة باردة أو دافئة قليلة الروائح، اشربي السوائل بين الوجبات وليس معها (مثل ماء بالليمون أو الزنجبيل الخفيف)، وتجنبي المقليات. أما إذا غاب الوحام أو كان خفيفاً فهذا طبيعي تماماً لدى كثيرات ما دامت فحوصات الحمل مطمئنة.',
  cycleNutritionTitle: 'نصائح صحية وتغذوية لأيام دورتكِ الحالية',
  cyclePhaseTipMenstrual: 'أيام الحيض: عوّضي الحديد المفقود باللحوم الخالية من الدهون أو العدس والسبانخ مع فيتامين C (كالليمون والبرتقال)، واشربي مشروبات دافئة مهدئة (بابونج، يانسون، زنجبيل خفيف) مع وضع كمادة دافئة على أسفل البطن وشرب ماء كافٍ لتقليل التقلصات.',
  cyclePhaseTipFollicular: 'ما بعد الحيض (المرحلة الجريبية): مع ارتفاع الإستروجين تتحسن طاقتكِ؛ ركّزي على البروتين الصحي، الخضروات الورقية، والحبوب الكاملة، والرياضة المعتدلة لدعم تجدد الطاقة وبناء البطانة.',
  cyclePhaseTipOvulation: 'أيام التبويض: اشربي الكثير من الماء واهتمي بالأطعمة الغنية بالزنك ومضادات الأكسدة (بذور اليقطين، المكسرات، التوت، الخضروات)، مع تمارين إطالة لطيفة إذا شعرتِ بوخز تبويض خفيف.',
  cyclePhaseTipLuteal: 'أيام ما قبل الدورة (الأصفرية): أكثري من المغنيسيوم (اللوز، الموز، الشوكولاتة الداكنة) وفيتامين B6 والكربوهيدرات المعقدة لتهدئة التوتر وتقليل التقلصات، وقللي الملح والكافيين والسكريات لتخفيف احتباس السوائل والانتفاخ.',
  askMedicalDirectButton: 'احصلي على رد طبي مباشر',
  askMedicalDirectLoading: 'جارٍ إعداد الرد الطبي الدقيق...',
  askMedicalDirectHint: 'اكتبي أو تحدثي بأي سؤال أو عرض (قبل الدورة أو أثناءها أو بعدها) لتحصلي على تفسير طبي مباشر ومفصل.',
  cycleQuestionMicButton: 'تحدثي بالسؤال',
  scannerModeDirect: 'السؤال الطبي المباشر وصورة التحليل والصوت',
  scannerModeSteps: 'فحص الأعراض (٣ خطوات)',
  directTopicLabel: 'اختاري موضوع السؤال',
  topicCycle: 'أعراض الدورة الشهرية',
  topicPregnancy: 'أعراض الحمل',
  topicLab: 'تحليل أو دواء',
  directQuestionPlaceholder: 'اكتبي سؤالكِ الطبي مباشرة عن أي أعراض للدورة الشهرية أو الحمل أو الوحام أو نتيجة تحليل...',
  recordVoiceStart: 'تسجيل رسالة صوتية',
  recordVoiceStop: 'إيقاف التسجيل ({sec} ث)',
  voiceRecordedReady: 'تم إرفاق التسجيل الصوتي ({sec} ث)',
  removeVoice: 'حذف الصوت',
  micPermissionError: 'تعذر الوصول للميكروفون أو تم رفض الإذن. يمكنكِ كتابة سؤالكِ مباشرة في الخانة.',
  takeCameraPhoto: 'التقاط صورة بالكاميرا',
  chooseGalleryPhoto: 'رفع صورة من الجهاز',
  pregDirectQuestionTitle: 'خانة السؤال الطبي المباشر لأعراض الحمل',
  pregDirectQuestionHint: 'اكتبي أو تحدثي بأي سؤال عن أعراض الحمل أو الوحام أو الآلام لتحصلي على رد طبي مباشر ومفهوم.',
  pregDirectQuestionPlaceholder: 'مثال: ليش أحس بشد أسفل البطن في هذا الأسبوع؟ أو ما سبب الدوخة والغثيان؟',
  nutritionTitle: 'دليل التغذية الصحية للدورة والحمل',
  nutritionSubtitle: 'نصائح تغذية عملية ومفيدة في كل أيام الدورة الشهرية وخلال مراحل الحمل والوحام، تعمل بدون إنترنت.',
  nutritionModeCycle: 'تغذية أيام الدورة الشهرية',
  nutritionModePregnancy: 'تغذية أيام الحمل والوحام',
  nutritionEatTitle: 'أطعمة ومشروبات يُنصح بها',
  nutritionAvoidTitle: 'أطعمة يُفضّل تقليلها أو تجنبها',
  nutritionCycleEatMenstrual: 'الأطعمة الغنية بالحديد (العدس، السبانخ، اللحم الأحمر الخالي من الدهن، التمر والكبدة المطهوة جيداً) مع مصدر فيتامين C (كعصير الليمون أو البرتقال والفلفل الحلو) لرفع الامتصاص، مع مشروبات دافئة (بابونج، يانسون، زنجبيل أو قرفة خفيفة) وشرب ٨ أكواب ماء.',
  nutritionCycleLimitMenstrual: 'قللي من القهوة والشاي الثقيل ومشروبات الطاقة (لأن الكافيين يزيد انقباض الأوعية والتقلصات)، وكذلك الأطعمة المالحة والمقلية التي تزيد الانتفاخ وثقل البطن.',
  nutritionCycleEatPms: 'أكثري من المغنيسيوم وفيتامين B6 (الموز، اللوز، الجوز، الشوفان، الحمص، الشوكولاتة الداكنة) والحبوب الكاملة لتهدئة التوتر وتخفيف ألم الثدي وتقلبات المزاج.',
  nutritionCycleLimitPms: 'تجنبي الإفراط في الملح والمخللات والحلويات المصنعة والسكريات السريعة لأنها تزيد احتباس السوائل والتورم وتقلّب المزاج قبل الدورة.',
  nutritionCycleEatPost: 'الخضروات الورقية الطازجة، البيض، البقوليات، الأسماك أو الدجاج، التوت وبذور اليقطين (الزنك) لإعادة بناء مخزون الحديد والطاقة ودعم التبويض.',
  nutritionCycleLimitPost: 'تجنبي تفويت الوجبات أو الاعتماد على السكريات السريعة التي تسبب هبوط الطاقة والدوخة.',
  nutritionPregAvoidBody: 'تجنّبي تماماً اللحوم أو الأسماك أو البيض النيء وغير المطهو جيداً، الحليب والأجبان غير المبسترة، الأسماك عالية الزئبق، الخضار غير المغسولة جيداً، والإفراط في الكافيين (لا يتجاوز كوباً صغيراً يومياً) والمشروبات الغازية.',
  nutritionSaveLog: 'حفظ خطة التغذية في سجل متابعتي',
  nutritionAskTitle: 'اسألي عن أي طعام أو تغذية أثناء الدورة أو الحمل',
  nutritionAskPlaceholder: 'مثال: شنو الأكل اللي يرفع الدم بالحمل؟ أو هل شرب الدارسين والنعناع مفيد أيام الدورة؟',
};

const FR: Partial<TranslationBundle> = {
  appName: 'Santé Femme',
  privacyBanner: '100% Privé et Local — Vos données de santé, dates et résumés restent uniquement sur cet appareil et ne sont jamais stockés sur un serveur.',
  offlineNoticeBanner: 'Mode Hors Ligne — Suivi de cycle, grossesse, historique, Oasis Calme et verrouillage restent disponibles.',
  installApp: "Installer l'app",
  lockScreenButton: 'Verrouillage',
  navCycle: 'Cycle',
  navPregnancy: 'Grossesse',
  navNutrition: 'Nutrition',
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
  navNutrition: 'Nutrición',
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
  navNutrition: 'Ernährung',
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
  navNutrition: 'Beslenme',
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
  navNutrition: 'पोषण',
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
  navNutrition: '营养',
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
  navNutrition: '栄養',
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
  navNutrition: 'Nutrição',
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
  navNutrition: 'غذا اور صحت',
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
  navNutrition: 'Nutrisi',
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
