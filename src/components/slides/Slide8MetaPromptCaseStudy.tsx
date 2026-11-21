import React, { useState } from 'react';
import {
  Car,
  CreditCard,
  ShieldAlert,
  ShieldCheck,
  Server,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Wand2,
  Code2,
  Play,
  Lock,
  Quote
} from 'lucide-react';
import { IMAGES } from '../../constants/images';

interface Slide8Props {
  onRestartPresentation: () => void;
  onPrevSlide: () => void;
  onNextSlide?: () => void;
}

interface LuxuryCar {
  id: string;
  name: string;
  specs: string;
  priceMad: string;
  image: string;
}

const LUXURY_CARS: LuxuryCar[] = [
  {
    id: 'audi',
    name: 'Audi e-tron GT',
    specs: 'كهربائية بالكامل · 523 حصان',
    priceMad: '1,250,000 د.م',
    image: IMAGES.audiEtron
  },
  {
    id: 'mercedes',
    name: 'Mercedes-AMG G63',
    specs: 'V8 Biturbo · دفع رباعي فاخر',
    priceMad: '2,450,000 د.م',
    image: IMAGES.mercedesG63
  },
  {
    id: 'porsche',
    name: 'Porsche Cayenne Turbo',
    specs: 'سقف بانورامي · 0-100 في 3.9 ث',
    priceMad: '1,680,000 د.م',
    image: IMAGES.porscheCayenne
  }
];

