import React, { useState } from 'react';
import {
  Eye,
  Layers,
  Image as ImageIcon,
  MessageSquareText,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  FileText,
  Table2,
  Mic,
  Focus,
  Target,
  LayoutList,
  Compass,
  Wand2,
  ShieldAlert,
  SlidersHorizontal,
  Play,
  Bot,
  Loader2,
  Paperclip
} from 'lucide-react';

interface Slide11Props {
  onRestartPresentation: () => void;
  onPrevSlide: () => void;
  onNextSlide?: () => void;
}

interface LabScenario {
  id: 'physics' | 'chart';
  label: string;
  subject: string;
  fileName: string;
  imageTitle: string;
  weakPrompt: string;
  weakMockAiReply: {
    intro: string;
    hallucinatedText: string;
    hallucinationBadge: string;
  };
  weakResultTitle: string;
  weakResultPoints: string[];
  weakHallucinationNote: string;
  strongPromptParts: {
    medium: string;
    focus: string;
    task: string;
    output: string;
  };
  strongResultTitle: string;
  strongExtractedData: string[];
  strongGuidingQuestion: string;
  strongQuickOptions: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

const LAB_SCENARIOS: LabScenario[] = [
  {
    id: 'physics',
    label: 'صورة تمرين فيزياء (دارة كهربائية)',
    subject: 'الفيزياء · الكهرباء',
    fileName: 'circuit_exercise.png',
    imageTitle: 'مخطط دارة كهربائية مرسوم في دفتر التلميذ',
    weakPrompt: 'حل هذا',
    weakMockAiReply: {
      intro: 'بالتأكيد! إليك الحل المباشر للتمرين:',
      hallucinatedText:
        'نلاحظ في الصورة أن المولد يعطي 12V والمقاومة الأولى 4Ω، ومقاومة المصباح تساوي 8Ω (افتراض من حفظي). إذن المقاومة الكلية R = 4 + 8 = 12Ω، وبذلك شدة التيار النهائية هي I = 12 / 12 = 1A.',
      hallucinationBadge: 'هلوسة بصرية: اخترع قيمة 8Ω للمصباح غير موجودة في الصورة وحرق الحل!'
    },
    weakResultTitle: 'قفز للحل + هلوسة بصرية وتخمين',
    weakResultPoints: [
      'اخترع مقاومة للمصباح (8Ω) غير مكتوبة أصلاً في الرسم!',
      'قفز مباشرة إلى الرقم النهائي دون إشراكك في خطوات الحل.',
      'لو كانت الصورة غير واضحة في جزء منها، سيكمل بالتخمين بثقة تامة.'
    ],
    weakHallucinationNote: 'السبب: رفعتَ الصورة بأمر مبهم وتركته يخمن ما تريده دون تحديد الجزء أو منع حرق الحل!',
    strongPromptParts: {
      medium: 'تحديد الوسيط: «انظر إلى صورة الدارة الكهربائية المرفقة فقط.»',
      focus: 'تحديد التركيز: «ركّز على قيم المولد (12V) والمقاومة R1 الموضحة في أعلى الدارة.»',
      task: 'تحديد المهمة: «استخرج المعطيات الحقيقية المكتوبة في الصورة أولاً، ثم اطرح عليّ سؤالاً تدريجياً واحداً لأستنتج شدة التيار بنفسي دون أن تحرق الحل.»',
      output: 'تحديد شكل الإخراج: «اعرض المعطيات في نقاط قصيرة، واجعل السؤال في سطر واضح في النهاية.»'
    },
    strongResultTitle: 'تحليل منضبط واستخراج دقيق بدون تخمين',
    strongExtractedData: [
      'التوتر الكهربائي للمولد (U): 12 فولت (12V) — مؤكد من الصورة.',
      'قيمة المقاومة المعلومة (R1): 4 أوم — مؤكد من الجزء العلوي.',
      'مقاومة المصباح: غير مذكورة في الصورة (لم أخمّنها).'
    ],
    strongGuidingQuestion:
      'سؤالك التدريجي (بدون حرق الحل): بناءً على المعطيين المستخرجين (U = 12V و R1 = 4Ω)، ما القانون الذي نبدأ به لحساب شدة التيار؟',
    strongQuickOptions: [
      {
        id: 'ohm',
        label: 'قانون أوم: I = U / R',
        isCorrect: true,
        feedback: 'أحسنت! نطبق I = U / R (مع الانتباه إن كانت مقاومة المصباح مهملة أو سنطلب قيمتها من الأستاذ).'
      },
      {
        id: 'power',
        label: 'قانون القدرة: P = U × I',
        isCorrect: false,
        feedback: 'قريب! قانون القدرة يحتاج شدة التيار أو القدرة بالواط، لكننا نملك التوتر U والمقاومة R — جرّب قانون أوم.'
      }
    ]
  },
  {
    id: 'chart',
    label: 'مخطط / جدول دراسي (نتائج تجربة)',
    subject: 'علوم الحياة والأرض · قراءة المبيانات',
    fileName: 'plant_growth_chart.png',
    imageTitle: 'مبيان أعمدة يقارن نمو النبات حسب الإضاءة',
    weakPrompt: 'اشرح هذه الصورة',
    weakMockAiReply: {
      intro: 'هذا رسم بياني يوضح تجربة علمية حول نمو النباتات:',
      hallucinatedText:
        'يُظهر المبيان أن الضوء يزيد نمو النبات بنسبة 75% تقريباً مقارنة بالأيام السابقة، وأن جميع النباتات سُقيت بانتظام لمدة شهر كامل وحققت نتائج متقاربة في الظل والضوء.',
      hallucinationBadge: 'هلوسة بصرية: اخترع نسبة 75% ومدة "شهر كامل" وتجاهل ملاحظة الهامش!'
    },
    weakResultTitle: 'كلام عام وسطحي يتجاهل الأرقام الدقيقة',
    weakResultPoints: [
      'أعطاك جملة إنشائية عامة واخترع نسبة (75%) ومدة (شهر) غير موجودتين في الصورة.',
      'تجاهل تماماً ملاحظة الهامش المهمة حول اصفرار أوراق نبات الظلام في اليوم 14.',
      'لم يذكر أي رقم حقيقي من الأعمدة الثلاثة (11 cm، 18 cm، 6 cm).'
    ],
    weakHallucinationNote: 'السبب: لم تطلب التركيز على المحور أو القيم الحقيقية وملاحظة الهامش، فاختصر بالتخمين العام!',
    strongPromptParts: {
      medium: 'تحديد الوسيط: «اعتمد فقط على الأرقام الظاهرة في صورة المبيان الدراسي المرفقة.»',
      focus: 'تحديد التركيز: «ركّز على المقارنة بين العمود الثاني (إضاءة طبيعية) والعمود الثالث (ظلام)، مع قراءة ملاحظة الهامش.»',
      task: 'تحديد المهمة: «استخرج القيم الدقيقة بالسنتيمتر، واذكر إذا كانت هناك معلومة غير واضحة بقول (غير واضح) دون تخمين.»',
      output: 'تحديد شكل الإخراج: «لخّص المقارنة في 3 أسطر واضحة ثم استنتاج علمي واحد.»'
    },
    strongResultTitle: 'قراءة بصرية دقيقة مطابقة للمبيان المدرسي',
    strongExtractedData: [
      'العمود الثاني (إضاءة طبيعية): طول النبات = 18 سم (مؤكد من المبيان).',
      'العمود الثالث (ظلام): طول النبات = 6 سم مع ملاحظة اصفرار الأوراق في اليوم 14.',
      'الفرق الدقيق: النبات في الإضاءة نما بمقدار +12 سم (3 أضعاف نبات الظلام).'
    ],
    strongGuidingQuestion:
      'الاستنتاج العلمي المنضبط: ما العامل الأساسي الذي يفسر هذا الفارق الكبير في الطول واصفرار الأوراق؟',
    strongQuickOptions: [
      {
        id: 'photosynthesis',
        label: 'توفر الضوء الضروري لعملية التركيب الضوئي',
        isCorrect: true,
        feedback: 'ممتاز! الضوء ضروري لصنع المادة العضوية واليخضور، وغيابه يسبب ضعف النمو واصفرار الأوراق.'
      },
      {
        id: 'random',
        label: 'تغيّر نوع التربة في اليوم الثلاثين',
        isCorrect: false,
        feedback: 'انتبه: المبيان لم يذكر التربة ولا اليوم الثلاثين! التزم بالمعطى الظاهر في الصورة (الإضاءة واليوم 14).'
      }
    ]
  }
];

const VISUAL_RECIPE_STEPS = [
  {
    id: 1,
    title: '١. تحديد الوسيط',
    subtitle: 'ماذا يرى الآن؟',
    snippet: '«انظر إلى صورة التمرين المرفقة / الجدول المرفق فقط...»',
    accent: 'text-blue-300 border-blue-400/35 bg-blue-500/10'
  },
  {
    id: 2,
    title: '٢. تحديد التركيز',
    subtitle: 'أين ينظر بالضبط؟',
    snippet: '«ركّز على الزاوية العليا أو العمود الثاني وتجاهل الباقي...»',
    accent: 'text-violet-300 border-violet-400/35 bg-violet-500/10'
  },
  {
    id: 3,
    title: '٣. تحديد المهمة',
    subtitle: 'ماذا يفعل بالمعطيات؟',
    snippet: '«استخرج المعطيات أولاً ثم اسألني خطوة بخطوة دون حرق الحل...»',
    accent: 'text-cyan-300 border-cyan-400/35 bg-cyan-500/10'
  },
  {
    id: 4,
    title: '٤. تحديد شكل الإخراج',
    subtitle: 'كيف يعرض الإجابة؟',
    snippet: '«اعرض النتيجة في نقاط قصيرة واضحة أو جدول منظم...»',
    accent: 'text-emerald-300 border-emerald-400/35 bg-emerald-500/10'
  }
];

/* Strictly Faceless Minimalist Silhouettes (No eyes, no nose, no mouth) */
const FacelessStudentGuessing: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="guessGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f43f5e" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="38" fill="url(#guessGrad)" fillOpacity="0.14" stroke="url(#guessGrad)" strokeOpacity="0.45" strokeWidth="1.5" />
    {/* Faceless blank oval head */}
    <ellipse cx="40" cy="29" rx="11" ry="12.5" fill="url(#guessGrad)" fillOpacity="0.88" />
    {/* Minimalist torso */}
    <path d="M20 65C20 53 29 45 40 45C51 45 60 53 60 65" fill="url(#guessGrad)" fillOpacity="0.82" />
  </svg>
);

