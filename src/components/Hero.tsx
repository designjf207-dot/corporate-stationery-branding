import Logo from "./Logo";

export default function Hero() {
  return (
    <section id="home" className="paper-texture relative overflow-hidden pt-28 pb-16 sm:pt-36">
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-teal/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-brand-orange/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-teal/30 bg-brand-teal/10 px-4 py-1.5 font-arabic text-xs font-bold text-brand-teal">
            <span className="h-2 w-2 rounded-full bg-brand-orange" />
            الهوية البصرية · الإصدار ١٫٠
          </span>

          <h1 className="mt-6 font-arabic text-4xl font-black leading-[1.15] text-brand-charcoal sm:text-5xl lg:text-6xl">
            مجموعة مطبوعات
            <span className="block text-brand-orange">«الصليحابي» المؤسسية</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-charcoal/70">
            دليل شامل لهوية العلامة التجارية المطبوعات المكتبية لشركة{" "}
            <span className="font-bold text-brand-charcoal">الصليحابي</span> — AL SULAIHABI. تصميم
            سعودي معاصر يجمع بين البياض النقي، المساحات السلبية الواسعة، ولمسات البرتقال والتركواز
            الجريئة.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#stationery"
              className="rounded-full bg-brand-charcoal px-7 py-3.5 font-arabic text-sm font-bold text-white shadow-lg shadow-black/10 transition hover:bg-black"
            >
              تصفّح المطبوعات
            </a>
            <a
              href="#logo"
              className="rounded-full border border-brand-charcoal/15 bg-white px-7 py-3.5 font-arabic text-sm font-bold text-brand-charcoal transition hover:border-brand-orange hover:text-brand-orange"
            >
              عن الشعار
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-8">
            <div>
              <p className="font-latin text-2xl font-semibold text-brand-orange">#E8511B</p>
              <p className="font-arabic text-xs text-brand-charcoal/50">البرتقالي · علامة التمييز</p>
            </div>
            <div className="h-10 w-px bg-black/10" />
            <div>
              <p className="font-latin text-2xl font-semibold text-brand-teal">#22C5BD</p>
              <p className="font-arabic text-xs text-brand-charcoal/50">التركواز · الثانوي</p>
            </div>
            <div className="hidden h-10 w-px bg-black/10 sm:block" />
            <div className="hidden sm:block">
              <p className="font-latin text-2xl font-semibold text-brand-charcoal">#333333</p>
              <p className="font-arabic text-xs text-brand-charcoal/50">الفحمي · النصّ</p>
            </div>
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-orange/20 to-brand-teal/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/60 shadow-2xl shadow-black/20">
            <img
              src="/images/mockup-hero.jpg"
              alt="مجموعة مطبوعات الصليحابي المؤسسية"
              className="h-auto w-full object-cover"
              loading="eager"
            />
          </div>

          <div className="animate-float-soft absolute -bottom-6 -left-4 hidden rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur sm:block">
            <Logo size={34} stacked />
            <p className="mt-2 font-arabic text-xs text-brand-charcoal/60">شعار معتمد · Official Mark</p>
          </div>
        </div>
      </div>
    </section>
  );
}
