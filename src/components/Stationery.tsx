const gallery = [
  {
    src: "/images/mockup-cards.jpg",
    title: "كرت العمل",
    latin: "Business Cards",
    desc: "وجهان، مع شريط برتقالي على الحافة وشعار أعلى الوجه الأمامي.",
  },
  {
    src: "/images/mockup-envelope.jpg",
    title: "الظرف والمجلد",
    latin: "Envelope & Folder",
    desc: "ظرف DL والمجلد الأبيض مع الشعار المطبوع والمحفور.",
  },
  {
    src: "/images/mockup-hero.jpg",
    title: "المجموعة الكاملة",
    latin: "Full Stationery Set",
    desc: "عرض من الأعلى لجميع القطع مرتبة على سطح خرساني فاتح.",
  },
];

const letterheadSpecs = [
  { k: "المقاس", v: "A4 — 210 × 297 مم" },
  { k: "الترويسة", v: "الشعار أعلى اليسار" },
  { k: "قاعدة الشريط", v: "خط تركواز رفيع تحت الترويسة" },
  { k: "التذييل", v: "شريط فحمي رفيع مع بيانات التواصل" },
  { k: "البياض", v: "جسم فارغ بمساحة سلبية واسعة" },
];

export default function Stationery() {
  return (
    <section id="stationery" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-latin text-xs font-semibold uppercase tracking-[0.35em] text-brand-teal">
            05 — Stationery Suite
          </p>
          <h2 className="mt-4 font-arabic text-3xl font-black text-brand-charcoal sm:text-4xl">
            مجموعة <span className="text-brand-orange">المطبوعات المكتبية</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-brand-charcoal/70">
            ست قطع متناسقة تحمل الهوية نفسها — ترويسة، فاتورة، كرت عمل، ظرف، مجلد، وكتيّب — كلها
            تخضع لنفس قواعد البياض والألوان.
          </p>
        </div>

        {/* Featured letterhead */}
        <div className="mt-16 overflow-hidden rounded-[2rem] border border-black/5 shadow-xl shadow-black/5 lg:grid lg:grid-cols-[1.35fr_1fr]">
          <div className="relative">
            <img
              src="/images/mockup-letterhead.jpg"
              alt="ترويسة الصليحابي — A4"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col justify-center bg-[#fbfbfa] p-8 lg:p-12">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-orange/10 px-3 py-1 font-arabic text-xs font-bold text-brand-orange">
              القطعة الرئيسية · A4 Letterhead
            </span>
            <h3 className="mt-4 font-arabic text-2xl font-black text-brand-charcoal">الترويسة الرسمية</h3>
            <p className="mt-3 leading-relaxed text-brand-charcoal/65">
              صُمِّمت الترويسة لتكون لوحة نظيفة للمراسلات الرسمية: الشعار في الأعلى، خط تركواز
              رفيع يفصل الترويسة عن الجسم، وتذييل فحمي يحمل بيانات التواصل دون تشتيت.
            </p>
            <ul className="mt-6 space-y-3">
              {letterheadSpecs.map((s) => (
                <li key={s.k} className="flex items-baseline justify-between gap-4 border-b border-black/5 pb-2">
                  <span className="font-arabic text-sm font-bold text-brand-charcoal">{s.k}</span>
                  <span className="font-arabic text-sm text-brand-charcoal/55">{s.v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Gallery */}
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {gallery.map((g) => (
            <figure
              key={g.src}
              className="group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={g.src}
                  alt={g.title}
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <figcaption className="p-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-arabic text-lg font-extrabold text-brand-charcoal">{g.title}</h4>
                  <span className="font-latin text-[11px] font-semibold text-brand-teal">{g.latin}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/60">{g.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
