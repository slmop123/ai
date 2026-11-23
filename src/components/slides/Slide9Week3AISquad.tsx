import React, { useState } from 'react';
import {
  Users,
  Cpu,
  Brain,
  Sliders,
  Zap,
  SearchCheck,
  Crown,
  Sparkles,
  CheckCircle2,
  XCircle,
  Eye,
  RotateCcw,
  ArrowRight,
  LayoutGrid,
  Table2,
  ShieldCheck,
  ArrowLeft
} from 'lucide-react';

interface Slide9Props {
  onRestartPresentation: () => void;
  onPrevSlide: () => void;
  onNextSlide?: () => void;
}

interface SquadTool {
  id: 'claude' | 'chatgpt' | 'aistudio' | 'gemini' | 'perplexity';
  name: string;
  role: string;
  strength: string;
  bestFor: string;
  exampleUse: string;
  accentColor: string;
  borderGlow: string;
  badgeBg: string;
  icon: React.ReactNode;
}

interface ClassScenario {
  id: number;
  title: string;
  promptSituation: string;
  correctToolId: SquadTool['id'];
  reason: string;
}

const SQUAD_TOOLS: SquadTool[] = [
  {
    id: 'claude',
    name: 'Claude',
    role: 'يدك اليمنى والوسيط مع عملائك',
    strength: 'بناء الخطط والبرومبت (كتابة الخطة، التنظيم، والتزام صارم بالقيود)',
    bestFor: 'الوساطة بينك وبين عملائك وتحويل أفكارهم إلى خطة وبرومبت محكم',
    exampleUse: 'كلاود هو يدك اليمنى والوسيط بينك وبين عملائك؛ يفهم طلب العميل ويساعدك في بناء الخطة وصياغة البرومبت (كتابة الخطة، تقسيم المراحل، وضبط الشروط).',
    accentColor: 'text-violet-300',
    borderGlow: 'border-violet-500/45 shadow-lg shadow-violet-600/20',
    badgeBg: 'bg-violet-500/15 border-violet-400/30 text-violet-300',
    icon: <ShieldCheck className="w-5 h-5" />
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    role: 'العصف الذهني والمنطق',
    strength: 'مرونة عالية وتحليل متدرج',
    bestFor: 'توليد الأفكار وتبسيط المفاهيم المعقدة',
    exampleUse: 'عندما تبدأ من الصفر وتريد مناقشة 10 أفكار لمشروعك وتبسيط مفاهيمه.',
    accentColor: 'text-blue-300',
    borderGlow: 'border-blue-500/45 shadow-lg shadow-blue-600/20',
    badgeBg: 'bg-blue-500/15 border-blue-400/30 text-blue-300',
    icon: <Brain className="w-5 h-5" />
  },
  {
    id: 'aistudio',
    name: 'Google AI Studio',
    role: 'التجريب والتحكم والـ API',
    strength: 'تحكم دقيق بالإعدادات واختبار فوري',
    bestFor: 'ضبط البرومبتات وبناء النماذج الأولية',
    exampleUse: 'عندما تريد ضبط الـ System Instructions والحصول على كود جاهز للتطبيقات.',
    accentColor: 'text-cyan-300',
    borderGlow: 'border-cyan-500/45 shadow-lg shadow-cyan-600/20',
    badgeBg: 'bg-cyan-500/15 border-cyan-400/30 text-cyan-300',
    icon: <Sliders className="w-5 h-5" />
  },
  {
    id: 'gemini',
    name: 'Gemini',
    role: 'الاستخدام اليومي والبحث',
    strength: 'سرعة وتعددية في التعامل مع المدخلات',
    bestFor: 'المهام اليومية، التلخيص، والربط السريع',
    exampleUse: 'عندما ترفع صورة أو ملف PDF أو فيديو وتريد تلخيصاً سريعاً ومهام يومية.',
    accentColor: 'text-sky-300',
    borderGlow: 'border-sky-500/45 shadow-lg shadow-sky-600/20',
    badgeBg: 'bg-sky-500/15 border-sky-400/30 text-sky-300',
    icon: <Zap className="w-5 h-5" />
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    role: 'البحث الموثق بالمصادر',
    strength: 'إجابات مدعومة بمصادر قابلة للتحقق',
    bestFor: 'جمع المعلومات الحديثة والمراجع',
    exampleUse: 'عندما تبحث عن إحصائيات عام 2026 أو أخبار موثقة بروابط مباشرة.',
    accentColor: 'text-indigo-300',
    borderGlow: 'border-indigo-500/45 shadow-lg shadow-indigo-600/20',
    badgeBg: 'bg-indigo-500/15 border-indigo-400/30 text-indigo-300',
    icon: <SearchCheck className="w-5 h-5" />
  }
];

