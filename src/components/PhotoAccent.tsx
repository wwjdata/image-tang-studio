import Image from "next/image";

type Props = {
  src?: string; // real photo path e.g. "/photos/accent1.jpg"
  placeholder?: string; // picsum seed for placeholder
  alt?: string;
  height?: "sm" | "md" | "lg";
  position?: string;
  caption?: string;
};

const heightClass = {
  sm: "h-52 md:h-72",
  md: "h-72 md:h-[420px]",
  lg: "h-[60vh]",
};

export default function PhotoAccent({
  src,
  placeholder = "image-tang-accent",
  alt = "Image Tang Studio",
  height = "md",
  position = "center",
  caption,
}: Props) {
  const imgSrc = src || `https://picsum.photos/seed/${placeholder}/1600/900?grayscale`;

  return (
    <div className={`relative w-full overflow-hidden grain ${heightClass[height]}`}>
      <Image
        src={imgSrc}
        alt={alt}
        fill
        className="object-cover transition-transform duration-[8s] hover:scale-105"
        style={{ objectPosition: position }}
        sizes="100vw"
        unoptimized={!src}
      />

      {/* Cinematic edge vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c]/80 via-[#0c0c0c]/20 to-[#0c0c0c]/60" />

      {caption && (
        <div className="absolute bottom-4 left-8 right-8 flex items-end justify-between">
          <span className="font-label text-[14px] tracking-[0.25em] uppercase text-white/40">
            {caption}
          </span>
        </div>
      )}
    </div>
  );
}
