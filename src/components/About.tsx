import Image from "next/image";

// TODO: 把下面的公司介绍文字、统计数字换成真实内容

export default function About() {
  return (
    <section id="about" className="py-16 md:py-32 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <p className="font-label text-[14px] tracking-[0.4em] uppercase text-[#c9a96e] mb-10 md:mb-20">
          About
        </p>

        <div className="grid md:grid-cols-12 gap-8 md:gap-16 items-start">
          {/* Portrait/logo — 5 columns */}
          <div className="md:col-span-5 relative">
            <div className="aspect-[3/4] relative overflow-hidden">
              <Image
                src="https://picsum.photos/seed/image-tang-about/800/1066"
                alt="Image Tang Studio"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                sizes="(max-width: 768px) 100vw, 42vw"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c]/50 to-transparent" />
            </div>

            <div
              className="hidden md:block absolute -bottom-4 -right-4 w-full h-full border border-[#c9a96e]/25 pointer-events-none"
              style={{ zIndex: -1 }}
            />
          </div>

          {/* Bio — 7 columns */}
          <div className="md:col-span-7 flex flex-col justify-center md:pt-12">
            <h2 className="font-display font-bold leading-[0.88] tracking-tight text-[#eeebe4] mb-8 md:mb-10"
                style={{ fontSize: "clamp(3rem, 8vw, 5rem)" }}>
              Image Tang<br />Studio
            </h2>

            <div className="w-8 h-px bg-[#c9a96e] mb-10" />

            <div className="space-y-5 text-[rgba(238,235,228,0.55)] leading-relaxed text-[15px] max-w-lg">
              <p>
                TODO：公司是做什么的，一两句概括主营业务。
              </p>
              <p>
                TODO：补充第二段，比如团队背景、服务方式或理念。
              </p>
            </div>

            {/* Stats — 占位，替换成真实数字/标签 */}
            <div className="mt-16 grid grid-cols-2 gap-0 border-t border-white/8 pt-10">
              {[
                { number: "TODO", label: "Founded" },
                { number: "TODO", label: "Location" },
              ].map((stat) => (
                <div key={stat.label} className="pr-8">
                  <div className="font-display font-bold text-3xl text-[#eeebe4] mb-2">
                    {stat.number}
                  </div>
                  <div className="font-label text-[14px] tracking-[0.25em] uppercase text-white/30">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
