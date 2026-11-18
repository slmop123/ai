import React, { useState } from 'react';
import {
  UserCheck,
  Compass,
  Target,
  ShieldBan,
  AlertTriangle,
  BookX,
  FileWarning,
  Sparkles,
  Copy,
  Check,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  GraduationCap,
  Wand2,
  Eye,
  HelpCircle,
  Zap
} from 'lucide-react';

interface Slide7Props {
  onRestartPresentation: () => void;
  onNextSlide?: () => void;
}

export const Slide7Session2Tutor: React.FC<Slide7Props> = ({ onRestartPresentation, onNextSlide }) => {
  // Progressive Step-by-Step Navigation:
  // 1: Big Question Recap (What are the 4 pillars?)
  // 2: Big Question Traps (Why do normal study methods fail?)
  // 3: Exact Master Prompt Template in a clean color-coded block (NO client inputs)
  // 4: Meta-Prompt Builder (A tiny prompt that creates any huge professional prompt!)
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);

  // Presenter-controlled reveal states (answers hidden until button clicked)
  const [showStep1Answer, setShowStep1Answer] = useState<boolean>(false);
  const [showStep2Answer, setShowStep2Answer] = useState<boolean>(false);
  const [showStep4Answer, setShowStep4Answer] = useState<boolean>(false);
  const [showMetaTemplate, setShowMetaTemplate] = useState<boolean>(false);
  const [showGeneratedHugePrompt, setShowGeneratedHugePrompt] = useState<boolean>(false);

  // Copy feedback states
  const [copiedTutor, setCopiedTutor] = useState<boolean>(false);
  const [copiedMeta, setCopiedMeta] = useState<boolean>(false);

  const exactTutorPrompt = `أنت معلمي الخصوصي الذكي والبارع في تدريج الدروس لمستوى "الثالثة إعدادي" (وفق مقررات وزارة التربية والتعليم). دورك هو تدريسي خطوة بخطوة بطريقة ممتعة وتفاعلية.

معلومات درسي:
- المادة: [ضع المادة]
- عنوان الدرس: [ضع العنوان]
- العناوين الكبرى في الدرس:
  1- "ضع العناوين الكبرى بالترتيب"

قواعدك الإلزامية لكل جزء:
1. ابدأ بـ "مثال واقعي" قصير جداً ومبسط لتقريب الفكرة فقط.
2. مباشرة بعد المثال، قدم **القاعدة العلمية الرسمية والمعلومات الأساسية** الخاصة بالمنهج المدرسي لهذا العنوان بوضوح (المصطلحات، الرموز، والتعاريف).
3. اطرح عليّ سؤالاً فورياً واحداً لأختبر فهمي للقاعدة، وتوقف تماماً (لا تشرح الباقي).
4. إذا أخطأت، صحح لي بأسلوب أبسط وأعد الشرح، ولا تنتقل للعنوان الموالي إلا إذا فهمت جيداً.
5. وعند الانتهاء اعطني فلاش كارد و اختصر فيها الدرس كاملا ضعها في بلوك

ابدأ الآن بالترحيب بي، ثم اطرح المثال والقاعدة العلمية للعنوان الأول (المفاهيم) فقط!`;

  const tinyMetaPrompt = `أنت خبير محترف في هندسة الأوامر (Prompt Engineering).
مهمتك: حوّل فكرتي البسيطة إلى برومبت احترافي ضخم ومتكامل بأركانه الأربعة (الدور، السياق، المهمة، القيود) وصيغة إخراج واضحة.
فكرتي البسيطة هي: "[اكتب مجالك أو طلبك البسيط هنا]"`;

  const handleCopyTutor = () => {
    navigator.clipboard.writeText(exactTutorPrompt);
    setCopiedTutor(true);
    setTimeout(() => setCopiedTutor(false), 2500);
  };

  const handleCopyMeta = () => {
    navigator.clipboard.writeText(tinyMetaPrompt);
    setCopiedMeta(true);
    setTimeout(() => setCopiedMeta(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Compact Hero Header */}
      <div className="rounded-3xl p-6 sm:p-7 glass-panel-elevated border border-blue-500/30 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
          <div className="space-y-2 max-w-2xl text-center sm:text-right">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-blue-300 font-medium">
              <GraduationCap className="w-4 h-4 text-violet-400 shrink-0" />
              <span>الحصة الثانية</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>ترويض الوحش</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>الانتقال من المستخدم إلى المبتكر</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-cairo leading-snug text-balance">
              الحصة الثانية: كيف تصنع{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 via-cyan-300 to-violet-400">
                "معلمك الخصوصي" الذكي بنفسك؟
              </span>
            </h1>
          </div>

          {/* Interactive 4-Step Stepper Bar */}
          <div className="flex flex-col gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/[0.04] border border-white/10 rounded-2xl backdrop-blur-md">
              {[
                { step: 1 as const, label: '١. المراجعة' },
                { step: 2 as const, label: '٢. مواجهة المشاكل' },
                { step: 3 as const, label: '٣. قالب المعلم' },
                { step: 4 as const, label: '٤. صانع البرومبتات' }
              ].map((item) => {
                const isActive = activeStep === item.step;
                const isCompleted = activeStep > item.step;
                return (
                  <button
                    key={item.step}
                    onClick={() => setActiveStep(item.step)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/30'
                        : isCompleted
                        ? 'bg-blue-500/15 text-blue-300 hover:bg-blue-500/25'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-mono tabular-nums">
              <span>المرحلة {activeStep} من 4</span>
              <span>خطوة بخطوة مع التلاميذ</span>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* STEP 1: BIG QUESTION RECAP (ANSWER HIDDEN UNTIL CLICKED) */}
      {/* ======================================================== */}
      {activeStep === 1 && (
        <section className="rounded-3xl p-7 sm:p-10 glass-panel border border-blue-500/25 space-y-8 animate-fadeIn">
          {/* Huge Question */}
          <div className="text-center max-w-3xl mx-auto space-y-5 py-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-300">
              <HelpCircle className="w-4 h-4 text-violet-400" />
              <span>المرحلة الأولى · مراجعة سريعة</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white font-cairo leading-tight text-balance">
              ما هي الأركان الأربعة لترويض الذكاء الاصطناعي؟
            </h2>

            {!showStep1Answer && (
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => setShowStep1Answer(true)}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-base font-bold transition-all flex items-center gap-2.5 mx-auto shadow-xl shadow-blue-600/30 cursor-pointer"
                >
                  <Eye className="w-5 h-5" />
                  <span>إظهار الإجابة</span>
                </button>
              </div>
            )}
          </div>

          {/* Revealed Answer */}
          {showStep1Answer && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-blue-950/30 border border-blue-500/40 glass-glow-blue flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-300 shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-cairo">1. الدور (Persona)</h3>
                    <p className="text-sm text-blue-200 font-tajawal mt-1">
                      من هو الذكاء الاصطناعي؟ (مثلاً: معلم خصوصي بارع لطلاب الثالثة إعدادي).
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-violet-950/30 border border-violet-500/40 glass-glow-violet flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-violet-500/15 border border-violet-400/30 text-violet-300 shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-cairo">2. السياق (Context)</h3>
                    <p className="text-sm text-violet-200 font-tajawal mt-1">
                      ما هي ظروفك؟ (تلميذ في الثالثة إعدادي، المادة، عنوان الدرس، وعناوينه).
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-cyan-950/25 border border-cyan-500/40 flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 shrink-0">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-cairo">3. المهمة (Task)</h3>
                    <p className="text-sm text-cyan-200 font-tajawal mt-1">
                      ماذا تريد منه بدقة؟ (مثال واقعي، قاعدة علمية رسمية، سؤال فوري، ثم فلاش كارد).
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-amber-950/25 border border-amber-500/40 flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 shrink-0">
                    <ShieldBan className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-cairo">4. القيود (Constraints)</h3>
                    <p className="text-sm text-amber-200 font-tajawal mt-1">
                      ما الممنوعات؟ (لا تشرح الباقي، توقف تماماً بعد السؤال، لا تنتقل حتى أفهم).
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setShowStep1Answer(false)}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  إخفاء الإجابة
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-600/30 cursor-pointer"
                >
                  <span>التالي: مواجهة المشاكل</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ======================================================== */}
      {/* STEP 2: BIG QUESTION TRAPS (ANSWER HIDDEN UNTIL CLICKED) */}
      {/* ======================================================== */}
      {activeStep === 2 && (
        <section className="rounded-3xl p-7 sm:p-10 glass-panel border border-rose-500/25 space-y-8 animate-fadeIn">
          {/* Huge Question */}
          <div className="text-center max-w-3xl mx-auto space-y-5 py-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>المرحلة الثانية · مواجهة المشاكل الكبرى</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white font-cairo leading-tight text-balance">
              لماذا تفشل الطرق العادية في المذاكرة مع الذكاء الاصطناعي؟
            </h2>

            {!showStep2Answer && (
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => setShowStep2Answer(true)}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white text-base font-bold transition-all flex items-center gap-2.5 mx-auto shadow-xl shadow-rose-600/30 cursor-pointer"
                >
                  <Eye className="w-5 h-5" />
                  <span>إظهار الإجابة</span>
                </button>
              </div>
            )}
          </div>

          {/* Revealed Answer: The Two Big Traps */}
          {showStep2Answer && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="rounded-2xl p-6 bg-amber-950/25 border border-amber-500/40 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 shrink-0">
                      <FileWarning className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-amber-300">المشكلة الأولى</span>
                      <h3 className="text-xl font-bold text-white font-cairo">
                        المقال الطويل والممل
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-tajawal">
                    أنه يعطيك <strong className="text-amber-300">"مقالاً طويلاً ومملاً"</strong> يشبه الكتب الجامدة دفعة واحدة، بدل أن يتفاعل معك خطوة بخطوة ويتأكد من فهمك!
                  </p>
                </div>

                <div className="rounded-2xl p-6 bg-rose-950/30 border border-rose-500/45 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 shrink-0">
                      <BookX className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-rose-400">المشكلة الثانية (الخطيرة)</span>
                      <h3 className="text-xl font-bold text-white font-cairo">
                        مخالفة الدرس المدرسي وتشتيتك
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-tajawal">
                    أنه قد يعطيك معلومات أو عناوين <strong className="text-rose-300">غير مطابقة لما يوجد في درسك المدرسي الحقيقي</strong>، مما يشتتك عن أستاذك ومنهجك!
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep(1)}
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>السابق</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveStep(3)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-violet-600/30 cursor-pointer"
                >
                  <span>التالي: قالب المعلم الخصوصي</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ======================================================== */}
      {/* STEP 3: EXACT MASTER PROMPT BLOCK (NO INPUTS, COLOR-CODED) */}
      {/* ======================================================== */}
      {activeStep === 3 && (
        <section className="rounded-3xl p-6 sm:p-8 glass-panel-elevated border border-violet-500/35 space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div className="space-y-1">
              <div className="text-xs text-cyan-300 font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-violet-400" />
                <span>المرحلة الثالثة · الحل السحري الجاهز</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white font-cairo">
                قالب المعلم الخصوصي (الثالثة إعدادي)
              </h2>
            </div>

            <button
              type="button"
              onClick={handleCopyTutor}
              className={`px-5 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 shadow-lg ${
                copiedTutor
                  ? 'bg-emerald-600 text-white shadow-emerald-500/30'
                  : 'bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-blue-600/30'
              }`}
            >
              {copiedTutor ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>تم نسخ البرومبت!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>نسخ البرومبت</span>
                </>
              )}
            </button>
          </div>

          {/* Color Key Legend for Prompt Parts */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-tajawal">
            <span className="text-slate-400 font-bold">ألوان أجزاء البرومبت:</span>
            <span className="text-blue-300 font-bold">● التعريف والدور</span>
            <span className="text-violet-300 font-bold">● السياق ومعلومات الدرس</span>
            <span className="text-amber-300 font-bold">● الأوامر والقيود الإلزامية</span>
            <span className="text-emerald-300 font-bold">● أمر الانطلاق</span>
          </div>

          {/* Exact Prompt in ONE Clean Frosted Block — Color-Coded by Pillar */}
          <div
            dir="rtl"
            className="rounded-2xl p-6 sm:p-7 bg-[#060919]/95 border border-violet-400/35 glass-glow-violet font-tajawal text-sm sm:text-base leading-relaxed space-y-4 text-right select-text"
          >
            {/* التعريف والدور (Blue) */}
            <p className="text-blue-300 font-bold">
              أنت معلمي الخصوصي الذكي والبارع في تدريج الدروس لمستوى "الثالثة إعدادي" (وفق مقررات وزارة التربية والتعليم). دورك هو تدريسي خطوة بخطوة بطريقة ممتعة وتفاعلية.
            </p>

            {/* السياق ومعلومات الدرس (Violet) */}
            <div className="text-violet-300 font-semibold whitespace-pre-line">
              {`معلومات درسي:
- المادة: [ضع المادة]
- عنوان الدرس: [ضع العنوان]
- العناوين الكبرى في الدرس:
  1- "ضع العناوين الكبرى بالترتيب"`}
            </div>

            {/* الأوامر والقيود الإلزامية (Amber) */}
            <div className="text-amber-300 font-semibold whitespace-pre-line">
              {`قواعدك الإلزامية لكل جزء:
1. ابدأ بـ "مثال واقعي" قصير جداً ومبسط لتقريب الفكرة فقط.
2. مباشرة بعد المثال، قدم **القاعدة العلمية الرسمية والمعلومات الأساسية** الخاصة بالمنهج المدرسي لهذا العنوان بوضوح (المصطلحات، الرموز، والتعاريف).
3. اطرح عليّ سؤالاً فورياً واحداً لأختبر فهمي للقاعدة، وتوقف تماماً (لا تشرح الباقي).
4. إذا أخطأت، صحح لي بأسلوب أبسط وأعد الشرح، ولا تنتقل للعنوان الموالي إلا إذا فهمت جيداً.
5. وعند الانتهاء اعطني فلاش كارد و اختصر فيها الدرس كاملا ضعها في بلوك`}
            </div>

            {/* أمر الانطلاق (Emerald) */}
            <p className="text-emerald-300 font-bold">
              ابدأ الآن بالترحيب بي، ثم اطرح المثال والقاعدة العلمية للعنوان الأول (المفاهيم) فقط!
            </p>
          </div>

          {/* Step 3 Footer Navigation */}
          <div className="pt-2 flex items-center justify-between gap-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => setActiveStep(2)}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>السابق: مواجهة المشاكل</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveStep(4)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              <span>التالي: سر صانع البرومبتات (Meta-Prompt)</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* STEP 4: META-PROMPT (TINY PROMPT -> HUGE PROMPT!)         */}
      {/* ======================================================== */}
      {activeStep === 4 && (
        <section className="rounded-3xl p-7 sm:p-10 glass-panel-elevated border border-blue-500/35 space-y-8 animate-fadeIn">
          {/* Big Question First */}
          <div className="text-center max-w-3xl mx-auto space-y-5 py-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-violet-300">
              <Wand2 className="w-4 h-4 text-blue-400" />
              <span>المرحلة الرابعة · القالب المصغّر لصناعة البرومبتات</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white font-cairo leading-tight text-balance">
              لماذا لا نصنع برومبت يصنع لك أي برومبت تريده في أي مجال؟
            </h2>

            {!showStep4Answer && (
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => setShowStep4Answer(true)}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-base font-bold transition-all flex items-center gap-2.5 mx-auto shadow-xl shadow-blue-600/30 cursor-pointer"
                >
                  <Eye className="w-5 h-5" />
                  <span>إظهار الإجابة</span>
                </button>
              </div>
            )}
          </div>

          {/* Revealed Explanation + Tiny Magic Prompt + Generated Huge Prompt Demo */}
          {showStep4Answer && (
            <div className="space-y-6 animate-fadeIn">
              {/* Why we need this */}
              <div className="rounded-2xl p-6 bg-blue-950/30 border border-blue-500/40 glass-glow-blue space-y-3">
                <h3 className="text-lg sm:text-xl font-bold text-blue-300 font-cairo">
                  السبب: اختصار الوقت وبناء برومبتات عملاقة من سطر واحد!
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-tajawal">
                  بدل أن تتعب في كتابة برومبت طويل ومعقد كل مرة من الصفر، نضع قالباً <strong>جد صغير وبسيط</strong> يطلب من الذكاء الاصطناعي نفسه أن يتصرف كمهندس أوامر، فيأخذ فكرتك البسيطة ويبني لك منها <strong>برومبتاً احترافياً كاملاً</strong> في أي مجال تريده (الدراسة، البرمجة، التصميم، التلخيص، اللغات...).
                </p>

                {!showMetaTemplate && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setShowMetaTemplate(true)}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-violet-600/25 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>إظهار القالب السحري الصغير</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Tiny Magic Prompt Block */}
              {showMetaTemplate && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="rounded-2xl p-6 bg-[#060919]/95 border border-violet-400/40 glass-glow-violet space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                      <div>
                        <span className="text-xs font-bold text-violet-300">القالب السحري الصغير (صانع البرومبتات)</span>
                        <h4 className="text-base font-bold text-white font-cairo">
                          3 أسطر فقط تصنع لك برومبتاً عملاقاً!
                        </h4>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyMeta}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                          copiedMeta
                            ? 'bg-emerald-600 text-white'
                            : 'bg-blue-600 hover:bg-blue-500 text-white'
                        }`}
                      >
                        {copiedMeta ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedMeta ? 'تم النسخ!' : 'نسخ القالب الصغير'}</span>
                      </button>
                    </div>

                    <div className="font-tajawal text-sm sm:text-base leading-relaxed space-y-2 text-right select-text">
                      <p className="text-blue-300 font-bold">
                        أنت خبير محترف في هندسة الأوامر (Prompt Engineering).
                      </p>
                      <p className="text-amber-300 font-semibold">
                        مهمتك: حوّل فكرتي البسيطة إلى برومبت احترافي ضخم ومتكامل بأركانه الأربعة (الدور، السياق، المهمة، القيود) وصيغة إخراج واضحة.
                      </p>
                      <p className="text-violet-300 font-semibold">
                        فكرتي البسيطة هي: "[اكتب مجالك أو طلبك البسيط هنا]"
                      </p>
                    </div>
                  </div>

                  {/* Generate Huge Prompt Button */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setShowGeneratedHugePrompt((prev) => !prev)}
                      className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 text-white text-sm font-bold transition-all inline-flex items-center gap-2 shadow-xl shadow-blue-600/30 cursor-pointer"
                    >
                      <Zap className="w-4 h-4" />
                      <span>
                        {showGeneratedHugePrompt
                          ? 'إخفاء نتيجة التوليد'
                          : 'شاهد النتيجة: كيف يتحول القالب الصغير إلى برومبت ضخم عند التوليد ⚡'}
                      </span>
                    </button>
                  </div>

                  {/* Example of Huge Generated Prompt */}
                  {showGeneratedHugePrompt && (
                    <div className="rounded-2xl p-6 bg-[#080d22] border border-cyan-400/35 space-y-4 animate-fadeIn">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                        <span className="text-xs font-bold text-cyan-300">
                          مثال: أدخلنا في القالب الصغير 4 كلمات فقط ← "مساعدي لتعلم اللغة الإنجليزية"
                        </span>
                        <span className="text-xs font-mono text-emerald-300 font-bold">
                          البرومبت الضخم المُولَّد تلقائياً ✓
                        </span>
                      </div>

                      <div className="text-xs sm:text-sm leading-relaxed font-tajawal text-slate-200 space-y-2.5 bg-black/40 p-5 rounded-xl border border-white/10">
                        <p className="text-blue-300 font-bold">
                          1. الدور (Persona): تصرف كأنك أستاذ لغات معتمد دولياً (TESOL) وخبير في تدريس اللغة الإنجليزية لطلاب الإعدادي بأسلوب المحادثة الطبيعية والألعاب اللغوية.
                        </p>
                        <p className="text-violet-300 font-semibold">
                          2. السياق (Context): أنا تلميذ مستواي مبتدئ إلى متوسط، أتعلم الإنجليزية من الصفر لتطوير مهارات التحدث، القراءة، والقواعد الأساسية دون تعقيد أكاديمي.
                        </p>
                        <p className="text-cyan-200 font-semibold">
                          3. المهمة (Task): صمّم معي جلسة يومية من 10 دقائق تتضمن: 5 مفردات جديدة مع نطقها وجمل من الحياة اليومية، ثم حواراً قصيراً تلعب فيه دور متحدث أصلي وتطلب مني الرد بالإنجليزية.
                        </p>
                        <p className="text-amber-300 font-semibold">
                          4. القيود (Constraints): يُمنع استخدام جمل طويلة أو مصطلحات معقدة، صحح أخطائي الإملائية بلطف مع ذكر السبب بالعربية، لا تنتقل للدرس التالي إلا بعد أن أنجح في اختبار من 3 أسئلة سريعة، وفي الختام أنشئ جدولاً منظماً لمراجعة الكلمات الجديدة.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 4 Footer Navigation */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep(3)}
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>السابق: قالب المعلم الخصوصي</span>
                </button>

                <div className="flex items-center gap-2.5">
                  {onNextSlide ? (
                    <button
                      type="button"
                      onClick={onNextSlide}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-600/30 cursor-pointer"
                    >
                      <span>التالي: تطبيق عملي (برومبت يصنع برومبت)</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onRestartPresentation}
                      className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>العودة لبداية العرض</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
