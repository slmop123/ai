import React, { useState } from 'react';
import {
  Image as ImageIcon,
  Video,
  Layers,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Sliders,
  ClipboardList,
  ShieldCheck,
  RefreshCw,
  Eye,
  Film
} from 'lucide-react';

interface Slide12Props {
  onRestartPresentation: () => void;
  onPrevSlide: () => void;
  onNextSlide?: () => void;
}

/* Strictly Faceless Minimalist Silhouettes (No eyes, no nose, no mouth) */
const FacelessImageCreator: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="imgCreatorGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="38" fill="url(#imgCreatorGrad)" fillOpacity="0.14" stroke="url(#imgCreatorGrad)" strokeOpacity="0.45" strokeWidth="1.5" />
    {/* Faceless blank oval head */}
    <ellipse cx="36" cy="28" rx="10.5" ry="12" fill="url(#imgCreatorGrad)" fillOpacity="0.9" />
    {/* Minimalist torso */}
    <path d="M17 64C17 52.5 25.5 44 36 44C46.5 44 55 52.5 55 64" fill="url(#imgCreatorGrad)" fillOpacity="0.82" />
    {/* Minimalist floating picture frame motif */}
    <rect x="47" y="42" width="18" height="15" rx="3" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
    <circle cx="53" cy="47.5" r="2" fill="#67e8f9" />
    <path d="M49 55L53.5 50.5L57 53.5L60 51L63 55" stroke="#38bdf8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FacelessVideoDirector: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="vidDirectorGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#3b82f6" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="38" fill="url(#vidDirectorGrad)" fillOpacity="0.14" stroke="url(#vidDirectorGrad)" strokeOpacity="0.45" strokeWidth="1.5" />
    {/* Faceless blank oval head */}
    <ellipse cx="36" cy="28" rx="10.5" ry="12" fill="url(#vidDirectorGrad)" fillOpacity="0.9" />
    {/* Minimalist torso */}
    <path d="M17 64C17 52.5 25.5 44 36 44C46.5 44 55 52.5 55 64" fill="url(#vidDirectorGrad)" fillOpacity="0.82" />
    {/* Minimalist storyboard / video play frame motif */}
    <rect x="47" y="42" width="18" height="15" rx="3" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.5" />
    <path d="M54 46.5L59.5 49.5L54 52.5V46.5Z" fill="#c4b5fd" />
  </svg>
);

const FacelessStudentWorkflow: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="studentFlowGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#8b5cf6" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="38" fill="url(#studentFlowGrad)" fillOpacity="0.14" stroke="url(#studentFlowGrad)" strokeOpacity="0.45" strokeWidth="1.5" />
    {/* Faceless blank oval head */}
    <ellipse cx="40" cy="29" rx="11" ry="12.5" fill="url(#studentFlowGrad)" fillOpacity="0.9" />
    {/* Minimalist shoulders */}
    <path d="M19 65C19 53 28.4 45 40 45C51.6 45 61 53 61 65" fill="url(#studentFlowGrad)" fillOpacity="0.82" />
  </svg>
);

const CHATGPT_IMAGE_STEPS = [
  {
    id: 1,
    title: '١. البدء بخطة / وصفة واضحة',
    detail: 'صياغة أمر محدد يضم الموضوع، العناصر البصرية، الأسلوب، والقيود بدل طلب عشوائي مبهم.',
    example: 'مثال: «ارسم مشهداً تعليمياً لمختبر علوم مدرسي، إضاءة زرقاء هادئة، بأسلوب رسم توضيحي واضح، بدون نصوص داخل الصورة.»'
  },
  {
    id: 2,
    title: '٢. التوجيه البصري الدقيق',
    detail: 'تحديد ما يظهر في الصورة وما يجب تجنبه بوضوح لتقليل الأخطاء والانحراف عن المطلوب.',
    example: 'التوجيه: «اجعل المجهر في المنتصف مع طاولة مرتبة، وتجنب وجود أي وجوه أو ملامح أو ألوان فوضوية.»'
  },
  {
    id: 3,
    title: '٣. التعديل والتدقيق المتدرج',
    detail: 'مراجعة الصورة الناتجة وتعديل التفاصيل خطوة بخطوة حتى تصبح صالحة للاستخدام كملحق جاهز.',
    example: 'التعديل: «احتفظ بنفس التكوين، لكن غيّر الخلفية إلى أزرق داكن واجعل الإضاءة أنعم لتتناسب مع العرض.»'
  }
];