const CLASS_SCENARIOS: ClassScenario[] = [
  {
    id: 1,
    title: 'السيناريو 1',
    promptSituation: 'عميل طلب منك مشروعاً وتريد وسيطاً يساعدك في بناء الخطة والبرومبت (كتابة الخطة والشروط)',
    correctToolId: 'claude',
    reason: 'لأن Claude هو يدك اليمنى والوسيط بينك وبين عملائك؛ يتخصص في ترجمة طلب العميل وبناء الخطة وصياغة البرومبت (كتابة الخطة، توزيع المهام، وضبط القيود الصارمة) قبل التنفيذ.'
  },
  {
    id: 2,
    title: 'السيناريو 2',
    promptSituation: 'أريد مصادر قابلة للتحقق لموضوع حديث',
    correctToolId: 'perplexity',
    reason: 'لأن Perplexity مصمم للبحث الموثق بالمصادر، فيمنحك إجابات محدثة مدعومة بروابط ومراجع حقيقية يمكنك التحقق منها فوراً.'
  },
  {
    id: 3,
    title: 'السيناريو 3',
    promptSituation: 'أريد اختبار إعدادات وضبط نموذج أولي',
    correctToolId: 'aistudio',
    reason: 'لأن Google AI Studio يوفر بيئة متكاملة للتجريب والتحكم الدقيق بالإعدادات واختبار البرومبتات وبناء النماذج الأولية والـ API.'
  }
];

