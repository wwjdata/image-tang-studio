export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 py-12 px-8 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display font-bold text-[#eeebe4] tracking-wider mb-1">
            Image Tang Studio
          </p>
          <p className="font-label text-[12px] tracking-[0.25em] uppercase text-white/25">
            {/* TODO: 公司所在地/联系方式 */}
            TODO: 联系方式占位
          </p>
        </div>

        <div className="flex flex-col items-end gap-1 text-right">
          <p className="font-label text-[12px] tracking-[0.2em] uppercase text-white/15">
            © {year} Image Tang Studio
          </p>
        </div>
      </div>
    </footer>
  );
}