const FacelessStudentStructured: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="structGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#8b5cf6" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="38" fill="url(#structGrad)" fillOpacity="0.16" stroke="url(#structGrad)" strokeOpacity="0.5" strokeWidth="1.5" />
    {/* Faceless blank oval head */}
    <ellipse cx="40" cy="29" rx="11" ry="12.5" fill="url(#structGrad)" fillOpacity="0.92" />
    {/* Minimalist torso */}
    <path d="M20 65C20 53 29 45 40 45C51 45 60 53 60 65" fill="url(#structGrad)" fillOpacity="0.84" />
  </svg>
);

export const Slide11Session4Multimodality: React.FC<Slide11Props> = ({
  onRestartPresentation,
  onPrevSlide,
  onNextSlide
}) => {
  // Top-level step switcher across the 3 main sections of Session 4
  const [activeSection, setActiveSection] = useState<1 | 2 | 3>(1);

  // Section 1: Selected step in the 4-step Visual Prompt Recipe
  const [activeRecipeStep, setActiveRecipeStep] = useState<number>(1);

  // Section 2: Interactive Image Prompt Lab state
  const [selectedScenarioId, setSelectedScenarioId] = useState<'physics' | 'chart'>('physics');
  const [promptQuality, setPromptQuality] = useState<'weak' | 'strong'>('weak');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [generatedOutputs, setGeneratedOutputs] = useState<Record<string, boolean>>({});
  const [selectedQuickOptionId, setSelectedQuickOptionId] = useState<Record<string, string>>({});

  // Section 3: Interactive live example toggle (Text Prompt vs Image Generator Prompt)
  const [examplePromptKind, setExamplePromptKind] = useState<'text' | 'image'>('text');

  const activeScenario = LAB_SCENARIOS.find((s) => s.id === selectedScenarioId) || LAB_SCENARIOS[0];
  const selectedRecipe = VISUAL_RECIPE_STEPS.find((r) => r.id === activeRecipeStep) || VISUAL_RECIPE_STEPS[0];

  const currentLabKey = `${selectedScenarioId}-${promptQuality}`;
  const isCurrentGenerated = Boolean(generatedOutputs[currentLabKey]);

  const handleRunPromptSimulation = (quality: 'weak' | 'strong') => {
    const key = `${selectedScenarioId}-${quality}`;
    setIsSimulating(true);
    setTimeout(() => {
      setGeneratedOutputs((prev) => ({ ...prev, [key]: true }));
      setIsSimulating(false);
    }, 650);
  };

  const handleResetLabOutput = (quality: 'weak' | 'strong') => {
    const key = `${selectedScenarioId}-${quality}`;
    setGeneratedOutputs((prev) => ({ ...prev, [key]: false }));
    if (quality === 'strong') {
      setSelectedQuickOptionId((prev) => {
        const next = { ...prev };
        delete next[selectedScenarioId];
        return next;
      });
    }
  };

  return (
    <div className="space-y-7 animate-fadeIn font-cairo">
      {/* ========================================================= */}
      {/* HEADER: الحصة الرابعة — عندما "يرى" الذكاء الاصطناعي ويُبدع بصرياً */}
      {/* ========================================================= */}
      <header className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/50 border border-white/15 relative overflow-hidden">
        <div className="absolute -top-28 -left-24 w-96 h-96 bg-[#3b82f6]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 right-1/4 w-80 h-80 bg-[#8b5cf6]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl text-center sm:text-right">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-blue-300 font-semibold">
              <Eye className="w-4 h-4 text-violet-400 shrink-0" />
              <span>الحصة الرابعة</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>عندما "يرى" الذكاء الاصطناعي ويُبدع بصرياً</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-snug text-balance">
              الحصة الرابعة:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#3b82f6] via-cyan-300 to-[#8b5cf6]">
                الوسائط المتعددة ومختبر الصور الذكي
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 font-tajawal leading-relaxed">
              نتعلم كيف نوجه الذكاء الاصطناعي عند التعامل مع الصور، ونقارن بين البرومبت الضعيف والمحكم، ونفهم الفرق بين برومبت النص وبرومبت توليد الصور.
            </p>
          </div>

          {/* Section Switcher Controls */}
          <div className="flex flex-col gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/5 border border-white/15 rounded-2xl backdrop-blur-xl">
              {[
                { id: 1 as const, label: '١. ملخص الوسائط' },
                { id: 2 as const, label: '٢. مختبر الصور التفاعلي' },
                { id: 3 as const, label: '٣. النص مقابل توليد الصور' }
              ].map((tab) => {
                const isActive = activeSection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveSection(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white shadow-lg shadow-blue-600/30'
                        : activeSection > tab.id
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
              <span>المحور {activeSection} من 3</span>
              <span>Multimodality + Image Lab</span>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================= */}
      {/* SECTION 1: ملخص الوسائط المتعددة (MULTIMODALITY SUMMARY)  */}
      {/* ========================================================= */}
      {activeSection === 1 && (
        <section className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-white/5 border border-white/15 space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="space-y-1">
              <div className="text-xs font-bold text-blue-300 flex items-center gap-2">
                <Layers className="w-4 h-4 text-violet-400" />
                <span>القسم الأول · المفاهيم الأساسية للوسائط المتعددة</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                كيف يفهم الذكاء الاصطناعي العالم من حوله؟
              </h2>
            </div>
            <span className="text-xs font-mono text-cyan-300">Multimodality Summary</span>
          </div>

          {/* 3 Top Concept Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Card 1: What is Multimodality? */}
            <div className="rounded-2xl p-6 bg-slate-900/65 border border-blue-500/30 space-y-4 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-300">١. ما هي الوسائط المتعددة؟</span>
                  <Sparkles className="w-4 h-4 text-cyan-300 shrink-0" />
                </div>
                <h3 className="text-lg font-extrabold text-white">
                  ربط النصوص والصور والجداول والأصوات معاً
                </h3>
                <p className="text-sm text-slate-300 font-tajawal leading-relaxed">
                  لم يعد الذكاء الاصطناعي يقرأ الكلمات فقط؛ بل يستطيع استقبال <strong className="text-white">صورة تمرين، جدول نتائج، نص، وصوت</strong> وفهم العلاقة بينها في وقت واحد.
                </p>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-2">
                {[
                  { icon: <FileText className="w-4 h-4" />, label: 'نص' },
                  { icon: <ImageIcon className="w-4 h-4" />, label: 'صورة' },
                  { icon: <Table2 className="w-4 h-4" />, label: 'جدول' },
                  { icon: <Mic className="w-4 h-4" />, label: 'صوت' }
                ].map((mod, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center gap-1 text-cyan-300"
                  >
                    {mod.icon}
                    <span className="text-[11px] font-bold text-slate-200">{mod.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Why image alone is not enough */}
            <div className="rounded-2xl p-6 bg-slate-900/65 border border-rose-500/30 space-y-4 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-300">٢. لماذا لا تكفي الصورة وحدها؟</span>
                  <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                </div>
                <h3 className="text-lg font-extrabold text-white">
                  تجنّب «الهلوسة البصرية» والتخمين
                </h3>
                <p className="text-sm text-slate-300 font-tajawal leading-relaxed">
                  عندما ترفع صورة دون أمر دقيق، قد يركز النموذج على زاوية خاطئة، أو يقفز إلى حل من حفظه، أو <strong className="text-rose-300">يتوهم أرقاماً غير موجودة في الصورة</strong>!
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-500/30 text-xs text-rose-200 font-tajawal leading-relaxed">
                التركيز البصري يحتاج توجيهاً لغوياً يحدد أين ينظر وماذا يستخرج بالضبط.
              </div>
            </div>

            {/* Card 4: The Golden Rule */}
            <div className="rounded-2xl p-6 bg-gradient-to-br from-blue-950/50 via-violet-950/40 to-slate-900/70 border border-violet-400/40 space-y-4 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-violet-300">٤. القاعدة الذهبية للحصة</span>
                  <Compass className="w-4 h-4 text-cyan-300 shrink-0" />
                </div>
                <h3 className="text-lg font-extrabold text-white">
                  العين مع العقل الموجه
                </h3>
                <blockquote className="p-4 rounded-xl bg-white/5 border border-white/15 text-base sm:text-lg font-extrabold text-white leading-relaxed">
                  «أُعطي الذكاء الاصطناعي عيناً ترى، وأعقله بأمر واضح حتى لا يخمن.»
                </blockquote>
              </div>

              <div className="text-xs text-cyan-300 font-tajawal flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>صورة واضحة + برومبت محكم = دقة عالية بدون هلوسة</span>
              </div>
            </div>
          </div>

          {/* Card 3: Interactive 4-Step Visual Prompt Recipe */}
          <div className="rounded-2xl p-5 sm:p-6 bg-slate-900/75 border border-white/15 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-cyan-300">٣. وصفة البرومبت البصري (4 خطوات)</div>
                <h3 className="text-base sm:text-lg font-extrabold text-white">
                  اضغط على كل خطوة لمشاهدة صياغتها داخل البرومبت:
                </h3>
              </div>
              <span className="text-[11px] text-slate-400 font-tajawal">توجيه تدريجي من 4 أركان</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {VISUAL_RECIPE_STEPS.map((step) => {
                const isSelected = activeRecipeStep === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveRecipeStep(step.id)}
                    className={`p-4 rounded-2xl border text-right transition-all cursor-pointer space-y-1.5 ${
                      isSelected
                        ? 'bg-gradient-to-b from-blue-600/25 to-violet-600/25 border-blue-400/60 shadow-lg shadow-blue-600/20'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-sm font-extrabold text-white">{step.title}</div>
                    <div className="text-xs text-slate-300 font-tajawal">{step.subtitle}</div>
                  </button>
                );
              })}
            </div>

            <div className={`p-4 rounded-xl border ${selectedRecipe.accent} text-sm font-tajawal flex flex-col sm:flex-row sm:items-center justify-between gap-2`}>
              <span className="font-bold text-white">{selectedRecipe.title}:</span>
              <span className="text-slate-100 leading-relaxed">{selectedRecipe.snippet}</span>
            </div>
          </div>

          {/* Section 1 Footer */}
          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onPrevSlide}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>السابق: مثال المطبخ والطباخ</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection(2)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-95 text-white text-sm font-bold flex items-center gap-2 shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              <span>التالي: مختبر الصور والمقارنة</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* SECTION 2: مختبر التطبيق والمقارنة — البرومبت مع الصور     */}
      {/* ========================================================= */}
      {activeSection === 2 && (
        <section className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-white/5 border border-white/15 space-y-6 animate-fadeIn">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div className="space-y-1">
              <div className="text-xs font-bold text-violet-300 flex items-center gap-2">
                <Focus className="w-4 h-4 text-cyan-400" />
                <span>القسم الثاني · مختبر التطبيق والمقارنة مع الصور</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                البرومبت الخاطئ مقابل البرومبت المحكم على صورة دراسية
              </h2>
            </div>

            {/* Scenario Switcher */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-900/75 border border-white/15 rounded-xl self-start lg:self-center">
              {LAB_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(sc.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    selectedScenarioId === sc.id
                      ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Quality Mode Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/70 border border-white/10">
            <div className="text-xs sm:text-sm text-slate-200 font-tajawal">
              جرّب تبديل صيغة الأمر لنفس الصورة وشاهد كيف يتغيّر تحليل الذكاء الاصطناعي فوراً:
            </div>

            <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-white/15 rounded-xl shrink-0">
              <button
                type="button"
                onClick={() => setPromptQuality('weak')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  promptQuality === 'weak'
                    ? 'bg-rose-600/90 text-white shadow-md shadow-rose-600/30'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>البرومبت الخاطئ (الضعيف)</span>
              </button>

              <button
                type="button"
                onClick={() => setPromptQuality('strong')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  promptQuality === 'strong'
                    ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white shadow-md shadow-blue-600/30'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>البرومبت الصحيح (المحكم)</span>
              </button>
            </div>
          </div>

          {/* Two-Zone Educational Simulator: Visual Study Canvas + Prompt/Output Deck */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left/Start Zone: Interactive Study Image Canvas */}
            <div className="lg:col-span-5 rounded-2xl p-5 bg-slate-950/70 border border-white/15 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-cyan-300">{activeScenario.subject}</span>
                <span className="text-slate-400 font-tajawal">الصورة المرفوعة</span>
              </div>

              {/* Clean Technical SVG Visual Canvas */}
              <div
                data-keep-dark="true"
                className="rounded-xl p-4 bg-[#070b1d] border border-white/10 relative overflow-hidden"
              >
                {selectedScenarioId === 'physics' ? (
                  <svg viewBox="0 0 320 210" className="w-full h-auto" aria-label="دارة كهربائية تعليمية">
                    {/* Background subtle grid */}
                    <rect x="0" y="0" width="320" height="210" rx="10" fill="#070b1d" />
                    {/* Circuit Loop */}
                    <rect x="45" y="45" width="230" height="125" rx="10" stroke="#60a5fa" strokeWidth="2.5" fill="none" />

                    {/* Focus Highlight Ring when Strong Prompt is active and generated/simulating */}
                    {promptQuality === 'strong' && (isCurrentGenerated || isSimulating) && (
                      <rect
                        x="110"
                        y="18"
                        width="125"
                        height="54"
                        rx="10"
                        fill="#3b82f6"
                        fillOpacity="0.16"
                        stroke="#38bdf8"
                        strokeWidth="2"
                        strokeDasharray="5 3"
                      />
                    )}

                    {/* Scattered Guessing Marks when Weak Prompt is active and generated */}
                    {promptQuality === 'weak' && (isCurrentGenerated || isSimulating) && (
                      <>
                        <circle cx="95" cy="95" r="22" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 3" fill="#f43f5e" fillOpacity="0.1" />
                        <text x="95" y="100" textAnchor="middle" fill="#fda4af" fontSize="14" fontWeight="bold">؟</text>
                        <circle cx="245" cy="145" r="20" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3" fill="#f59e0b" fillOpacity="0.1" />
                        <text x="245" y="150" textAnchor="middle" fill="#fcd34d" fontSize="14" fontWeight="bold">؟</text>
                      </>
                    )}

                    {/* Battery on left */}
                    <rect x="33" y="88" width="24" height="36" rx="4" fill="#0f172a" stroke="#a78bfa" strokeWidth="2" />
                    <text x="45" y="104" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="bold">12V</text>
                    <text x="45" y="116" textAnchor="middle" fill="#94a3b8" fontSize="8">U</text>

                    {/* Resistor R1 on top */}
                    <rect x="128" y="33" width="68" height="24" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                    <text x="162" y="49" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="bold">R1 = 4Ω</text>

                    {/* Bulb on right */}
                    <circle cx="275" cy="107" r="16" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
                    <line x1="265" y1="97" x2="285" y2="117" stroke="#fbbf24" strokeWidth="2" />
                    <line x1="285" y1="97" x2="265" y2="117" stroke="#fbbf24" strokeWidth="2" />

                    {/* Ammeter on bottom */}
                    <circle cx="162" cy="170" r="15" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
                    <text x="162" y="174" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="bold">A</text>
                    <text x="162" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="10">I = ?</text>
                  </svg>
                ) : (
                  <svg viewBox="0 0 320 210" className="w-full h-auto" aria-label="مبيان نمو النبات">
                    <rect x="0" y="0" width="320" height="210" rx="10" fill="#070b1d" />
                    {/* Axes */}
                    <line x1="50" y1="25" x2="50" y2="165" stroke="#64748b" strokeWidth="2" />
                    <line x1="50" y1="165" x2="290" y2="165" stroke="#64748b" strokeWidth="2" />

                    {/* Focus Highlight around Column 2 & 3 when Strong Prompt generated */}
                    {promptQuality === 'strong' && (isCurrentGenerated || isSimulating) && (
                      <rect
                        x="130"
                        y="32"
                        width="145"
                        height="148"
                        rx="10"
                        fill="#3b82f6"
                        fillOpacity="0.14"
                        stroke="#38bdf8"
                        strokeWidth="2"
                        strokeDasharray="5 3"
                      />
                    )}

                    {/* Bar 1: Shade */}
                    <rect x="72" y="102" width="38" height="63" rx="5" fill="#6366f1" fillOpacity="0.8" />
                    <text x="91" y="95" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="bold">11 cm</text>
                    <text x="91" y="182" textAnchor="middle" fill="#94a3b8" fontSize="10">ظل</text>

                    {/* Bar 2: Natural Light */}
                    <rect x="148" y="55" width="38" height="110" rx="5" fill="#38bdf8" fillOpacity="0.9" />
                    <text x="167" y="48" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="bold">18 cm</text>
                    <text x="167" y="182" textAnchor="middle" fill="#e2e8f0" fontSize="10">إضاءة</text>

                    {/* Bar 3: Darkness */}
                    <rect x="224" y="128" width="38" height="37" rx="5" fill="#f43f5e" fillOpacity="0.85" />
                    <text x="243" y="120" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="bold">6 cm</text>
                    <text x="243" y="182" textAnchor="middle" fill="#e2e8f0" fontSize="10">ظلام</text>

                    {/* Margin note */}
                    <text x="170" y="201" textAnchor="middle" fill="#fcd34d" fontSize="9.5">
                      ملاحظة الهامش: اصفرار أوراق نبات الظلام في اليوم 14
                    </text>

                    {promptQuality === 'weak' && (isCurrentGenerated || isSimulating) && (
                      <>
                        <circle cx="115" cy="60" r="18" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 3" fill="#f43f5e" fillOpacity="0.1" />
                        <text x="115" y="65" textAnchor="middle" fill="#fda4af" fontSize="13" fontWeight="bold">؟</text>
                      </>
                    )}
                  </svg>
                )}
              </div>

              <div className="text-xs text-slate-300 font-tajawal flex items-center justify-between gap-2 pt-1">
                <span>{activeScenario.imageTitle}</span>
                <span className={promptQuality === 'strong' ? 'text-cyan-300 font-bold' : 'text-rose-300 font-bold'}>
                  {isSimulating
                    ? 'جاري فحص الصورة...'
                    : !isCurrentGenerated
                    ? 'في انتظار تشغيل البرومبت'
                    : promptQuality === 'strong'
                    ? 'تركيز موجه على المعطيات'
                    : 'تخمين عشوائي بدون تركيز'}
                </span>
              </div>
            </div>

            {/* Right/End Zone: Interactive Prompt Input + Generate Button + Mockup Output */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              {promptQuality === 'weak' ? (
                /* WEAK PROMPT COMPOSER + GENERATE BUTTON + HALLUCINATED AI MOCKUP */
                <div className="rounded-2xl p-5 sm:p-6 bg-rose-950/25 border border-rose-500/40 space-y-5 flex-1 animate-fadeIn">
                  {/* Prompt Box & Attachment */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-rose-300">
                        ١. تجربة البرومبت الخاطئ (الضعيف):
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                        <Paperclip className="w-3 h-3 text-cyan-400" />
                        <span>{activeScenario.fileName}</span>
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950/75 border border-rose-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-base sm:text-lg font-extrabold text-white">
                        «{activeScenario.weakPrompt}»
                      </div>

                      <button
                        type="button"
                        disabled={isSimulating}
                        onClick={() => handleRunPromptSimulation('weak')}
                        className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-60 text-white text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30 cursor-pointer shrink-0 whitespace-nowrap"
                      >
                        {isSimulating ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>جاري التوليد...</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 fill-current" />
                            <span>{isCurrentGenerated ? 'إعادة توليد الإجابة' : 'تشغيل البرومبت الخاطئ وتوليد الرد'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Mockup AI Response Area */}
                  {!isCurrentGenerated && !isSimulating && (
                    <div className="p-6 rounded-2xl bg-white/5 border border-dashed border-rose-400/35 text-center space-y-2">
                      <Bot className="w-8 h-8 text-rose-300 mx-auto opacity-80" />
                      <div className="text-sm font-bold text-white">
                        اضغط على زر «تشغيل البرومبت الخاطئ وتوليد الرد» بالأعلى
                      </div>
                      <p className="text-xs text-slate-300 font-tajawal">
                        لترى محاكاة حيّة لكيف يهلوس الذكاء الاصطناعي ويخترع معطيات عند إرسال الصورة بأمر ضعيف!
                      </p>
                    </div>
                  )}

                  {isSimulating && (
                    <div className="p-6 rounded-2xl bg-slate-950/60 border border-rose-400/30 flex items-center justify-center gap-3 text-sm text-rose-200 font-bold">
                      <Loader2 className="w-5 h-5 animate-spin text-rose-400" />
                      <span>الذكاء الاصطناعي يحاول التخمين من الصورة دون تعليمات...</span>
                    </div>
                  )}

                  {isCurrentGenerated && !isSimulating && (
                    <div className="space-y-4 animate-fadeIn">
                      {/* Simulated AI Chat Bubble with Hallucination */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-rose-500/45 space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="flex items-center gap-1.5 font-bold text-rose-300">
                            <Bot className="w-4 h-4" />
                            <span>رد الذكاء الاصطناعي المُولَّد (محاكاة):</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleResetLabOutput('weak')}
                            className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
                          >
                            إخفاء الرد
                          </button>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 font-tajawal">
                          {activeScenario.weakMockAiReply.intro}
                        </p>

                        <p className="text-sm text-white font-tajawal leading-relaxed p-3 rounded-xl bg-rose-950/35 border border-rose-500/30">
                          {activeScenario.weakMockAiReply.hallucinatedText}
                        </p>

                        <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                          <span>{activeScenario.weakMockAiReply.hallucinationBadge}</span>
                        </div>
                      </div>

                      {/* Diagnostic Breakdown */}
                      <div className="p-4 rounded-xl bg-rose-950/35 border border-rose-400/30 space-y-2.5">
                        <div className="text-xs sm:text-sm font-extrabold text-rose-300">
                          تحليل المشكلة: {activeScenario.weakResultTitle}
                        </div>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200 font-tajawal leading-relaxed">
                          {activeScenario.weakResultPoints.map((pt, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-rose-400 font-bold">•</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-rose-200 font-tajawal">
                          <span>{activeScenario.weakHallucinationNote}</span>
                          <button
                            type="button"
                            onClick={() => setPromptQuality('strong')}
                            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white font-bold text-xs cursor-pointer whitespace-nowrap"
                          >
                            جرّب البرومبت الصحيح الآن ➔
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* STRONG PROMPT COMPOSER + GENERATE BUTTON + DISCIPLINED AI MOCKUP */
                <div className="rounded-2xl p-5 sm:p-6 bg-slate-900/75 border border-blue-500/40 space-y-5 flex-1 animate-fadeIn">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-cyan-300">
                        ٢. تجربة البرومبت الصحيح والمُحكم (الأركان الأربعة):
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                        <Paperclip className="w-3 h-3 text-cyan-400" />
                        <span>{activeScenario.fileName}</span>
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950/75 border border-white/10 space-y-2 text-xs sm:text-sm font-tajawal leading-relaxed">
                      <p className="text-blue-300 font-semibold">{activeScenario.strongPromptParts.medium}</p>
                      <p className="text-violet-300 font-semibold">{activeScenario.strongPromptParts.focus}</p>
                      <p className="text-cyan-200 font-semibold">{activeScenario.strongPromptParts.task}</p>
                      <p className="text-emerald-300 font-semibold">{activeScenario.strongPromptParts.output}</p>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          disabled={isSimulating}
                          onClick={() => handleRunPromptSimulation('strong')}
                          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-95 disabled:opacity-60 text-white text-xs sm:text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-600/30 cursor-pointer whitespace-nowrap"
                        >
                          {isSimulating ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>جاري التحليل المنضبط...</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 fill-current" />
                              <span>{isCurrentGenerated ? 'إعادة توليد الرد المنضبط' : 'تشغيل البرومبت الصحيح وتوليد الرد'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Mockup AI Response Area */}
                  {!isCurrentGenerated && !isSimulating && (
                    <div className="p-6 rounded-2xl bg-white/5 border border-dashed border-blue-400/35 text-center space-y-2">
                      <Bot className="w-8 h-8 text-cyan-300 mx-auto opacity-85" />
                      <div className="text-sm font-bold text-white">
                        اضغط على زر «تشغيل البرومبت الصحيح وتوليد الرد» بالأعلى
                      </div>
                      <p className="text-xs text-slate-300 font-tajawal">
                        لترى كيف يلتزم الذكاء الاصطناعي بالجزء المحدد من الصورة ويستخرج المعطيات الحقيقية دون هلوسة أو حرق للحل!
                      </p>
                    </div>
                  )}

                  {isSimulating && (
                    <div className="p-6 rounded-2xl bg-slate-950/60 border border-blue-400/35 flex items-center justify-center gap-3 text-sm text-cyan-200 font-bold">
                      <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
                      <span>جاري التركيز على المنطقة المحددة واستخراج المعطيات الحقيقية...</span>
                    </div>
                  )}

                  {isCurrentGenerated && !isSimulating && (
                    <div className="space-y-4 animate-fadeIn">
                      <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-emerald-500/40 space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="flex items-center gap-1.5 font-bold text-emerald-300">
                            <Bot className="w-4 h-4" />
                            <span>رد الذكاء الاصطناعي المُولَّد ({activeScenario.strongResultTitle}):</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleResetLabOutput('strong')}
                            className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
                          >
                            إخفاء الرد
                          </button>
                        </div>

                        <ul className="space-y-1.5 text-sm text-slate-100 font-tajawal leading-relaxed">
                          {activeScenario.strongExtractedData.map((line, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-emerald-400 font-bold">✓</span>
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-400/35 text-xs sm:text-sm text-blue-200 font-tajawal leading-relaxed space-y-3">
                          <p className="font-bold text-white">{activeScenario.strongGuidingQuestion}</p>

                          {/* Interactive Student Reply inside the Mock AI Tutor */}
                          <div className="flex flex-wrap gap-2">
                            {activeScenario.strongQuickOptions.map((opt) => {
                              const picked = selectedQuickOptionId[selectedScenarioId] === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    setSelectedQuickOptionId((prev) => ({
                                      ...prev,
                                      [selectedScenarioId]: opt.id
                                    }))
                                  }
                                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                                    picked
                                      ? opt.isCorrect
                                        ? 'bg-emerald-600 border-emerald-400 text-white'
                                        : 'bg-amber-600 border-amber-400 text-white'
                                      : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>

                          {selectedQuickOptionId[selectedScenarioId] && (
                            <div className="p-2.5 rounded-lg bg-slate-900/70 border border-white/10 text-xs text-cyan-200">
                              {
                                activeScenario.strongQuickOptions.find(
                                  (o) => o.id === selectedQuickOptionId[selectedScenarioId]
                                )?.feedback
                              }
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Faceless Diagram: Shift from Random Guessing to Disciplined Analysis */}
          <div className="rounded-2xl p-5 sm:p-6 bg-slate-900/70 border border-white/15 space-y-4">
            <div className="text-xs font-bold text-cyan-300 text-center">
              مخطط التحول الذهني للتلميذ عند التعامل مع الصور
            </div>

            <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
              {/* Before: Guessing */}
              <div className="md:col-span-5 p-4 rounded-2xl bg-rose-950/25 border border-rose-500/35 flex items-center gap-4">
                <FacelessStudentGuessing className="w-14 h-14 shrink-0" />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-rose-300">تلميذ يعتمد التخمين العشوائي</div>
                  <div className="text-sm font-extrabold text-white">صورة + «حل هذا»</div>
                  <p className="text-xs text-slate-300 font-tajawal">
                    النتيجة: هلوسة بصرية وحرق للحل دون فهم.
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <div className="md:col-span-1 flex flex-col items-center justify-center text-blue-400 gap-1">
                <ArrowLeft className="w-6 h-6 rotate-90 md:rotate-0" />
                <span className="text-[10px] font-bold text-cyan-300 whitespace-nowrap">انضباط الأمر</span>
              </div>

              {/* After: Disciplined Analysis */}
              <div className="md:col-span-5 p-4 rounded-2xl bg-blue-950/35 border border-blue-400/40 flex items-center gap-4">
                <FacelessStudentStructured className="w-14 h-14 shrink-0" />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-cyan-300">تلميذ يوجّه الذكاء بدقة</div>
                  <div className="text-sm font-extrabold text-white">صورة + تركيز + مهمة + إخراج</div>
                  <p className="text-xs text-slate-200 font-tajawal">
                    النتيجة: استخراج المعطيات الحقيقية وتعلّم تدريجي منظم.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2 Footer */}
          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveSection(1)}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>السابق: ملخص الوسائط</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection(3)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-95 text-white text-sm font-bold flex items-center gap-2 shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              <span>التالي: برومبت النص مقابل توليد الصور</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* SECTION 3: الفرق بين برومبت النص وبرومبت توليد الصور       */}
      {/* ========================================================= */}
      {activeSection === 3 && (
        <section className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/60 border border-violet-500/35 space-y-7 animate-fadeIn">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-300">
              <SlidersHorizontal className="w-4 h-4 text-violet-400" />
              <span>القسم الثالث · مقارنة واضحة للقراءة السريعة على الشاشة</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white text-balance">
              الفرق بين برومبت المحادثة النصية وبرومبت مولد الصور
            </h2>
            <p className="text-sm text-slate-300 font-tajawal">
              عندما ننتقل من الشات النصي إلى أدوات توليد الصور، تتغيّر طريقة كتابتنا للأمر بالكامل:
            </p>
          </div>

          {/* 3 Big Clear Points Comparison Rows */}
          <div className="space-y-5">
            {/* Point 1: Main Goal */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white/5 border border-white/15 space-y-4">
              <div className="flex items-center gap-2.5 text-base sm:text-lg font-black text-white">
                <Target className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>١. الهدف الأساسي</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-blue-950/35 border border-blue-400/35 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-blue-300">
                    <MessageSquareText className="w-4 h-4 shrink-0" />
                    <span>برومبت النص / المحادثة</span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-white font-tajawal leading-relaxed">
                    يهدف إلى <span className="text-cyan-300">الفهم، الشرح، التحليل، الحوار، وبناء الخطط أو الأكواد</span>.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-violet-950/35 border border-violet-400/35 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-violet-300">
                    <Wand2 className="w-4 h-4 shrink-0" />
                    <span>برومبت مولد الصور</span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-white font-tajawal leading-relaxed">
                    يهدف إلى <span className="text-violet-300">تصوير مشهد أو تصميم بصري</span> يظهر أمام العين مباشرةً.
                  </p>
                </div>
              </div>
            </div>

            {/* Point 2: How description is written */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white/5 border border-white/15 space-y-4">
              <div className="flex items-center gap-2.5 text-base sm:text-lg font-black text-white">
                <LayoutList className="w-5 h-5 text-violet-400 shrink-0" />
                <span>٢. طريقة كتابة الوصف</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-blue-950/35 border border-blue-400/35 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-blue-300">
                    <MessageSquareText className="w-4 h-4 shrink-0" />
                    <span>برومبت النص</span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-white font-tajawal leading-relaxed">
                    يعتمد على <span className="text-cyan-300">الأدوار، الشروط، الخطوات، والقيود المنطقية</span> (ماذا يفعل وماذا لا يفعل).
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-violet-950/35 border border-violet-400/35 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-violet-300">
                    <ImageIcon className="w-4 h-4 shrink-0" />
                    <span>برومبت مولد الصور</span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-white font-tajawal leading-relaxed">
                    يعتمد على <span className="text-violet-300">وصف العناصر المرئية</span> (الموضوع، الخلفية، الإضاءة، الألوان، الزاوية، والأسلوب البصري).
                  </p>
                </div>
              </div>
            </div>

            {/* Point 3: Handling Errors */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white/5 border border-white/15 space-y-4">
              <div className="flex items-center gap-2.5 text-base sm:text-lg font-black text-white">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>٣. كيفية التعامل مع الأخطاء</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-blue-950/35 border border-blue-400/35 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-blue-300">
                    <MessageSquareText className="w-4 h-4 shrink-0" />
                    <span>برومبت النص</span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-white font-tajawal leading-relaxed">
                    تصححه بـ <span className="text-cyan-300">توضيح منطقي أو تعديل قاعدة / شرط</span> في الحوار التالي.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-violet-950/35 border border-violet-400/35 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-violet-300">
                    <Wand2 className="w-4 h-4 shrink-0" />
                    <span>برومبت مولد الصور</span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-white font-tajawal leading-relaxed">
                    تصححه بـ <span className="text-violet-300">تعديل التفاصيل البصرية أو إضافة قيود بصرية</span> (تحديد النمط أو منع عناصر غير مرغوبة).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Same-Topic Example Preview (Solar Energy Lesson) */}
          <div className="rounded-2xl p-5 sm:p-6 bg-slate-900/75 border border-blue-500/30 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-cyan-300">تطبيق سريع على موضوع واحد: «درس الطاقة الشمسية»</div>
                <h3 className="text-base font-extrabold text-white">شاهد كيف تتغير صياغة البرومبت حسب الأداة:</h3>
              </div>

              <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/15 rounded-xl shrink-0 self-start sm:self-center">
                <button
                  type="button"
                  onClick={() => setExamplePromptKind('text')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    examplePromptKind === 'text'
                      ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  مثال برومبت النص
                </button>
                <button
                  type="button"
                  onClick={() => setExamplePromptKind('image')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    examplePromptKind === 'image'
                      ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  مثال برومبت توليد الصور
                </button>
              </div>
            </div>

            {examplePromptKind === 'text' ? (
              <div className="p-4 rounded-xl bg-blue-950/35 border border-blue-400/35 text-sm sm:text-base text-slate-100 font-tajawal leading-relaxed animate-fadeIn">
                <span className="font-extrabold text-blue-300 block mb-1">صياغة المحادثة النصية (أدوار + خطوات + قيود):</span>
                «تصرف كمعلم علوم للثالثة إعدادي. اشرح لي كيف تحول الألواح الشمسية الضوء إلى كهرباء في 3 خطوات مبسطة، ولا تستخدم معادلات جامعية معقدة، ثم اسألني سؤالاً للتأكد من فهمي.»
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-violet-950/35 border border-violet-400/35 text-sm sm:text-base text-slate-100 font-tajawal leading-relaxed animate-fadeIn">
                <span className="font-extrabold text-violet-300 block mb-1">صياغة مولد الصور (عناصر مرئية + إضاءة + زاوية + أسلوب):</span>
                «رسم توضيحي علمي ثلاثي الأبعاد لسطح مدرسة حديثة مغطى بألواح شمسية زرقاء داكنة، أشعة شمس ذهبية ناعمة وقت الغروب، زاوية تصوير جوية مائلة، ألوان زاهية وتفاصيل واضحة، بدون نصوص أو كلمات داخل الصورة.»
              </div>
            )}
          </div>

          {/* Section 3 Footer */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveSection(2)}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>السابق: مختبر الصور التفاعلي</span>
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
                  <span>التالي: ChatGPT للصور و Claude للفيديوهات</span>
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
