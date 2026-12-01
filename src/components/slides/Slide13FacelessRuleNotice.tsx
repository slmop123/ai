import React, { useState } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  UserX,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Shapes
} from 'lucide-react';

interface Slide13Props {
  onRestartPresentation: () => void;
  onPrevSlide: () => void;
}

/* Strictly Minimalist Blank Silhouette (Zero facial features) */
const BlankSilhouetteIllustration: React.FC<{ variant?: 'avatar' | 'presenter' }> = ({
  variant = 'avatar'
}) => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    className="w-28 h-28 sm:w-32 sm:h-32 shrink-0"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="blankSilhouetteGrad" x1="0" y1="0" x2="140" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#8b5cf6" />
      </linearGradient>
    </defs>

    {/* Outer glowing Liquid Glass ring */}
    <circle
      cx="70"
      cy="70"
      r="64"
      fill="url(#blankSilhouetteGrad)"
      fillOpacity="0.12"
      stroke="url(#blankSilhouetteGrad)"
      strokeOpacity="0.55"
      strokeWidth="2"
    />
    <circle
      cx="70"
      cy="70"
      r="54"
      fill="none"
      stroke="#60a5fa"
      strokeOpacity="0.25"
      strokeWidth="1"
      strokeDasharray="4 4"
    />

    {/* Smooth oval head with zero eyes, nose, or mouth */}
    <ellipse
      cx="70"
      cy="48"
      rx="18"
      ry="21"
      fill="url(#blankSilhouetteGrad)"
      fillOpacity="0.92"
    />

    {/* Minimalist shoulders silhouette */}
    <path
      d="M34 114C34 93 49.5 79 70 79C90.5 79 106 93 106 114"
      fill="url(#blankSilhouetteGrad)"
      fillOpacity="0.82"
    />

    {/* Optional geometric tablet/card motif for presenter mode */}
    {variant === 'presenter' && (
      <g>
        <rect
          x="84"
          y="80"
          width="28"
          height="34"
          rx="5"
          fill="#0f172a"
          stroke="#38bdf8"
          strokeWidth="1.8"
        />
        <line x1="90" y1="91" x2="106" y2="91" stroke="#67e8f9" strokeWidth="2" strokeLinecap="round" />
        <line x1="90" y1="98" x2="106" y2="98" stroke="#c4b5fd" strokeWidth="2" strokeLinecap="round" />
        <line x1="90" y1="105" x2="100" y2="105" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
      </g>
    )}
  </svg>
);

