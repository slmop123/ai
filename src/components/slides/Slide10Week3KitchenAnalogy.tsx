import React, { useState } from 'react';
import {
  ChefHat,
  FileText,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Cpu,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  ClipboardList,
  Lightbulb,
  Layers
} from 'lucide-react';

interface Slide10Props {
  onRestartPresentation: () => void;
  onPrevSlide: () => void;
  onNextSlide?: () => void;
}

/* Strictly Faceless Minimalist Silhouettes (No eyes, no nose, no mouth) */
const FacelessPlannerAvatar: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="plannerGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#3b82f6" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="38" fill="url(#plannerGrad)" fillOpacity="0.14" stroke="url(#plannerGrad)" strokeOpacity="0.45" strokeWidth="1.5" />
    {/* Faceless smooth oval head */}
    <ellipse cx="40" cy="27" rx="11" ry="13" fill="url(#plannerGrad)" fillOpacity="0.88" />
    {/* Minimalist torso silhouette */}
    <path d="M19 64C19 51.8 28.4 43 40 43C51.6 43 61 51.8 61 64" fill="url(#plannerGrad)" fillOpacity="0.82" />
    {/* Glowing recipe clipboard motif in hand */}
    <rect x="46" y="46" width="16" height="20" rx="3" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.5" />
    <line x1="50" y1="52" x2="58" y2="52" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="50" y1="56" x2="58" y2="56" stroke="#c4b5fd" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="50" y1="60" x2="55" y2="60" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const FacelessChefAvatar: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="chefGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="38" fill="url(#chefGrad)" fillOpacity="0.14" stroke="url(#chefGrad)" strokeOpacity="0.45" strokeWidth="1.5" />
    {/* Minimalist chef toque (hat) */}
    <path d="M29 22C26 22 24 19 25 16C26 13 30 12 32 13C34 10 38 9 40 9C42 9 46 10 48 13C50 12 54 13 55 16C56 19 54 22 51 22H29Z" fill="#e2e8f0" fillOpacity="0.92" />
    <rect x="29" y="21" width="22" height="4" rx="1.5" fill="#94a3b8" />
    {/* Faceless smooth head */}
    <ellipse cx="40" cy="33" rx="10" ry="11" fill="url(#chefGrad)" fillOpacity="0.88" />
    {/* Minimalist chef coat torso */}
    <path d="M20 66C20 54.5 29 46 40 46C51 46 60 54.5 60 66" fill="url(#chefGrad)" fillOpacity="0.82" />
  </svg>
);

const FacelessLeaderAvatar: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="leaderGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#a78bfa" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="38" fill="url(#leaderGrad)" fillOpacity="0.14" stroke="url(#leaderGrad)" strokeOpacity="0.45" strokeWidth="1.5" />
    {/* Faceless smooth head */}
    <ellipse cx="40" cy="30" rx="11" ry="12.5" fill="url(#leaderGrad)" fillOpacity="0.9" />
    {/* Minimalist shoulders */}
    <path d="M19 65C19 53 28.4 45 40 45C51.6 45 61 53 61 65" fill="url(#leaderGrad)" fillOpacity="0.82" />
  </svg>
);