const CLAUDE_VIDEO_STEPS = [
  {
    id: 1,
    title: '١. بناء الخطة والسيناريو أولاً',
    detail: 'تحويل الفكرة إلى خطوات أو برومبت منظم يحدد تسلسل المشاهد والهدف من الفيديو بدقة.',
    example: 'الخطة: «قسّم الفيديو التعليمي (45 ثانية) إلى 3 مشاهد: خطاف المشكلة، ثم الفكرة الأساسية، ثم الخلاصة.»'
  },
  {
    id: 2,
    title: '٢. الالتزام بالقيود والشروط',
    detail: 'ضبط التفاصيل والحدود المطلوبة في كل مرحلة حتى لا يخرج المخرج عن السياق المحدد.',
    example: 'القيود: «اجعل الجمل قصيرة للمشاهد، وحدد زاوية الكاميرا والإضاءة لكل مشهد دون إضافات جانبية.»'
  },
  {
    id: 3,
    title: '٣. المراجعة والتحسين التكراري',
    detail: 'اختبار المخرجات، اكتشاف الثغرات، وتنقيح الأمر خطوة بخطوة لضمان اتساق النتيجة.',
    example: 'التنقيح: «المشهد الثاني طويل جداً؛ اختصر الانتقال البصري وأعد صياغة برومبت الحركة ليكون أوضح.»'
  }
];

