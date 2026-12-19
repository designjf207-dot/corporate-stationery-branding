const rules = [
  { label: "المساحة الآمنة", value: "ارتفاع حرف «U» على الأقل من كل الجهات" },
  { label: "الحد الأدنى للحجم", value: "١٢ مم في المطبوعات، ٢٤ بكسل للشاشات" },
  { label: "الألوان المعتمدة", value: "برتقالي #E8511B وخلفية بيضاء أو فاتحة" },
  { label: "الخط المستخدم", value: "Outfit · Bold 800 لحرفَي UP" },
];

export default function LogoSection() {
  return (
    <section id="logo" className="paper-texture py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-latin text-xs font-semibold uppercase tracking-[0.35em] text-brand-teal">
          02 — Logo
        </p>
        <h2 className="mt-4 font-arabic text-3xl font-black text-brand-charcoal sm:text-4xl">
          الشعار <span className="text-brand-orange">والعنصر الرئيسي</span>
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-brand-charcoal/70">
          دائرة برتقالية صلبة تحتضن حرفَي «UP» بالتركواز، يقطعها خط ابتسامة أبيض رفيع في الأسفل —
          رمز للتفاؤل والانطلاق، مع اسم الشركة بالعربية الفحمية وتحته الاسم اللاتيني بالبرتقالي
          بحروف متباعدة.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-[1.75rem] border border-black/5 bg-white p-10 shadow-xl shadow-black/5">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l from-brand-orange to-brand-teal" />
            <div className="animate-float-soft rounded-2xl bg-[#f6f6f4] p-8 ring-1 ring-black/5">
              <svg
                width="220"
                height="220"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="50" cy="50" r="48" fill="#E8511B" />
                <text
                  x="50"
                  y="56"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontFamily="Outfit, Arial, sans-serif"
                  fontWeight="800"
                  fontSize="34"
                  letterSpacing="-1"
                  fill="#22C5BD"
                >
                  UP
                </text>
                <path d="M 24 70 Q 50 84 76 70" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none" />
              </svg>
            </div>
            <p className="mt-8 font-arabic text-3xl font-black text-brand-charcoal">الصليحابي</p>
            <p className="font-latin mt-1 text-sm font-medium uppercase text-brand-orange" style={{ letterSpacing: "0.4em" }}>
              Al Sulaihabi
            </p>
          </div>

          <div className="flex flex-col justify-center gap-4">
            {rules.map((r) => (
              <div
                key={r.label}
                className="flex items-start gap-4 rounded-2xl border border-black/5 bg-white/70 p-5 backdrop-blur"
              >
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-orange/10 text-brand-orange">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12l5 5L20 6" />
                  </svg>
                </span>
                <div>
                  <p className="font-arabic text-sm font-extrabold text-brand-charcoal">{r.label}</p>
                  <p className="font-arabic text-sm text-brand-charcoal/60" dir="rtl">
                    {r.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
