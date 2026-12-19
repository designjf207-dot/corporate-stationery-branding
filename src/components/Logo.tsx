type LogoProps = {
  size?: number;
  className?: string;
  withType?: boolean;
  stacked?: boolean;
};

export default function Logo({ size = 64, className = "", withType = true, stacked = false }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${stacked ? "flex-col gap-2" : ""} ${className}`} dir="ltr">
      {/* Mark: orange circle + teal "UP" + white smile */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="AL SULAIHABI logo"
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
        {/* white curved smile line */}
        <path
          d="M 24 70 Q 50 84 76 70"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {withType && (
        <div className="text-right" dir="rtl">
          <p
            className="font-arabic leading-tight text-brand-charcoal"
            style={{ fontWeight: 800, fontSize: size > 44 ? Math.round(size * 0.36) : 16 }}
          >
            الصليحابي
          </p>
          <p
            className="font-latin leading-tight font-medium text-brand-orange"
            style={{
              fontSize: size > 44 ? Math.round(size * 0.16) : 9,
              letterSpacing: "0.28em",
            }}
          >
            AL SULAIHABI
          </p>
        </div>
      )}
    </div>
  );
}
