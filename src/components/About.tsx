import Logo from "./Logo";

const values = [
  {
    icon: "◐",
    title: "النقاء البصري",
    desc: "أكثر من ٨٠٪ من أي سطح يبقى أبيض مع مساحة سلبية سخية تعكس الوضوح والثقة.",
  },
  {
    icon: "◒",
    title: "الجرأة اللونية",
    desc: "البرتقالي والتركواز يُستخدمان بدقّة كلمسات، ولا يتجاوزان ٢٠٪ من مساحة التصميم أبدًا.",
  },
  {
    icon: "◗",
    title: "الهوية السعودية",
    desc: "خط عربي معاصر مقترن بلاتيني حديث يعبّر عن أصالة معاصرة راقية.",
  },
  {
    icon: "◉",
    title: "الاتساق الكامل",
    desc: "قواعد موحّدة تطبَّق على كل قطعة — من الترويسة حتى كرت العمل والمجلد.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28">
            <p className="font-latin text-xs font-semibold uppercase tracking-[0.35em] text-brand-teal">
              01 — About
            </p>
            <h2 className="mt-4 font-arabic text-3xl font-black text-brand-charcoal sm:text-4xl">
              هوية تُبنى على
              <span className="text-brand-orange"> الهدوء والثقة</span>
            </h2>
            <p className="mt-5 leading-relaxed text-brand-charcoal/70">
              دليل الهوية البصرية لشركة الصليحابي يجسّد فلسفة «الأقل هو الأكثر». كل قطعة من المطبوعات
              صُمِّمت لتنقل الاحترافية من خلال البياض الواسع، والتوزيع الدقيق للعناصر، وثنائية لونية
              جريئة لا تغزو التصميم بل تمنحه شخصية واضحة لا تُنسى.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-brand-orange/20 bg-orange-50/60 p-5">
              <Logo size={56} />
              <p className="font-arabic text-sm font-medium text-brand-charcoal/70">
                علامة تجارية مسجّلة
                <span className="block text-xs text-brand-charcoal/45">AL SULAIHABI · Est. 2018</span>
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="group rounded-2xl border border-black/5 bg-[#fbfbfa] p-7 transition hover:border-brand-teal/40 hover:shadow-lg hover:shadow-brand-teal/5"
              >
                <span className="text-3xl text-brand-orange transition group-hover:text-brand-teal">{v.icon}</span>
                <h3 className="mt-4 font-arabic text-lg font-extrabold text-brand-charcoal">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/65">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
