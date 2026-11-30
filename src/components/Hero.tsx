import Image from "next/image";

// TODO: 把下面的 tagline / 分类标签换成真实的公司定位描述，
// 并把背景图换成 "/photos/hero.jpg"（放进 public/photos/ 后删掉 unoptimized）

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden grain">
      <Image
        src="https://picsum.photos/seed/image-tang-hero/1920/1080"
        alt="Image Tang Studio"
        fill
        priority
        className="object-cover object-center scale-[1.02]"
        sizes="100vw"
        unoptimized
      />

      {/* Dark cinematic overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c0c0c]/80 via-[#0c0c0c]/50 to-[#0c0c0c]/75" />

      {/* Horizontal structural lines */}
      <div className="absolute top-0 left-6 right-6 md:left-8 md:right-8 h-px bg-white/10 mt-20" />
      <div className="absolute bottom-16 md:bottom-20 left-6 right-6 md:left-8 md:right-8 h-px bg-white/10" />

      {/* Main content — left editorial layout */}
      <div className="absolute inset-0 flex flex-col justify-end pb-20 md:pb-32 px-6 md:px-16 max-w-7xl mx-auto w-full">
        {/* Oversized background monogram */}
        <div
          className="absolute right-6 md:right-12 bottom-24 font-display font-800 text-[20vw] leading-none select-none pointer-events-none"
          style={{ color: "rgba(201, 169, 110, 0.06)" }}
          aria-hidden
        >
          IT
        </div>

        <div className="relative z-10 max-w-3xl">
          <p className="animate-fade-in-up font-label text-[14px] tracking-[0.4em] uppercase text-[#c9a96e] mb-6">
            {/* TODO: 行业/定位标签，如 "Creative Studio / Est. 2026" */}
            Creative Studio
          </p>

          <h1 className="animate-fade-in-up animation-delay-200 font-display font-bold leading-[0.9] tracking-tight mb-6 md:mb-8 text-[#eeebe4]"
              style={{ fontSize: "clamp(4rem, 14vw, 8rem)" }}>
            Image Tang<br />Studio
          </h1>

          <div className="animate-fade-in-up animation-delay-400 flex items-center gap-4">
            <div className="w-8 h-px bg-[#c9a96e]" />
            <p className="font-label text-[13px] tracking-[0.3em] uppercase text-[rgba(238,235,228,0.5)]">
              {/* TODO: 一句话 tagline，替换这里 */}
              Tagline Placeholder
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="animate-fade-in-up animation-delay-800 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-14 bg-white/15 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full h-1/2 bg-[#c9a96e]/60"
            style={{ animation: "scrollLine 2s ease-in-out infinite" }}
          />
        </div>
      </div>
    </section>
  );
}