export const Slide8MetaPromptCaseStudy: React.FC<Slide8Props> = ({
  onRestartPresentation,
  onPrevSlide,
  onNextSlide
}) => {
  // Interactive Progression Stages:
  // 1: Example 1 - Human Prompt (4 pillars) + Button to build Site #1
  // 2: Example 1 - Generated Luxury Car Store #1 (fake payment always succeeds!) + Button outside to see the problem
  // 3: Example 2 - Meta-Prompt ("Prompt that writes a Prompt") + Button to generate Technical Prompt
  // 4: Example 2 - Generated Technical E-Commerce Prompt (Server Requests + Mastercard verification) + Button to build Site #2
  // 5: Example 2 - Generated Luxury Car Store #2 (Server rejects fake card!) + Final Summary Quote Reveal
  const [stage, setStage] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Example 1 states
  const [selectedCar1, setSelectedCar1] = useState<LuxuryCar>(LUXURY_CARS[0]);
  const [cardNumber1, setCardNumber1] = useState<string>('5412 0000 0000 9999');
  const [cardExpiry1, setCardExpiry1] = useState<string>('08/29');
  const [cardCvv1, setCardCvv1] = useState<string>('000');
  const [payment1Result, setPayment1Result] = useState<'idle' | 'success'>('idle');
  const [showProblemExplanation, setShowProblemExplanation] = useState<boolean>(false);

  // Example 2 states
  const [selectedCar2, setSelectedCar2] = useState<LuxuryCar>(LUXURY_CARS[1]);
  const [cardNumber2, setCardNumber2] = useState<string>('5412 7512 3412 8890');
  const [cardExpiry2, setCardExpiry2] = useState<string>('11/28');
  const [cardCvv2, setCardCvv2] = useState<string>('412');
  const [payment2Status, setPayment2Status] = useState<'idle' | 'checking' | 'declined'>('idle');
  const [showFinalQuote, setShowFinalQuote] = useState<boolean>(false);

  const handlePay1 = (e: React.FormEvent) => {
    e.preventDefault();
    setPayment1Result('success');
  };

  const handlePay2 = (e: React.FormEvent) => {
    e.preventDefault();
    setPayment2Status('checking');
    setTimeout(() => {
      setPayment2Status('declined');
    }, 650);
  };

  const resetAll = () => {
    setStage(1);
    setPayment1Result('idle');
    setShowProblemExplanation(false);
    setPayment2Status('idle');
    setShowFinalQuote(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-7 glass-panel-elevated border border-blue-500/30 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
          <div className="space-y-2 max-w-2xl text-center sm:text-right">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-blue-300 font-medium">
              <Wand2 className="w-4 h-4 text-violet-400 shrink-0" />
              <span>الحصة الثانية · تطبيق عملي بمثالين</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>سر هندسة البرومبتات</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-cairo leading-snug text-balance">
              لماذا نحتاج{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 via-cyan-300 to-violet-400">
                برومبت يصنع لنا برومبت؟
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-tajawal leading-relaxed">
              مقارنة حية بين برومبت كتبه إنسان مباشرةً، وبين برومبت احترافي ولّده «صانع البرومبتات» لموقع تجارة إلكترونية.
            </p>
          </div>

          {/* Interactive Stage Switcher */}
          <div className="flex flex-col gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-1 p-1.5 bg-white/[0.04] border border-white/10 rounded-2xl backdrop-blur-md">
              {[
                { id: 1 as const, label: '١. برومبت الإنسان' },
                { id: 2 as const, label: '٢. الموقع الوهمي' },
                { id: 3 as const, label: '٣. صانع البرومبت' },
                { id: 4 as const, label: '٤. البرومبت البرمجي' },
                { id: 5 as const, label: '٥. الموقع الحقيقي' }
              ].map((tab) => {
                const isActive = stage === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStage(tab.id)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/30'
                        : stage > tab.id
                        ? 'bg-blue-500/15 text-blue-300 hover:bg-blue-500/25'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-mono tabular-nums">
              <span>الخطوة {stage} من 5</span>
              <button
                type="button"
                onClick={resetAll}
                className="hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>إعادة التجربة</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* STAGE 1: EXAMPLE 1 - HUMAN PROMPT WITH THE 4 PILLARS              */}
      {/* ================================================================= */}
      {stage === 1 && (
        <section className="rounded-3xl p-6 sm:p-8 glass-panel border border-amber-500/25 space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="space-y-1">
              <span className="text-xs font-bold text-amber-300">المثال الأول · محاولة الإنسان العادية</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white font-cairo">
                برومبت كتبه شخص بالأركان الأربعة لصناعة متجر سيارات فاخرة
              </h2>
            </div>
            <span className="text-xs font-mono text-amber-300">برومبت بشري مباشر</span>
          </div>

          {/* Human Prompt Block */}
          <div className="rounded-2xl p-6 bg-[#070b1d] border border-white/15 space-y-3 text-sm sm:text-base leading-relaxed font-tajawal">
            <p className="text-blue-300 font-bold">
              الدور: تصرف كأنك مطور ومصمم مواقع تجارة إلكترونية محترف.
            </p>
            <p className="text-violet-300 font-semibold">
              السياق: أريد إنشاء موقع إلكتروني لبيع السيارات الفاخرة في المغرب بالدرهم المغربي (د.م).
            </p>
            <p className="text-cyan-200 font-semibold">
              المهمة: صمم صفحة عرض جميلة تحتوي على السيارات الفخمة، الأسعار، ونموذج دفع بالبطاقة البنكية لإتمام الشراء فوراً.
            </p>
            <p className="text-amber-300 font-semibold">
              القيود: استخدم تصميماً داكناً أنيقاً باللغة العربية، واجعل تجربة الشراء سريعة وسهلة للمستخدم.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-slate-300 font-tajawal">
            للوهلة الأولى يبدو هذا البرومبت ممتازاً ومكتملاً بالأركان الأربعة! لكن دعونا نضغط على الزر لنرى الموقع الذي سيصنعه الذكاء الاصطناعي...
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => {
                setPayment1Result('idle');
                setShowProblemExplanation(false);
                setStage(2);
              }}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-bold transition-all flex items-center gap-2 shadow-xl shadow-blue-600/30 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>صناعة الموقع الإلكتروني الآن</span>
            </button>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* STAGE 2: EXAMPLE 1 - GENERATED LUXURY STORE + FAKE PAYMENT TRAP   */}
      {/* ================================================================= */}
      {stage === 2 && (
        <div className="space-y-6 animate-fadeIn">
          {/* Simulated E-Commerce Website Frame */}
          <section className="rounded-3xl p-5 sm:p-7 bg-[#090e22] border border-cyan-500/35 shadow-2xl space-y-6">
            {/* Browser Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300">
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-cyan-400" />
                <span className="font-bold text-white font-cairo">Motors Elite Maroc</span>
                <span className="text-slate-500 hidden sm:inline">· https://motors-elite-demo.ma</span>
              </div>
              <span className="text-emerald-300 text-[11px]">متجر السيارات الفاخرة</span>
            </div>

            {/* Luxury Cars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {LUXURY_CARS.map((car) => {
                const isSelected = selectedCar1.id === car.id;
                return (
                  <div
                    key={car.id}
                    onClick={() => {
                      setSelectedCar1(car);
                      setPayment1Result('idle');
                    }}
                    className={`rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-cyan-400 bg-cyan-950/25 shadow-lg shadow-cyan-500/15'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                    }`}
                  >
                    <div className="aspect-[16/10] bg-black overflow-hidden relative">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <h3 className="text-sm font-bold text-white font-cairo">{car.name}</h3>
                      <p className="text-xs text-slate-400">{car.specs}</p>
                      <div className="flex items-center justify-between pt-2 border-t border-white/10">
                        <span className="text-sm font-bold text-cyan-300 font-mono tabular-nums">
                          {car.priceMad}
                        </span>
                        <span className="text-xs font-semibold text-blue-300">
                          {isSelected ? 'مختارة للدفع ✓' : 'اختر للشراء'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Checkout Form (No Backend Validation!) */}
            <div className="rounded-2xl p-5 bg-white/[0.03] border border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-5 space-y-2">
                <div className="flex items-center gap-2 text-xs text-cyan-300 font-bold">
                  <CreditCard className="w-4 h-4" />
                  <span>بوابة الدفع الإلكتروني بالبطاقة البنكية</span>
                </div>
                <h4 className="text-lg font-bold text-white font-cairo">
                  إتمام شراء: {selectedCar1.name}
                </h4>
                <p className="text-sm font-mono text-emerald-300 font-bold tabular-nums">
                  المبلغ المطلوب: {selectedCar1.priceMad}
                </p>
                <p className="text-xs text-slate-400 font-tajawal">
                  جرّب إدخال أي أرقام بطاقة عشوائية أو وهمية واضغط "ادفع الآن":
                </p>
              </div>

              <form onSubmit={handlePay1} className="lg:col-span-7 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-3">
                    <label htmlFor="card-1" className="block text-[11px] text-slate-400 mb-1">
                      رقم البطاقة البنكية (جرّب أي رقم وهمي!)
                    </label>
                    <input
                      id="card-1"
                      type="text"
                      dir="ltr"
                      value={cardNumber1}
                      onChange={(e) => {
                        setCardNumber1(e.target.value);
                        setPayment1Result('idle');
                      }}
                      className="w-full bg-[#060919] border border-white/15 focus:border-cyan-400 rounded-xl px-3.5 py-2 text-sm text-white font-mono outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="exp-1" className="block text-[11px] text-slate-400 mb-1">
                      تاريخ الانتهاء
                    </label>
                    <input
                      id="exp-1"
                      type="text"
                      dir="ltr"
                      value={cardExpiry1}
                      onChange={(e) => setCardExpiry1(e.target.value)}
                      className="w-full bg-[#060919] border border-white/15 focus:border-cyan-400 rounded-xl px-3.5 py-2 text-sm text-white font-mono outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cvv-1" className="block text-[11px] text-slate-400 mb-1">
                      CVV
                    </label>
                    <input
                      id="cvv-1"
                      type="text"
                      dir="ltr"
                      value={cardCvv1}
                      onChange={(e) => setCardCvv1(e.target.value)}
                      className="w-full bg-[#060919] border border-white/15 focus:border-cyan-400 rounded-xl px-3.5 py-2 text-sm text-white font-mono outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-sm font-bold transition-all cursor-pointer"
                >
                  تأكيد الدفع الآن ({selectedCar1.priceMad})
                </button>

                {payment1Result === 'success' && (
                  <div className="p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-xs sm:text-sm font-bold flex items-center gap-2 animate-fadeIn">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>
                      تم الدفع بنجاح! مبروك عليك سيارة {selectedCar1.name}، سيتم شحنها غداً!
                    </span>
                  </div>
                )}
              </form>
            </div>
          </section>

          {/* OUTSIDE THE WEBSITE: Button to Reveal the Huge Problem */}
          <div className="rounded-3xl p-6 glass-panel border border-rose-500/30 space-y-5 text-center">
            {!showProblemExplanation ? (
              <div className="space-y-3">
                <p className="text-sm text-slate-300 font-tajawal">
                  انتظر لحظة! الموقع جميل والصور فاخرة... لكن هل لاحظت الكارثة التي حدثت عند الدفع ببطاقة وهمية؟
                </p>
                <button
                  type="button"
                  onClick={() => setShowProblemExplanation(true)}
                  className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white text-sm font-bold transition-all inline-flex items-center gap-2 shadow-xl shadow-rose-600/30 cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>اضغط هنا لنرى ما هي المشكلة الكبرى!</span>
                </button>
              </div>
            ) : (
              <div className="space-y-5 text-right animate-fadeIn">
                <div className="flex items-start gap-3.5 p-5 rounded-2xl bg-rose-950/35 border border-rose-500/45">
                  <ShieldAlert className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-rose-300 font-cairo">
                      المشكلة العظيمة: موقع جميل.. لكن بدون منطق برمجي حقيقي!
                    </h3>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-tajawal">
                      البرومبت الذي كتبه الإنسان حدد للذكاء الاصطناعي أن يصنع «مظهراً» لموقع تجارة إلكترونية <strong className="text-white">بدون المنطق البرمجي (Backend & Validation Logic)</strong> الذي يصلح لمواقع التجارة الإلكترونية! لذلك صنع لك زراً وهمياً يظهر رسالة <span className="text-emerald-300">"تم الدفع بنجاح"</span> حتى لو أدخلت أرقاماً مزيفة، دون أي اتصال بالخوادم أو البنوك!
                    </p>
                    <p className="text-sm font-bold text-blue-300 font-tajawal pt-1">
                      وهذا مشكل عظيم جداً: كيف نطلب منطقاً برمجياً احترافياً ونحن قد لا نعرف كل تفاصيل تقنيات الدفع والخوادم؟ هنا نحتاج أن نصنع «برومبت يصنع لنا برومبت»!
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStage(1)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span>العودة للبرومبت الأول</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStage(3)}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-600/30 cursor-pointer"
                  >
                    <span>المثال الثاني: إظهار برومبت صناعة البرومبت</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* STAGE 3: EXAMPLE 2 - SHOW THE META-PROMPT                         */}
      {/* ================================================================= */}
      {stage === 3 && (
        <section className="rounded-3xl p-6 sm:p-8 glass-panel-elevated border border-violet-500/35 space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="space-y-1">
              <span className="text-xs font-bold text-violet-300">المثال الثاني · الحل الهندسي الذكي</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white font-cairo">
                برومبت صناعة البرومبت (لإنتاج برومبت متوافق مع المنطق البرمجي)
              </h2>
            </div>
            <span className="text-xs font-mono text-blue-300">Meta-Prompt</span>
          </div>

          <p className="text-sm text-slate-300 font-tajawal leading-relaxed">
            بدلاً من أن نحاول تخمين تفاصيل الأمان والخوادم بأنفسنا، نكتب هذا البرومبت الصغير للذكاء الاصطناعي كي يصنع لنا أولاً <strong className="text-white">برومبتاً تقنياً متكاملاً</strong> متوافقاً مع منطق مواقع التجارة الإلكترونية:
          </p>

          <div className="rounded-2xl p-6 bg-[#060919]/95 border border-violet-400/40 glass-glow-violet font-tajawal text-sm sm:text-base leading-relaxed space-y-3">
            <p className="text-blue-300 font-bold">
              أنت مهندس برمجيات معماري (Senior Solutions Architect) وخبير في هندسة الأوامر لأنظمة التجارة الإلكترونية.
            </p>
            <p className="text-violet-300 font-semibold">
              مهمتك: اصنع لي برومبتاً تقنياً متكاملاً ومفصلاً لبناء موقع تجارة إلكترونية حقيقي لبيع السيارات الفاخرة في المغرب.
            </p>
            <p className="text-amber-300 font-semibold">
              الشرط الإلزامي: يجب أن يتضمن البرومبت الذي ستصنعه التقنيات المطلوبة، والمنطق البرمجي الكامل للتحقق من الدفع عبر إرسال طلبات (Requests) إلى الخوادم وبوابات الدفع للتأكد من وجود بطاقة Mastercard وصلاحيتها قبل قبول أي عملية شراء.
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStage(2)}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>السابق</span>
            </button>

            <button
              type="button"
              onClick={() => setStage(4)}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm font-bold transition-all flex items-center gap-2 shadow-xl shadow-violet-600/30 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>توليد البرومبت البرمجي المتكامل ➔</span>
            </button>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* STAGE 4: GENERATED TECHNICAL PROMPT (TECH STACK & SERVER REQUEST) */}
      {/* ================================================================= */}
      {stage === 4 && (
        <section className="rounded-3xl p-6 sm:p-8 glass-panel-elevated border border-blue-500/40 space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="space-y-1">
              <span className="text-xs font-bold text-cyan-300">نتيجة برومبت صناعة البرومبت ✓</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white font-cairo">
                البرومبت الهندسي المتكامل المُولَّد (بمنطق الخوادم والأمان)
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
              <Server className="w-4 h-4" />
              <span>متوافق مع المنطق البرمجي</span>
            </div>
          </div>

          {/* Generated Technical Prompt Block */}
          <div className="rounded-2xl p-6 bg-[#060a1c] border border-blue-400/35 space-y-4 text-xs sm:text-sm leading-relaxed font-tajawal">
            <div className="flex items-center gap-2 text-blue-300 font-bold">
              <Code2 className="w-4 h-4" />
              <span>نص البرومبت الذي ولّده الذكاء الاصطناعي لبناء المتجر:</span>
            </div>

            <div className="space-y-3 text-slate-200">
              <p>
                <strong className="text-blue-300">1. المعمارية والتقنيات (Tech Stack): </strong>
                ابني متجر سيارات فاخرة باستخدام واجهة React وواجهة خادم خلفية (Node.js / Express API) وقاعدة بيانات لحفظ الطلبات، ولا تعتمد على بيانات وهمية في المتصفح.
              </p>
              <p>
                <strong className="text-violet-300">2. منطق التحقق من البطاقة عبر الخوادم (Server Request Logic): </strong>
                عند إدخال المستخدم لبطاقة <strong className="text-white">Mastercard أو Visa</strong>، يُمنع إظهار نجاح الدفع من المتصفح مباشرة! يجب إرسال طلب مشفر (<span className="font-mono text-cyan-300" dir="ltr">POST /api/payments/verify</span>) إلى خادم المتجر ثم إلى خوادم البنك وبوابة الدفع (Payment Gateway).
              </p>
              <p>
                <strong className="text-amber-300">3. التحقق الصارم والرفض الفوري (Error Handling): </strong>
                يجب أن يتحقق الخادم من خوارزمية البطاقة، تاريخ الصلاحية، و<strong>هل البطاقة موجودة ومسجلة فعلياً في خوادم البنك وبها رصيد كافٍ أم لا</strong>. إذا كانت البطاقة غير موجودة أو غير صالحة، يرجع الخادم رمز خطأ (<span className="font-mono text-rose-300" dir="ltr">402 Card Declined</span>) ويرفض العملية فوراً!
              </p>
              <p>
                <strong className="text-emerald-300">4. التوثيق والأمان: </strong>
                لا تُصدر فاتورة أو تأكيد شحن للسيارة إلا بعد استلام توقيع نجاح موثق (Transaction Token) من خادم الدفع الحقيقي.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStage(3)}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>السابق</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setPayment2Status('idle');
                setShowFinalQuote(false);
                setStage(5);
              }}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 text-white text-sm font-bold transition-all flex items-center gap-2 shadow-xl shadow-blue-600/30 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>تجربة صناعة الموقع بهذا البرومبت الاحترافي ➔</span>
            </button>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* STAGE 5: EXAMPLE 2 - REAL SERVER-VALIDATED STORE + FINAL QUOTE    */}
      {/* ================================================================= */}
      {stage === 5 && (
        <div className="space-y-6 animate-fadeIn">
          {/* Simulated Validated E-Commerce Website Frame */}
          <section className="rounded-3xl p-5 sm:p-7 bg-[#090e22] border border-blue-500/40 shadow-2xl space-y-6">
            {/* Browser Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-white font-cairo">Motors Elite Maroc</span>
                <span className="text-slate-500 hidden sm:inline">· https://motors-elite.ma</span>
              </div>
              <span className="text-blue-300 text-[11px] flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5" />
                <span>متصل بخوادم التحقق البنكي (API Active)</span>
              </span>
            </div>

            {/* Luxury Cars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {LUXURY_CARS.map((car) => {
                const isSelected = selectedCar2.id === car.id;
                return (
                  <div
                    key={car.id}
                    onClick={() => {
                      setSelectedCar2(car);
                      setPayment2Status('idle');
                    }}
                    className={`rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-blue-400 bg-blue-950/25 shadow-lg shadow-blue-500/15'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                    }`}
                  >
                    <div className="aspect-[16/10] bg-black overflow-hidden relative">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <h3 className="text-sm font-bold text-white font-cairo">{car.name}</h3>
                      <p className="text-xs text-slate-400">{car.specs}</p>
                      <div className="flex items-center justify-between pt-2 border-t border-white/10">
                        <span className="text-sm font-bold text-cyan-300 font-mono tabular-nums">
                          {car.priceMad}
                        </span>
                        <span className="text-xs font-semibold text-blue-300">
                          {isSelected ? 'مختارة للدفع ✓' : 'اختر للشراء'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Server-Validated Checkout Form */}
            <div className="rounded-2xl p-5 bg-white/[0.03] border border-blue-500/30 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-5 space-y-2">
                <div className="flex items-center gap-2 text-xs text-blue-300 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>بوابة دفع محمية بطلب خادم (Mastercard / Visa)</span>
                </div>
                <h4 className="text-lg font-bold text-white font-cairo">
                  إتمام شراء: {selectedCar2.name}
                </h4>
                <p className="text-sm font-mono text-cyan-300 font-bold tabular-nums">
                  المبلغ المطلوب: {selectedCar2.priceMad}
                </p>
                <p className="text-xs text-slate-300 font-tajawal">
                  أدخل بيانات البطاقة الإلكترونية وجرّب الدفع الآن لترى كيف يتصرف الموقع الذكي:
                </p>
              </div>

              <form onSubmit={handlePay2} className="lg:col-span-7 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-3">
                    <label htmlFor="card-2" className="block text-[11px] text-slate-400 mb-1">
                      رقم البطاقة الإلكترونية (Mastercard / Visa)
                    </label>
                    <input
                      id="card-2"
                      type="text"
                      dir="ltr"
                      value={cardNumber2}
                      onChange={(e) => {
                        setCardNumber2(e.target.value);
                        setPayment2Status('idle');
                      }}
                      className="w-full bg-[#060919] border border-white/15 focus:border-blue-400 rounded-xl px-3.5 py-2 text-sm text-white font-mono outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="exp-2" className="block text-[11px] text-slate-400 mb-1">
                      تاريخ الانتهاء
                    </label>
                    <input
                      id="exp-2"
                      type="text"
                      dir="ltr"
                      value={cardExpiry2}
                      onChange={(e) => setCardExpiry2(e.target.value)}
                      className="w-full bg-[#060919] border border-white/15 focus:border-blue-400 rounded-xl px-3.5 py-2 text-sm text-white font-mono outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cvv-2" className="block text-[11px] text-slate-400 mb-1">
                      CVV
                    </label>
                    <input
                      id="cvv-2"
                      type="text"
                      dir="ltr"
                      value={cardCvv2}
                      onChange={(e) => setCardCvv2(e.target.value)}
                      className="w-full bg-[#060919] border border-white/15 focus:border-blue-400 rounded-xl px-3.5 py-2 text-sm text-white font-mono outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={payment2Status === 'checking'}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 text-white text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {payment2Status === 'checking' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>جاري إرسال Request إلى خوادم البنك للتحقق من البطاقة...</span>
                    </>
                  ) : (
                    <span>تأكيد الدفع عبر الخادم ({selectedCar2.priceMad})</span>
                  )}
                </button>

                {payment2Status === 'declined' && (
                  <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-500/60 text-rose-200 text-xs sm:text-sm space-y-1.5 animate-fadeIn">
                    <div className="font-bold flex items-center gap-2 text-rose-300">
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                      <span>❌ عملية الدفع مرفوضة مباشرة! (402 Card Declined)</span>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      رفض الخادم هذه البطاقة الإلكترونية لأنها <strong>غير موجودة / غير مسجلة في خوادم البنك</strong>. لم يتم تمرير الطلب الوهمي!
                    </p>
                  </div>
                )}
              </form>
            </div>
          </section>

          {/* Grand Finale Summary Quote Reveal */}
          <div className="rounded-3xl p-6 sm:p-8 glass-panel-elevated border border-violet-500/35 text-center space-y-6">
            {!showFinalQuote ? (
              <div className="space-y-4">
                <p className="text-sm sm:text-base text-slate-200 font-tajawal">
                  وهكذا رأينا بالعين المجردة كيف حوّل صانع البرومبتات موقعاً وهمياً إلى نظام حقيقي يحمي نفسه!
                </p>
                <button
                  type="button"
                  onClick={() => setShowFinalQuote(true)}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-base font-bold transition-all inline-flex items-center gap-2.5 shadow-xl shadow-violet-600/35 cursor-pointer"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>اضغط هنا للخلاصة الذهبية للحصة الثانية</span>
                </button>
              </div>
            ) : (
              <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto py-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-300">
                  <Quote className="w-4 h-4 text-violet-400" />
                  <span>القاعدة الذهبية الكبرى</span>
                </div>

                <blockquote className="text-2xl sm:text-4xl font-black text-white font-cairo leading-snug text-balance">
                  "لا تطلب من الذكاء الاصطناعي أن ينفذ فكرتك قبل أن تجعله يفكر معك كخبير؛{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 via-cyan-300 to-violet-400">
                    فبرومبت يصنع لك برومبتاً يمنحك عقل المهندس، وقواعد الأمان، ومنطق التخصص في أي مجال قبل أن تبدأ!
                  </span>
                  "
                </blockquote>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onPrevSlide}
                    className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span>العودة لقالب المعلم الخصوصي</span>
                  </button>

                  <div className="flex items-center gap-2.5">
                    {onNextSlide && (
                      <button
                        type="button"
                        onClick={onNextSlide}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-blue-600/25 cursor-pointer"
                      >
                        <span>الأسبوع ٣: فرقة الـ AI</span>
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={onRestartPresentation}
                      className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>العودة لبداية العرض</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