export const Slide10Week3KitchenAnalogy: React.FC<Slide10Props> = ({
  onRestartPresentation,
  onPrevSlide,
  onNextSlide
}) => {
  // Interactive step navigation:
  // 1: Kitchen & Chef Analogy
  // 2: Bridging Analogy to Real Execution (Claude -> Google AI Studio) + Comparison Toggle
  // 3: High-readability Horizontal Classroom Summary Diagram
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);

  // Step 1 interactive comparison inside kitchen analogy
  const [kitchenMode, setKitchenMode] = useState<'organized' | 'chaotic'>('organized');

  // Step 2 interactive comparison toggle (Direct Messy Prompt vs Plan-First Pipeline)
  const [executionApproach, setExecutionApproach] = useState<'planned' | 'direct'>('planned');

  return (
    <div className="space-y-7 animate-fadeIn font-cairo">
      {/* ========================================================= */}
      {/* HEADER: الجزء الثاني — ما معنى أن يصنع لك الذكاء الاصطناعي "برومبتاً"؟ */}
      {/* ========================================================= */}
      <header className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/50 border border-white/15 relative overflow-hidden">
        <div className="absolute -top-28 -left-24 w-96 h-96 bg-[#3b82f6]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 right-1/4 w-80 h-80 bg-[#8b5cf6]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl text-center sm:text-right">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-blue-300 font-semibold">
              <Layers className="w-4 h-4 text-violet-400 shrink-0" />
              <span>الأسبوع الثالث · الجزء الثاني</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>ما معنى أن يصنع لك الذكاء الاصطناعي "برومبتاً" (خطة)؟</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-snug text-balance">
              من فكرة غامضة إلى خطة محكمة:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#3b82f6] via-cyan-300 to-[#8b5cf6]">
                سرّ "البرومبت الذي يصنع برومبت"
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 font-tajawal leading-relaxed">
              لا نطلب التنفيذ العشوائي دفعة واحدة؛ بل نبني خطة متقنة أولاً، ثم نسلمها لمن ينفذها بدقة.
            </p>
          </div>

          {/* Step-by-Step Navigation Tabs */}
          <div className="flex flex-col gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/5 border border-white/15 rounded-2xl backdrop-blur-xl">
              {[
                { step: 1 as const, label: '١. مثال المطبخ والطباخ' },
                { step: 2 as const, label: '٢. الربط بالتنفيذ' },
                { step: 3 as const, label: '٣. المخطط التلخيصي' }
              ].map((tab) => {
                const isActive = activeStep === tab.step;
                return (
                  <button
                    key={tab.step}
                    type="button"
                    onClick={() => setActiveStep(tab.step)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white shadow-lg shadow-blue-600/30'
                        : activeStep > tab.step
                        ? 'bg-blue-500/15 text-blue-300 hover:bg-blue-500/25'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-mono tabular-nums">
              <span>المرحلة {activeStep} من 3</span>
              <span>تشبيه عملي + تطبيق مباشر</span>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================= */}
      {/* STEP 1: THE KITCHEN & CHEF ANALOGY                        */}
      {/* ========================================================= */}
      {activeStep === 1 && (
        <section className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-white/5 border border-white/15 space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div className="space-y-1">
              <div className="text-xs font-bold text-blue-300 flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-violet-400" />
                <span>الخطوة الأولى · تشبيه المطبخ والطباخ</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                لماذا نحتاج "الوصفة المكتوبة" قبل دخول المطبخ؟
              </h2>
            </div>

            {/* Interactive Kitchen Comparison Switch */}
            <div className="flex items-center gap-1 p-1 bg-slate-900/70 border border-white/15 rounded-xl shrink-0 self-start sm:self-center">
              <button
                type="button"
                onClick={() => setKitchenMode('chaotic')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  kitchenMode === 'chaotic'
                    ? 'bg-rose-600/80 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                بدون وصفة (عشوائي)
              </button>
              <button
                type="button"
                onClick={() => setKitchenMode('organized')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  kitchenMode === 'organized'
                    ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                بوصفة محكمة (الطريقة الصحيحة)
              </button>
            </div>
          </div>

          {kitchenMode === 'chaotic' ? (
            /* Chaotic Kitchen Comparison */
            <div className="rounded-2xl p-6 bg-rose-950/25 border border-rose-500/35 space-y-5 animate-fadeIn">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex items-center gap-4 shrink-0">
                  <FacelessLeaderAvatar className="w-16 h-16" />
                  <ArrowLeft className="w-5 h-5 text-rose-400" />
                  <FacelessChefAvatar className="w-16 h-16" />
                </div>

                <div className="space-y-2 text-center md:text-right">
                  <div className="text-xs font-bold text-rose-300">الطريقة العشوائية (طلب سريع دون وصفة)</div>
                  <h3 className="text-lg font-extrabold text-white">
                    "يا طباخ، اطبخ لي وجبة لذيذة وجميلة بسرعة!"
                  </h3>
                  <p className="text-sm text-slate-300 font-tajawal leading-relaxed">
                    النتيجة: الطباخ لا يعرف المقادير ولا عدد الأشخاص ولا التوابل الممنوعة؛ فيخترع وجبة من رأسه قد تكون مالحة جداً أو غير مطابقة لما تريده!
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Organized 2-Stage Kitchen Flow with Faceless Illustrations */
            <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch animate-fadeIn">
              {/* Stage 1: Recipe Designer */}
              <div className="lg:col-span-5 rounded-2xl p-6 bg-slate-900/65 border border-violet-500/35 space-y-4 flex flex-col justify-between">
                <div className="flex items-start gap-4">
                  <FacelessPlannerAvatar className="w-16 h-16 shrink-0" />
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-violet-300">المرحلة الأولى · كتابة الوصفة / الخطة</span>
                    <h3 className="text-lg font-extrabold text-white">مصمم الوصفات</h3>
                  </div>
                </div>

                <p className="text-sm text-slate-200 font-tajawal leading-relaxed">
                  بدلاً من قول "اطبخ لي وجبة عشوائية"، نطلب من <strong className="text-violet-300">مصمم الوصفات</strong> أن يكتب لنا وصفة كاملة ومضبوطة:
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs font-tajawal">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200">
                    • المقادير الدقيقة
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200">
                    • الخطوات المرتبة
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200">
                    • التوقيت والحرارة
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200">
                    • الشروط والممنوعات
                  </div>
                </div>
              </div>

              {/* Transfer Arrow */}
              <div className="lg:col-span-1 flex flex-col items-center justify-center py-2 gap-1.5 text-cyan-300">
                <div className="p-2.5 rounded-xl bg-gradient-to-r from-[#3b82f6]/20 to-[#8b5cf6]/20 border border-blue-400/30">
                  <FileText className="w-5 h-5 text-cyan-300" />
                </div>
                <ArrowLeft className="w-5 h-5 hidden lg:block text-blue-400" />
                <span className="text-[11px] font-bold text-center text-blue-200">نسلّم الوصفة</span>
              </div>

              {/* Stage 2: Chef Execution */}
              <div className="lg:col-span-5 rounded-2xl p-6 bg-slate-900/65 border border-blue-500/35 space-y-4 flex flex-col justify-between">
                <div className="flex items-start gap-4">
                  <FacelessChefAvatar className="w-16 h-16 shrink-0" />
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-blue-300">المرحلة الثانية · التنفيذ في المطبخ</span>
                    <h3 className="text-lg font-extrabold text-white">الطباخ / المُنفِّذ</h3>
                  </div>
                </div>

                <p className="text-sm text-slate-200 font-tajawal leading-relaxed">
                  نأخذ تلك <strong className="text-cyan-300">الوصفة المكتوبة</strong> ونسلمها إلى <strong className="text-blue-300">الطباخ / المُنفِّذ</strong> ليُعدّ الوجبة بدقة عالية لأن التعليمات أمامه واضحة ومرتبة بالكامل!
                </p>

                <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-400/25 text-xs text-blue-200 font-tajawal flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>النتيجة: طبق متقن 100% مطابق لما خططت له دون عشوائية!</span>
                </div>
              </div>
            </div>
          )}

          {/* Key Takeaway Callout */}
          <div className="rounded-2xl p-5 bg-gradient-to-l from-blue-600/15 via-violet-600/15 to-transparent border border-blue-400/30 flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-blue-500/20 border border-blue-400/30 text-cyan-300 shrink-0">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-cyan-300">الخلاصة الذهنية لمثال المطبخ:</div>
              <p className="text-sm sm:text-base font-bold text-white leading-relaxed font-tajawal">
                "كتابة برومبت يصنع برومبت تعني: أن تجعل أداة ذكية تكتب لك 'الوصفة/الخطة الكاملة' أولاً، لتعطيها بعد ذلك للأداة التي ستُنفّذ العمل."
              </p>
            </div>
          </div>

          {/* Step 1 Footer */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onPrevSlide}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>السابق: فرقة الذكاء الاصطناعي</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveStep(2)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-95 text-white text-sm font-bold flex items-center gap-2 shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              <span>التالي: الربط مع التطبيق العملي</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* STEP 2: BRIDGING ANALOGY TO REAL EXECUTION                */}
      {/* ========================================================= */}
      {activeStep === 2 && (
        <section className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-white/5 border border-white/15 space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div className="space-y-1">
              <div className="text-xs font-bold text-violet-300 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-400" />
                <span>الخطوة الثانية · إسقاط المثال على أدواتنا الذكية</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                كيف نربط مثال «مصمم الوصفات والطباخ» بالعمل الحقيقي؟
              </h2>
            </div>

            {/* Comparison Toggle */}
            <div className="flex items-center gap-1 p-1 bg-slate-900/70 border border-white/15 rounded-xl shrink-0 self-start sm:self-center">
              <button
                type="button"
                onClick={() => setExecutionApproach('direct')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  executionApproach === 'direct'
                    ? 'bg-rose-600/80 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                التنفيذ المباشر غير المرتب
              </button>
              <button
                type="button"
                onClick={() => setExecutionApproach('planned')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  executionApproach === 'planned'
                    ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                الخطة أولاً ثم المُنفِّذ
              </button>
            </div>
          </div>

          {executionApproach === 'direct' ? (
            /* Direct Messy Execution Comparison */
            <div className="rounded-2xl p-6 bg-rose-950/25 border border-rose-500/40 space-y-4 animate-fadeIn">
              <div className="flex items-start gap-3.5">
                <AlertTriangle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold text-rose-300">
                    الذهاب مباشرة للتنفيذ بكلام سريع غير مرتب
                  </h3>
                  <p className="text-sm text-slate-200 font-tajawal leading-relaxed">
                    عندما تفتح أداة بناء المواقع أو التنفيذ وتكتب لها فكرة سريعة من سطرين بدون تخطيط، ستتشتت الأداة، وتنسى قيوداً مهمة، وتُنتج عملاً ناقصاً أو بمنطق برمجي ضعيف (تماماً مثل الطباخ الذي يطبخ بلا وصفة!).
                  </p>
                  <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-300 font-tajawal">
                    مثال الكلام السريع: "اعمل لي موقع متجر ملابس يكون جميلاً وفيه تسجيل دخول وسلة مشتريات." ← النتيجة: ألوان متضاربة، أزرار لا تعمل، أو أخطاء في المنطق!
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* 2-Stage Glass Pipeline Diagram */
            <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch animate-fadeIn">
              {/* Stage 1: Planning & Prompting Tool (Claude) */}
              <div className="lg:col-span-5 rounded-2xl p-6 bg-slate-900/70 border border-violet-500/40 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <FacelessPlannerAvatar className="w-14 h-14 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-violet-300">١. أداة التخطيط وصياغة البرومبت</span>
                      <h3 className="text-lg font-extrabold text-white">مثل Claude (أو أداة التخطيط)</h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-200 font-tajawal leading-relaxed">
                  تشرح لها فكرتك وما تريد إنجازه بكلامك البسيط، فتصمم لك <strong className="text-violet-300">برومبتاً / خطة واضحة ومحكمة</strong> تشمل:
                </p>

                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  <span className="px-2.5 py-1 rounded-lg bg-blue-500/15 border border-blue-400/30 text-blue-300">الدور</span>
                  <span className="px-2.5 py-1 rounded-lg bg-violet-500/15 border border-violet-400/30 text-violet-300">السياق</span>
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">الأوامر الدقيقة</span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-300">الحدود والقيود</span>
                </div>
              </div>

              {/* Pipeline Arrow */}
              <div className="lg:col-span-1 flex flex-col items-center justify-center py-2 gap-1.5">
                <div className="p-2.5 rounded-xl bg-gradient-to-r from-[#3b82f6]/20 to-[#8b5cf6]/20 border border-violet-400/30">
                  <ClipboardList className="w-5 h-5 text-violet-300" />
                </div>
                <ArrowLeft className="w-5 h-5 hidden lg:block text-cyan-400" />
                <span className="text-[11px] font-bold text-center text-cyan-200">نسخ الخطة الجاهزة</span>
              </div>

              {/* Stage 2: Execution Tool (Google AI Studio) */}
              <div className="lg:col-span-5 rounded-2xl p-6 bg-slate-900/70 border border-blue-500/40 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <FacelessChefAvatar className="w-14 h-14 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-blue-300">٢. أداة التنفيذ والبناء</span>
                      <h3 className="text-lg font-extrabold text-white">مثل Google AI Studio (أو المُنفِّذ)</h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-200 font-tajawal leading-relaxed">
                  تأخذ تلك <strong className="text-cyan-300">الخطة الجاهزة</strong> وتضعها في أداة التنفيذ لتبني لك الموقع أو تنجز المهمة بدقة فائقة؛ لأنها ستفهم الخطة المنظمة أدق بكثير من كلام سريع غير مرتب!
                </p>

                <div className="p-3 rounded-xl bg-slate-950/70 border border-white/10 text-xs text-emerald-300 font-tajawal flex items-center gap-2">
                  <Sliders className="w-4 h-4 shrink-0" />
                  <span>النتيجة: تنفيذ احترافي متكامل من المرة الأولى بأقل أخطاء!</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 2 Footer */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveStep(1)}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>السابق: مثال المطبخ</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveStep(3)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-95 text-white text-sm font-bold flex items-center gap-2 shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              <span>التالي: المخطط التلخيصي للعرض</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* STEP 3: HIGH-READABILITY CLASSROOM SUMMARY DIAGRAM        */}
      {/* ========================================================= */}
      {activeStep === 3 && (
        <section className="rounded-3xl p-6 sm:p-10 backdrop-blur-xl bg-slate-900/60 border border-blue-500/35 space-y-8 animate-fadeIn">
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-300">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span>الخطوة الثالثة · الصورة الذهنية النهائية للدرس</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              خريطة العمل الذكية في 4 خطوات
            </h2>
            <p className="text-sm text-slate-300 font-tajawal">
              احفظ هذا المسار في ذهنك في كل مشروع تطلبه من الذكاء الاصطناعي:
            </p>
          </div>

          {/* Horizontal Large Readable Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-7 gap-3 items-center">
            {/* Node 1 */}
            <div className="md:col-span-1 lg:col-span-1 rounded-2xl p-5 bg-white/5 border border-white/15 backdrop-blur-xl text-center space-y-3 flex flex-col items-center justify-center min-h-[180px]">
              <FacelessLeaderAvatar className="w-14 h-14" />
              <div className="text-xs font-mono text-slate-400">01</div>
              <div className="text-base sm:text-lg font-black text-white leading-snug">
                فكرتك البسيطة
              </div>
            </div>

            <div className="flex justify-center text-blue-400">
              <ArrowLeft className="w-6 h-6 rotate-90 md:rotate-0" />
            </div>

            {/* Node 2 */}
            <div className="md:col-span-2 rounded-2xl p-5 bg-violet-950/35 border border-violet-400/40 backdrop-blur-xl text-center space-y-3 flex flex-col items-center justify-center min-h-[180px]">
              <FacelessPlannerAvatar className="w-16 h-16" />
              <div className="text-xs font-mono text-violet-300">02 · مصمم الخطة</div>
              <div className="text-base sm:text-lg font-black text-white leading-snug">
                أداة تكتب الخطة (البرومبت)
              </div>
            </div>

            <div className="flex justify-center text-cyan-400">
              <ArrowLeft className="w-6 h-6 rotate-90 md:rotate-0" />
            </div>

            {/* Node 3 & 4 combined visually clear */}
            <div className="md:col-span-2 rounded-2xl p-5 bg-blue-950/35 border border-blue-400/40 backdrop-blur-xl text-center space-y-3 flex flex-col items-center justify-center min-h-[180px]">
              <div className="flex items-center gap-2">
                <FileText className="w-6 h-6 text-cyan-300" />
                <ArrowLeft className="w-4 h-4 text-blue-300" />
                <FacelessChefAvatar className="w-16 h-16" />
              </div>
              <div className="text-xs font-mono text-blue-300">03 نقل الخطة ← 04 التنفيذ</div>
              <div className="text-base sm:text-lg font-black text-white leading-snug">
                أداة تنفذ (الموقع / المهمة)
              </div>
            </div>
          </div>

          {/* Crisp 4-Step Linear Strip underneath for ultra-clear far-screen reading */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/75 border border-white/15 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-sm sm:text-base font-extrabold text-white text-center">
            <span className="text-cyan-300">فكرتك البسيطة</span>
            <ArrowLeft className="w-4 h-4 text-slate-400" />
            <span className="text-violet-300">أداة تكتب الخطة (البرومبت)</span>
            <ArrowLeft className="w-4 h-4 text-slate-400" />
            <span className="text-blue-300">نقل الخطة</span>
            <ArrowLeft className="w-4 h-4 text-slate-400" />
            <span className="text-emerald-300">أداة تنفذ (الموقع / المهمة)</span>
          </div>

          {/* Step 3 Footer */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveStep(2)}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>السابق: الربط بالتنفيذ</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onRestartPresentation}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>العودة لبداية العرض</span>
              </button>

              {onNextSlide && (
                <button
                  type="button"
                  onClick={onNextSlide}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-95 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-blue-600/25 cursor-pointer"
                >
                  <span>التالي: الحصة الرابعة (الوسائط المتعددة)</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