export const Slide9Week3AISquad: React.FC<Slide9Props> = ({
  onRestartPresentation,
  onPrevSlide,
  onNextSlide
}) => {
  // Active inspected tool in Part 1 & Part 2
  const [selectedToolId, setSelectedToolId] = useState<SquadTool['id']>('claude');
  // Toggle between Cards view and Full Table view in Part 2 (or highlight)
  const [matrixView, setMatrixView] = useState<'both' | 'table' | 'cards'>('both');

  // Part 3: Live class scenario switcher
  const [activeScenarioId, setActiveScenarioId] = useState<number>(1);
  const [guessedToolId, setGuessedToolId] = useState<SquadTool['id'] | null>(null);
  const [isScenarioRevealed, setIsScenarioRevealed] = useState<boolean>(false);

  const selectedTool = SQUAD_TOOLS.find((t) => t.id === selectedToolId) || SQUAD_TOOLS[0];
  const activeScenario = CLASS_SCENARIOS.find((s) => s.id === activeScenarioId) || CLASS_SCENARIOS[0];
  const scenarioCorrectTool = SQUAD_TOOLS.find((t) => t.id === activeScenario.correctToolId)!;

  const handleSelectScenario = (id: number) => {
    setActiveScenarioId(id);
    setGuessedToolId(null);
    setIsScenarioRevealed(false);
  };

  const handleGuessTool = (toolId: SquadTool['id']) => {
    setGuessedToolId(toolId);
    if (toolId === activeScenario.correctToolId) {
      setIsScenarioRevealed(true);
    }
  };

  return (
    <div className="space-y-7 animate-fadeIn font-cairo">
      {/* ========================================================= */}
      {/* SECTION HEADER: الأسبوع الثالث — لا أحد يعرف كل شيء       */}
      {/* ========================================================= */}
      <header className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/50 border border-white/15 relative overflow-hidden">
        <div className="absolute -top-28 -left-24 w-96 h-96 bg-[#3b82f6]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 right-1/4 w-80 h-80 bg-[#8b5cf6]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-3 text-center sm:text-right">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-blue-300 font-semibold">
            <Users className="w-4 h-4 text-violet-400 shrink-0" />
            <span>الأسبوع الثالث</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span>لا أحد يعرف كل شيء (توزيع الأدوار على الفرقة)</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white leading-snug text-balance">
            الأسبوع الثالث:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#3b82f6] via-cyan-300 to-[#8b5cf6]">
              لماذا لا يوجد ذكاء اصطناعي واحد لكل شيء؟
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-tajawal leading-relaxed max-w-3xl">
            كما في أي فريق عمل ناجح، لكل أداة تخصصها ونقطة قوتها؛ مهمتك كقائد هي توجيه الأداة المناسبة للمهمة المناسبة.
          </p>
        </div>
      </header>

      {/* ========================================================= */}
      {/* PART 1: THE CORE MENTAL MODEL (SQUAD / TEAM ARCHITECTURE) */}
      {/* ========================================================= */}
      <section className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-white/5 border border-white/15 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Mental Model Concept Block */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-bold text-blue-300 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-violet-400" />
              <span>المبدأ الذهبي · الصورة النمطية الذهنية</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
              بناء «فرقة الذكاء الاصطناعي» الذكية بدلاً من أداة واحدة
            </h2>

            <p className="text-sm text-slate-200 font-tajawal leading-relaxed">
              <strong className="text-white">الفكرة الأساسية: </strong>
              لا يمكن لأي شخص في الحياة أن يتقن كل المهارات بمستوى الخبير، وكذلك نماذج الذكاء الاصطناعي؛ كل نموذج يمتاز بقدرة تبرز في مهام معينة.
            </p>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2 text-xs sm:text-sm font-tajawal">
              <div className="font-bold text-violet-300">الترسيخ البصري للقائد:</div>
              <p className="text-slate-300 leading-relaxed">
                النجاح يأتي من <strong className="text-cyan-300">توزيع الأدوار كفرقة متخصصة</strong>: يكون فيها <strong className="text-violet-300">Claude يدك اليمنى والوسيط بينك وبين عملائك</strong> لبناء الخطة وصياغة البرومبت (كتابة الخطة، هيكلة المشروع...)، بينما تتولى بقية الأدوات العصف الذهني، التجريب، المهام اليومية، والبحث الموثق!
              </p>
            </div>
          </div>

          {/* Squad / Team Architecture Visual Diagram */}
          <div className="lg:col-span-7 rounded-2xl p-5 sm:p-6 backdrop-blur-xl bg-slate-950/60 border border-white/15 relative overflow-hidden space-y-5">
            {/* Leader + Right-Hand Claude Bridge */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <div className="flex flex-col items-center text-center space-y-1.5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] p-[1px] shadow-lg shadow-blue-500/30">
                  <div className="w-full h-full rounded-[15px] bg-[#070b1d] flex items-center justify-center">
                    <Crown className="w-6 h-6 text-cyan-300" />
                  </div>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-white">أنت: القائد</div>
                  <div className="text-[11px] text-slate-400 font-tajawal">تتواصل مع العميل</div>
                </div>
              </div>

              <div className="hidden sm:flex items-center text-violet-400 font-mono text-xs px-1">
                <span>⇄</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedToolId('claude')}
                className={`px-4 py-3 rounded-2xl border transition-all cursor-pointer text-right flex items-center gap-3 ${
                  selectedToolId === 'claude'
                    ? 'bg-gradient-to-l from-violet-600/30 to-blue-600/20 border-violet-400/60 shadow-lg shadow-violet-600/25'
                    : 'bg-white/5 border-white/15 hover:bg-white/10'
                }`}
              >
                <div className="p-2 rounded-xl bg-violet-500/20 border border-violet-400/30 text-violet-300 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-violet-300">
                    Claude · يدك اليمنى والوسيط مع عملائك
                  </div>
                  <div className="text-[11px] text-slate-200 font-tajawal">
                    يساعدك في بناء البرومبت (كتابة الخطة، التنظيم، وتحديد الشروط)
                  </div>
                </div>
              </button>
            </div>

            {/* Connecting gradient line */}
            <div className="hidden sm:block w-4/5 mx-auto h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />

            {/* 5 Squad Member Nodes */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {SQUAD_TOOLS.map((tool) => {
                const isSelected = selectedToolId === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => setSelectedToolId(tool.id)}
                    className={`p-3 rounded-2xl border text-center transition-all duration-200 cursor-pointer flex flex-col items-center gap-2 ${
                      isSelected
                        ? `bg-gradient-to-b from-blue-600/25 to-violet-600/25 ${tool.borderGlow} scale-[1.03]`
                        : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className={`p-2 rounded-xl border ${tool.badgeBg}`}>
                      {tool.icon}
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-xs font-extrabold text-white">{tool.name}</div>
                      <div className="text-[10px] text-slate-400 font-tajawal leading-tight">
                        {tool.role}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Tool Spotlight Footer inside Diagram */}
            <div className="p-4 sm:p-5 rounded-xl bg-slate-900/75 border border-white/10 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold">
                <span className={selectedTool.accentColor}>{selectedTool.name}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-slate-200 font-tajawal font-semibold">{selectedTool.role}</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 font-tajawal leading-relaxed">
                {selectedTool.exampleUse}
              </p>

              <div className="pt-2.5 border-t border-white/10 flex flex-wrap items-baseline gap-1.5 text-xs font-tajawal">
                <span className="font-bold text-cyan-300 shrink-0">نقطة التميز:</span>
                <span className="text-slate-200 leading-relaxed">{selectedTool.strength}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PART 2: INTERACTIVE SQUAD MATRIX (TABLE & CARDS)          */}
      {/* ========================================================= */}
      <section className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-white/5 border border-white/15 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="space-y-1">
            <div className="text-xs font-bold text-violet-300">
              الجزء الثاني · مصفوفة الأدوات الخمسة
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              خريطة فرقة الذكاء الاصطناعي وتخصص كل أداة
            </h2>
          </div>

          {/* Interactive View Filter Tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-900/70 border border-white/15 rounded-xl shrink-0 self-start sm:self-center">
            <button
              type="button"
              onClick={() => setMatrixView('both')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                matrixView === 'both'
                  ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              الكل معاً
            </button>
            <button
              type="button"
              onClick={() => setMatrixView('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                matrixView === 'table'
                  ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>الجدول</span>
            </button>
            <button
              type="button"
              onClick={() => setMatrixView('cards')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                matrixView === 'cards'
                  ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>البطاقات</span>
            </button>
          </div>
        </div>

        {/* Clean Responsive Glass Table */}
        {(matrixView === 'both' || matrixView === 'table') && (
          <div className="overflow-x-auto rounded-2xl border border-white/15 bg-slate-950/50 backdrop-blur-xl">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="border-b border-white/15 bg-gradient-to-r from-blue-600/20 to-violet-600/20 text-xs sm:text-sm text-blue-200 font-bold">
                  <th className="py-3.5 px-4 whitespace-nowrap">الفئة / الدور</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">الأداة الأبرز</th>
                  <th className="py-3.5 px-4">نقطة التميز</th>
                  <th className="py-3.5 px-4">الأنسب لـ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs sm:text-sm font-tajawal">
                {SQUAD_TOOLS.map((tool) => {
                  const isSelected = selectedToolId === tool.id;
                  return (
                    <tr
                      key={tool.id}
                      onClick={() => setSelectedToolId(tool.id)}
                      className={`transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-l from-blue-600/20 to-violet-600/15'
                          : 'hover:bg-white/5'
                      }`}
                    >
                      <td className="py-3.5 px-4 font-bold text-white font-cairo whitespace-nowrap">
                        {tool.role}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className={`font-extrabold font-cairo ${tool.accentColor}`}>
                          {tool.name}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-200">
                        {tool.strength}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">
                        {tool.bestFor}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Clickable Interactive Tool Cards */}
        {(matrixView === 'both' || matrixView === 'cards') && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {SQUAD_TOOLS.map((tool) => {
              const isSelected = selectedToolId === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setSelectedToolId(tool.id)}
                  className={`text-right p-4 rounded-2xl border backdrop-blur-xl transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                    isSelected
                      ? `bg-slate-900/80 ${tool.borderGlow}`
                      : 'bg-slate-900/40 border-white/15 hover:bg-slate-900/65 hover:border-white/25'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`p-2 rounded-xl border ${tool.badgeBg}`}>
                        {tool.icon}
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">
                        {isSelected ? 'مختار ✓' : 'معاينة'}
                      </span>
                    </div>

                    <div>
                      <h3 className={`text-base font-extrabold ${tool.accentColor}`}>
                        {tool.name}
                      </h3>
                      <div className="text-xs font-bold text-white mt-0.5">
                        {tool.role}
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 font-tajawal leading-relaxed">
                      {tool.strength}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-white/10 text-[11px] text-slate-400 font-tajawal leading-relaxed">
                    <span className="text-slate-200 font-semibold">الأنسب لـ: </span>
                    {tool.bestFor}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* ========================================================= */}
      {/* PART 3: LIVE CLASS INTERACTIVE SCENARIO CHECK             */}
      {/* ========================================================= */}
      <section className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/55 border border-violet-500/35 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="space-y-1">
            <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span>الجزء الثالث · تفاعل سريع داخل الحصة</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              اختبر قيادتك للفرقة: أي أداة تختار في كل موقف؟
            </h2>
          </div>

          {/* 3 Scenario Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/5 border border-white/15 rounded-2xl">
            {CLASS_SCENARIOS.map((sc) => {
              const isCurrent = activeScenarioId === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectScenario(sc.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isCurrent
                      ? 'bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white shadow-md shadow-blue-600/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {sc.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Scenario Card */}
        <div className="rounded-2xl p-6 bg-slate-950/70 border border-white/15 space-y-5">
          <div className="space-y-2 text-center sm:text-right">
            <div className="text-xs font-bold text-blue-300">
              {activeScenario.title} · الموقف المطلوب من التلاميذ:
            </div>
            <h3 className="text-xl sm:text-3xl font-black text-white leading-snug">
              "{activeScenario.promptSituation}"
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 font-tajawal">
              اسأل التلاميذ: أي عضو من فرقة الذكاء الاصطناعي نرسل له هذه المهمة؟ (انقر على الأداة للتجربة أو اضغط كشف الإجابة)
            </p>
          </div>

          {/* Interactive Tool Voting Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {SQUAD_TOOLS.map((tool) => {
              const isGuessed = guessedToolId === tool.id;
              const isCorrectChoice = tool.id === activeScenario.correctToolId;
              const showRightState = isScenarioRevealed && isCorrectChoice;
              const showWrongState = isGuessed && !isCorrectChoice;

              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => handleGuessTool(tool.id)}
                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                    showRightState
                      ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-lg shadow-emerald-500/20'
                      : showWrongState
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-white/5 border-white/15 hover:bg-white/10 hover:border-blue-400/50 text-slate-200'
                  }`}
                >
                  <span className="text-sm font-extrabold">{tool.name}</span>
                  <span className="text-[11px] text-slate-400 font-tajawal">{tool.role}</span>
                  {showRightState && (
                    <span className="text-[11px] font-bold text-emerald-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>الاختيار الأنسب</span>
                    </span>
                  )}
                  {showWrongState && (
                    <span className="text-[11px] font-bold text-rose-300 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" />
                      <span>جرّب أداة أخرى</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Direct Reveal Button */}
          {!isScenarioRevealed && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setIsScenarioRevealed(true)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-95 text-white text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-600/25 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>إظهار الأداة الأنسب وسبب الاختيار</span>
              </button>
            </div>
          )}

          {/* Revealed Scenario Answer */}
          {isScenarioRevealed && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/60 via-violet-950/50 to-slate-900/60 border border-blue-400/40 space-y-2 animate-fadeIn">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-white">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>الأداة الأنسب لهذا الموقف:</span>
                  <span className={scenarioCorrectTool.accentColor}>{scenarioCorrectTool.name}</span>
                  <span className="text-xs text-slate-400 font-normal">({scenarioCorrectTool.role})</span>
                </div>

                {activeScenarioId < CLASS_SCENARIOS.length && (
                  <button
                    type="button"
                    onClick={() => handleSelectScenario(activeScenarioId + 1)}
                    className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-all cursor-pointer"
                  >
                    السيناريو التالي ➔
                  </button>
                )}
              </div>

              <p className="text-sm text-slate-200 font-tajawal leading-relaxed">
                {activeScenario.reason}
              </p>
            </div>
          )}
        </div>

        {/* Footer Slide Controls */}
        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onPrevSlide}
            className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>السابق: برومبت يصنع برومبت</span>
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
                <span>التالي: مثال المطبخ والطباخ</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