export const Slide13FacelessRuleNotice: React.FC<Slide13Props> = ({
  onRestartPresentation,
  onPrevSlide
}) => {
  const [previewVariant, setPreviewVariant] = useState<'avatar' | 'presenter'>('avatar');

  return (
    <div className="space-y-7 animate-fadeIn font-cairo">
      {/* Compact Header Banner (Not a <section>, keeping strict max of 2 <section> elements) */}
      <div className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/50 border border-white/15 relative overflow-hidden">
        <div className="absolute -top-24 -left-20 w-80 h-80 bg-[#3b82f6]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-72 h-72 bg-[#8b5cf6]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-2.5 text-center sm:text-right">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-blue-300 font-semibold">
            <ShieldAlert className="w-4 h-4 text-violet-400 shrink-0" />
            <span>تنويه مهم داخل الحصة</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span>ضوابط استخدام الصور والشخصيات</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-snug text-balance">
            قاعدة إنتاج الصور:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#3b82f6] via-cyan-300 to-[#8b5cf6]">
              الابتعاد عن ذوات الأرواح والالتزام بشكل بدون ملامح
            </span>
          </h1>
        </div>
      </div>

      {/* ========================================================= */}
      {/* SECTION 1 (1/2): تنويه واضح — لا يجب استعماله في صور ذوات الأرواح */}
      {/* ========================================================= */}
      <section className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-rose-950/25 border border-rose-500/40 space-y-5 relative overflow-hidden">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-rose-500/15 border border-rose-400/35 text-rose-300 shrink-0">
            <AlertTriangle className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold text-rose-300">القسم الأول · تنويه واضح ومباشر</div>
            <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
              تنويه واضح — لا يجب استعماله في صور ذوات الأرواح
            </h2>
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-slate-950/65 border border-rose-500/30 space-y-3">
          <p className="text-base sm:text-xl font-extrabold text-white leading-relaxed font-cairo">
            <span className="text-rose-300">لا يجب، لا يجب، لا يجب</span> استعمال هذا الذكاء الاصطناعي في صناعة صور ذوات الأرواح، و<span className="text-rose-300">لا يجب أصلاً</span> الاتجاه نحو هذا الاستخدام.
          </p>

          <div className="pt-3 border-t border-white/10 flex items-start gap-2.5 text-sm sm:text-base text-slate-200 font-tajawal leading-relaxed">
            <UserX className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <p>
              <strong className="text-amber-300">السبب العملي: </strong>
              لأنها تعطي <strong className="text-white">نتائج سيئة</strong> وغير مضبوطة ولا تخدم هدف الحصص، فالأفضل توجيه الأداة نحو المخططات والأشكال التعليمية المفيدة فقط.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2 (2/2): قاعدة الصور والشخصيات — بدون ملامح دائماً */}
      {/* ========================================================= */}
      <section className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-white/5 border border-blue-500/35 space-y-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="space-y-1">
            <div className="text-xs font-bold text-cyan-300 flex items-center gap-2">
              <Shapes className="w-4 h-4 text-violet-400" />
              <span>القسم الثاني · القاعدة البصرية المعتمدة</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              قاعدة الصور والشخصيات — بدون ملامح دائماً
            </h2>
          </div>

          {/* Interactive preview switcher between two blank silhouette examples */}
          <div className="flex items-center gap-1 p-1 bg-slate-900/75 border border-white/15 rounded-xl shrink-0 self-start sm:self-center">
            <button
              type="button"
              onClick={() => setPreviewVariant('avatar')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                previewVariant === 'avatar'
                  ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              نموذج أفاتار مبسّط
            </button>
            <button
              type="button"
              onClick={() => setPreviewVariant('presenter')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                previewVariant === 'presenter'
                  ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              نموذج شخصية عرض
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Guidance Text */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base sm:text-lg font-bold text-white font-tajawal leading-relaxed">
              إذا أراد أي شخص وضع صورة أو شخصية أو أفاتار داخل المشروع أو العرض، يجب أن تكون{' '}
              <span className="text-cyan-300 font-black">بدون ملامح تماماً</span>{' '}
              (بدون عيون أو فم أو تفاصيل وجه، فقط شكل أو ظل مبسّط بلا ملامح).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-tajawal">
              <div className="p-4 rounded-2xl bg-blue-950/35 border border-blue-400/35 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-slate-100">شكل هندسي ناعم أو ظل مبسّط بلا أي تفاصيل وجه.</span>
              </div>
              <div className="p-4 rounded-2xl bg-violet-950/35 border border-violet-400/35 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-violet-300 shrink-0 mt-0.5" />
                <span className="text-slate-100">أيضاً يمكن الاكتفاء بالأيقونات التقنية والرسوم التوضيحية.</span>
              </div>
            </div>
          </div>

          {/* Visual Blank Silhouette Confirmation Card */}
          <div className="lg:col-span-5 rounded-2xl p-6 bg-slate-900/75 border border-white/15 flex flex-col items-center text-center space-y-3">
            <BlankSilhouetteIllustration variant={previewVariant} />
            <div className="text-sm font-extrabold text-white">
              الشكل المعتمد: شخصية مبسطة بدون ملامح
            </div>
            <p className="text-xs text-slate-300 font-tajawal leading-relaxed">
              صفر عيون · صفر فم · صفر تفاصيل وجه — تصميم نظيف وواضح.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrevSlide}
          className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>السابق: ChatGPT للصور و Claude للفيديوهات</span>
        </button>

        <button
          type="button"
          onClick={onRestartPresentation}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-95 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-blue-600/25 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>العودة لبداية العرض</span>
        </button>
      </div>
    </div>
  );
};
