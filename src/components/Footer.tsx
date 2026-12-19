import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-charcoal text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l from-brand-orange via-brand-teal to-brand-orange" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-full bg-white/5 p-2">
              <Logo size={64} />
            </div>
            <h3 className="font-arabic text-2xl font-black">هوية الصليحابي البصرية</h3>
            <p className="font-latin text-sm font-medium uppercase text-brand-orange" style={{ letterSpacing: "0.4em" }}>
              Al Sulaihabi Brand Identity
            </p>
          </div>

          <p className="max-w-xl leading-relaxed text-white/60">
            دليل الهوية البصرية والإصدارات المطبوعات الرسمية. جميع القطع متاحة للطباعة بالجودة
            الأصلية عبر قسم التصميم.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-white/60">
            <span className="font-arabic">دليل الهوية · الإصدار ١٫٠</span>
            <span className="hidden h-1 w-1 rounded-full bg-brand-teal sm:inline-block" />
            <span className="font-latin">© 2026 Al Sulaihabi</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center">
        <p className="font-arabic text-xs text-white/40">صُنع بحب للمطبوعات الراقية · Saudi Made</p>
      </div>
    </footer>
  );
}
