import { AlertTriangle } from "lucide-react";

const stats = [
  {
    value: "100M+",
    label: "Data points scanned per query",
    subtext: "Across search, social, news, forums",
  },
  {
    value: "200+",
    label: "Platforms supported",
    subtext: "Google, Meta, X, Reddit, Yelp, and more",
  },
  {
    value: "< 3 min",
    label: "Average scan completion",
    subtext: "Most scans finish in under 3 minutes",
  },
  {
    value: "100%",
    label: "Refund guarantee",
    subtext: "If a removal request fails, you don't pay",
  },
];

const StatsBar = () => {
  return (
    <section className="w-full bg-[#020817] px-4 py-16 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-328">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[34px]">
            What Our AI Covers
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-[#12385D] bg-[linear-gradient(180deg,rgba(10,37,64,0.6)_0%,rgba(5,22,42,0.8)_100%)] px-5 py-8 shadow-[0_10px_40px_rgba(49,158,246,0.05)] sm:p-8">
          <div className="grid grid-cols-2 gap-y-10 gap-x-4 text-center md:grid-cols-4 md:gap-6">
            {stats.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-start px-1"
              >
                <h3 className="text-[28px] font-extrabold leading-none tracking-[-0.03em] text-[#319EF6] sm:text-[32px] md:text-[36px] lg:text-[40px]">
                  {item.value}
                </h3>
                <p className="mt-3 text-[13px] font-bold leading-tight text-white sm:text-[15px] lg:text-[16px]">
                  {item.label}
                </p>
                <p className="mt-1.5 text-[11px] font-medium leading-relaxed text-[#8B9CAF] sm:text-[12px] lg:text-[13px]">
                  {item.subtext}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center justify-center gap-2.5 px-4 text-center md:flex-row md:items-start md:text-left">
          <AlertTriangle className="h-5 w-5 shrink-0 text-[#B6C2D0]/60 md:mt-0.5" />
          <p className="text-[12px] leading-relaxed text-[#B6C2D0]/70 lg:text-[13px]">
            Removal outcomes depend on third-party platform policies. We commit
            to filing within 24 hours of order; results vary by platform.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
