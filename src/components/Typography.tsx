export default function Typography() {
  return (
    <section id="type" className="paper-texture py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-latin text-xs font-semibold uppercase tracking-[0.35em] text-brand-teal">
          04 — Typography
        </p>
        <h2 className="mt-4 font-arabic text-3xl font-black text-brand-charcoal sm:text-4xl">
          نظام <span className="text-brand-orange">الخطوط</span>
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-brand-charcoal/70">
          خط عربي حديث «Cairo» للعناوين و«Tajawal» للنصوص، مع خط لاتيني «Outfit» لاسم العلامة
          والبيانات الرقمية. تراتبية واضحة تضمن القراءة والأناقة معًا.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Arabic */}
          <div className="rounded-[1.75rem] border border-black/5 bg-white p-8 shadow-sm">
            <div className="mb-6 flex items-center justify-between border-b border-black/5 pb-4">
              <p className="font-arabic text-lg font-extrabold text-brand-charcoal">الخط العربي</p>
              <span className="font-latin text-xs font-semibold text-brand-teal">Cairo · Tajawal</span>
            </div>
            <div className="space-y-5">
              <div>
                <p className="font-arabic text-4xl font-black text-brand-charcoal">الصليحابي — لمسات من الجودة</p>
                <p className="mt-1 font-latin text-[10px] font-medium text-brand-charcoal/40">Cairo Black · Headings</p>
              </div>
              <div>
                <p className="font-arabic text-2xl font-extrabold text-brand-charcoal">اتّساق وهوية تعبّر عن الأصل</p>
                <p className="mt-1 font-latin text-[10px] font-medium text-brand-charcoal/40">Cairo ExtraBold · Subheads</p>
              </div>
              <div>
                <p className="font-arabic text-lg leading-relaxed text-brand-charcoal/75">
                  من الترويسة إلى كرت العمل، تنقل كل مطبوعة رسالة واضحة عبر بياض نقي ولمسات لونية
                  مدروسة.
                </p>
                <p className="mt-1 font-latin text-[10px] font-medium text-brand-charcoal/40">Tajawal Regular · Body</p>
              </div>
            </div>
          </div>

          {/* Latin */}
          <div className="rounded-[1.75rem] border border-black/5 bg-white p-8 shadow-sm" dir="ltr">
            <div className="mb-6 flex items-center justify-between border-b border-black/5 pb-4">
              <p className="font-latin text-lg font-bold text-brand-charcoal">Latin</p>
              <span className="font-latin text-xs font-semibold text-brand-teal">Outfit</span>
            </div>
            <div className="space-y-5 text-left">
              <div>
                <p className="font-latin text-4xl font-extrabold tracking-tight text-brand-charcoal">AL SULAIHABI</p>
                <p className="mt-1 font-latin text-[10px] font-medium text-brand-charcoal/40">Outfit Bold · Brand wordmark</p>
              </div>
              <div>
                <p className="font-latin text-2xl font-semibold text-brand-orange" style={{ letterSpacing: "0.25em" }}>
                  AL SULAIHABI
                </p>
                <p className="mt-1 font-latin text-[10px] font-medium text-brand-charcoal/40">Outfit Medium · Letter-spaced</p>
              </div>
              <div>
                <p className="font-latin text-base leading-relaxed text-brand-charcoal/75">
                  A refined Saudi corporate identity balancing purity, structure and bold colour.
                </p>
                <p className="mt-1 font-latin text-[10px] font-medium text-brand-charcoal/40">Outfit Regular · Body</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
