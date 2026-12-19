const palette = [
  {
    name: "البرتقالي",
    latin: "Brand Orange",
    hex: "#E8511B",
    rgb: "232, 81, 27",
    role: "اللون الأساسي للعلامة والتمييز",
    ratio: "≤ 15%",
    color: "#E8511B",
    light: true,
  },
  {
    name: "التركواز",
    latin: "Brand Teal",
    hex: "#22C5BD",
    rgb: "34, 197, 189",
    role: "اللون الثانوي · العناصر التفاعلية",
    ratio: "≤ 5%",
    color: "#22C5BD",
    light: true,
  },
  {
    name: "الفحمي",
    latin: "Charcoal",
    hex: "#333333",
    rgb: "51, 51, 51",
    role: "لون النصوص والعناوين",
    ratio: "متنوّع",
    color: "#333333",
    light: false,
  },
  {
    name: "الأبيض",
    latin: "Pure White",
    hex: "#FFFFFF",
    rgb: "255, 255, 255",
    role: "الخلفية والمساحة السلبية",
    ratio: "≥ 80%",
    color: "#FFFFFF",
    light: false,
    border: true,
  },
  {
    name: "الخرسانة",
    latin: "Concrete",
    hex: "#F4F4F2",
    rgb: "244, 244, 242",
    role: "خلفية الأسطح الثانوية",
    ratio: "متنوّع",
    color: "#F4F4F2",
    light: false,
    border: true,
  },
];

export default function Colors() {
  return (
    <section id="colors" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-latin text-xs font-semibold uppercase tracking-[0.35em] text-brand-teal">
              03 — Color System
            </p>
            <h2 className="mt-4 font-arabic text-3xl font-black text-brand-charcoal sm:text-4xl">
              لوحة <span className="text-brand-orange">الألوان</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-brand-charcoal/60">
            قاعدة ذهبية: ٨٠٪ أبيض ومساحة سلبية، و٨٠٪ من اللون في المواضع القليلة الصحيحة.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {palette.map((c) => (
            <div
              key={c.hex}
              className="group overflow-hidden rounded-2xl border border-black/5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className="relative flex h-36 items-end justify-between p-4"
                style={{ backgroundColor: c.color, borderBottom: c.border ? "1px solid rgba(0,0,0,0.08)" : undefined }}
              >
                <span className="font-latin text-sm font-bold" style={{ color: c.light ? "#FFFFFF" : "#333333" }}>
                  {c.hex}
                </span>
                <span
                  className="h-8 w-8 rounded-full border"
                  style={{ backgroundColor: "#fff", borderColor: "rgba(0,0,0,0.15)" }}
                  aria-hidden
                />
              </div>
              <div className="bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="font-arabic text-base font-extrabold text-brand-charcoal">{c.name}</p>
                  <span className="rounded-full bg-orange-50 px-2 py-0.5 font-latin text-[10px] font-semibold text-brand-orange">
                    {c.ratio}
                  </span>
                </div>
                <p className="font-latin mt-0.5 text-xs font-medium text-brand-charcoal/50">{c.latin}</p>
                <p className="font-arabic mt-3 text-xs leading-relaxed text-brand-charcoal/60">{c.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