export const Slide12ImagesAndVideoTools: React.FC<Slide12Props> = ({
  onRestartPresentation,
  onPrevSlide,
  onNextSlide
}) => {
  // Interactive focus view filter ('all' | 'chatgpt' | 'claude' | 'bridge')
  const [focusView, setFocusView] = useState<'all' | 'chatgpt' | 'claude' | 'bridge'>('all');

  // Selected step highlight inside each tool block
  const [activeImageStep, setActiveImageStep] = useState<number>(1);
  const [activeVideoStep, setActiveVideoStep] = useState<number>(1);

  const selectedImageStep = CHATGPT_IMAGE_STEPS.find((s) => s.id === activeImageStep) || CHATGPT_IMAGE_STEPS[0];
  const selectedVideoStep = CLAUDE_VIDEO_STEPS.find((s) => s.id === activeVideoStep) || CLAUDE_VIDEO_STEPS[0];

  return (
    <div className="space-y-7 animate-fadeIn font-cairo">
      {/* ========================================================= */}
      {/* HEADER: توزيع أدوات الإنتاج البصري                       */}
      {/* ========================================================= */}
      <header className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/50 border border-white/15 relative overflow-hidden">
        <div className="absolute -top-28 -left-24 w-96 h-96 bg-[#3b82f6]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 right-1/4 w-80 h-80 bg-[#8b5cf6]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl text-center sm:text-right">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-blue-300 font-semibold">
              <Layers className="w-4 h-4 text-violet-400 shrink-0" />
              <span>توزيع أدوات الإنتاج البصري</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>ChatGPT للصور و Claude للفيديوهات</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-snug text-balance">
              تخصص الأدوات:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#3b82f6] via-cyan-300 to-[#8b5cf6]">
                ChatGPT للصور و Claude للفيديوهات
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 font-tajawal leading-relaxed">
              تركيز عملي واضح على كيفية استخدام كل أداة وتطبيق خطوات البرومبت والخطط السابقة معها.
            </p>
          </div>

          {/* Interactive Focus Switcher */}
          <div className="flex flex-col gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/5 border border-white/15 rounded-2xl backdrop-blur-xl">
              {[
                { id: 'all' as const, label: 'عرض الكل' },
                { id: 'chatgpt' as const, label: 'ChatGPT للصور' },
                { id: 'claude' as const, label: 'Claude للفيديوهات' },
                { id: 'bridge' as const, label: 'الربط بينهما' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFocusView(tab.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    focusView === tab.id
                      ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white shadow-lg shadow-blue-600/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-tajawal">
              <span>تطبيق عملي للخطط والقيود</span>
              <span>تخصص الأداة يضاعف الجودة</span>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================= */}
      {/* BLOCK 1 & BLOCK 2: CHATGPT FOR IMAGES & CLAUDE FOR VIDEO  */}
      {/* ========================================================= */}
      {(focusView === 'all' || focusView === 'chatgpt' || focusView === 'claude') && (
        <div
          className={`grid grid-cols-1 ${
            focusView === 'all' ? 'lg:grid-cols-2' : ''
          } gap-6 items-stretch`}
        >
          {/* BLOCK 1: ChatGPT — تخصص الصور وتجهيز الملحقات */}
          {(focusView === 'all' || focusView === 'chatgpt') && (
            <section className="rounded-3xl p-6 sm:p-7 backdrop-blur-xl bg-white/5 border border-blue-500/35 space-y-5 flex flex-col justify-between animate-fadeIn">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3.5">
                    <FacelessImageCreator className="w-14 h-14 shrink-0" />
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>أولاً · الصور وتجهيز الملحقات</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-white">
                        ChatGPT — تخصص الصور
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Primary Role Callout */}
                <div className="p-4 rounded-2xl bg-blue-950/35 border border-blue-400/35 space-y-1">
                  <div className="text-xs font-bold text-blue-300">الدور الأساسي:</div>
                  <p className="text-sm sm:text-base font-bold text-white font-tajawal leading-relaxed">
                    يُعتمد عليه كأداة مركزية لتوليد الصور وتجهيز الملحقات البصرية.
                  </p>
                </div>

                {/* Interactive 3 Steps */}
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                    <span>كيف نتعامل معه وفق الخطوات السابقة؟ (انقر للتفاصيل)</span>
                  </div>

                  <div className="space-y-2.5">
                    {CHATGPT_IMAGE_STEPS.map((step) => {
                      const isActive = activeImageStep === step.id;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => setActiveImageStep(step.id)}
                          className={`w-full text-right p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                            isActive
                              ? 'bg-slate-900/80 border-blue-400/60 shadow-lg shadow-blue-600/15'
                              : 'bg-slate-900/45 border-white/10 hover:bg-slate-900/65'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-extrabold text-white">{step.title}</span>
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                isActive ? 'text-cyan-400' : 'text-slate-500'
                              }`}
                            />
                          </div>
                          <p className="text-xs sm:text-sm text-slate-300 font-tajawal leading-relaxed">
                            {step.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Active Step Practical Example */}
              <div className="p-4 rounded-2xl bg-slate-950/75 border border-cyan-500/30 space-y-1.5">
                <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" />
                  <span>تطبيق عملي ({selectedImageStep.title}):</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-100 font-tajawal leading-relaxed">
                  {selectedImageStep.example}
                </p>
              </div>
            </section>
          )}

          {/* BLOCK 2: Claude — تخصص الفيديوهات */}
          {(focusView === 'all' || focusView === 'claude') && (
            <section className="rounded-3xl p-6 sm:p-7 backdrop-blur-xl bg-white/5 border border-violet-500/35 space-y-5 flex flex-col justify-between animate-fadeIn">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3.5">
                    <FacelessVideoDirector className="w-14 h-14 shrink-0" />
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                        <Video className="w-3.5 h-3.5" />
                        <span>ثانياً · مسار الفيديوهات والسيناريو</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-white">
                        Claude — تخصص الفيديوهات
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Primary Role Callout */}
                <div className="p-4 rounded-2xl bg-violet-950/35 border border-violet-400/35 space-y-1">
                  <div className="text-xs font-bold text-violet-300">الدور الأساسي:</div>
                  <p className="text-sm sm:text-base font-bold text-white font-tajawal leading-relaxed">
                    يُعتمد عليه كأداة مخصصة لمسار الفيديوهات وصياغة أوامر/خطط العمل الخاصة بها.
                  </p>
                </div>

                {/* Interactive 3 Steps */}
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <ClipboardList className="w-3.5 h-3.5 text-violet-400" />
                    <span>كيف نتعامل معه وفق الخطوات السابقة؟ (انقر للتفاصيل)</span>
                  </div>

                  <div className="space-y-2.5">
                    {CLAUDE_VIDEO_STEPS.map((step) => {
                      const isActive = activeVideoStep === step.id;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => setActiveVideoStep(step.id)}
                          className={`w-full text-right p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                            isActive
                              ? 'bg-slate-900/80 border-violet-400/60 shadow-lg shadow-violet-600/15'
                              : 'bg-slate-900/45 border-white/10 hover:bg-slate-900/65'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-extrabold text-white">{step.title}</span>
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                isActive ? 'text-violet-400' : 'text-slate-500'
                              }`}
                            />
                          </div>
                          <p className="text-xs sm:text-sm text-slate-300 font-tajawal leading-relaxed">
                            {step.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Active Step Practical Example */}
              <div className="p-4 rounded-2xl bg-slate-950/75 border border-violet-500/30 space-y-1.5">
                <div className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5" />
                  <span>تطبيق عملي ({selectedVideoStep.title}):</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-100 font-tajawal leading-relaxed">
                  {selectedVideoStep.example}
                </p>
              </div>
            </section>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* BLOCK 3: مقارنة سريعة وكيفية الربط بينهما (WORKFLOW BRIDGE) */}
      {/* ========================================================= */}
      {(focusView === 'all' || focusView === 'bridge') && (
        <section className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/60 border border-white/15 space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="space-y-1">
              <div className="text-xs font-bold text-cyan-300 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-violet-400" />
                <span>ثالثاً · مقارنة سريعة وجسر العمل الموحّد</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                كيف يجمع التلميذ بين الخطة المحكمة والتنفيذ المنضبط في المسارين؟
              </h2>
            </div>
          </div>

          {/* Two Opposing Summary Cards with Faceless Illustrations */}
          <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
            {/* ChatGPT -> Images Card */}
            <div className="lg:col-span-5 rounded-2xl p-5 bg-blue-950/35 border border-blue-400/40 flex items-start gap-4">
              <FacelessImageCreator className="w-14 h-14 shrink-0" />
              <div className="space-y-2">
                <div className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                  <span className="text-cyan-300">ChatGPT</span>
                  <ArrowLeft className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>الصور</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 font-tajawal leading-relaxed">
                  تجهيز الملحقات والصور وفق الخطة والقيود، مع توجيه بصري دقيق وتدقيق متدرج حتى تصبح جاهزة للاستخدام.
                </p>
              </div>
            </div>

            {/* Central Faceless Student Bridge Node */}
            <div className="lg:col-span-1 flex flex-col items-center justify-center py-2 gap-1.5">
              <FacelessStudentWorkflow className="w-12 h-12" />
              <span className="text-[11px] font-bold text-center text-violet-300 whitespace-nowrap">
                التلميذ القائد
              </span>
            </div>

            {/* Claude -> Videos Card */}
            <div className="lg:col-span-5 rounded-2xl p-5 bg-violet-950/35 border border-violet-400/40 flex items-start gap-4">
              <FacelessVideoDirector className="w-14 h-14 shrink-0" />
              <div className="space-y-2">
                <div className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                  <span className="text-violet-300">Claude</span>
                  <ArrowLeft className="w-4 h-4 text-violet-400 shrink-0" />
                  <span>الفيديوهات</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 font-tajawal leading-relaxed">
                  بناء وتنفيذ مسار الفيديوهات وفق الخطوات والضوابط، من كتابة السيناريو وتسلسل المشاهد إلى المراجعة التكرارية.
                </p>
              </div>
            </div>
          </div>

          {/* Unified 2-Stage Student Principle Banner */}
          <div className="rounded-2xl p-5 bg-gradient-to-l from-blue-600/15 via-violet-600/15 to-transparent border border-blue-400/35 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                <ClipboardList className="w-4 h-4" />
                <span>الخطوة الأولى في الحالتين · صياغة الخطة / البرومبت</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 font-tajawal leading-relaxed">
                سواء أردت صورة أو فيديو، لا تبدأ بطلب عشوائي؛ حدّد الهدف، العناصر، الترتيب، والقيود بوضوح أولاً.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
              <div className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>الخطوة الثانية في الحالتين · التنفيذ والتنقيح المنضبط</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 font-tajawal leading-relaxed">
                نفّذ بالأداة المتخصصة (ChatGPT للصور / Claude للفيديوهات)، ثم راجع المخرج وعدّل التفاصيل خطوة بخطوة.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* FOOTER NAVIGATION                                         */}
      {/* ========================================================= */}
      <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrevSlide}
          className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>السابق: الحصة الرابعة (الوسائط والصور)</span>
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
              <span>التالي: تنويه قاعدة الصور</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
