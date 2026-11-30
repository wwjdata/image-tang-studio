// 内容板块占位（对应 isa-wang 里的 Achievements 结构，改名为 Services）
// TODO: 把下面的分类和条目换成公司真实的服务项目/产品/作品集

type ServiceItem = {
  title: string;
  detail?: string;
};

type ServiceCategory = {
  id: string;
  label: string;
  index: string;
  items: ServiceItem[];
};

const categories: ServiceCategory[] = [
  {
    id: "service-1",
    label: "Service One",
    index: "01",
    items: [{ title: "TODO: 服务/产品名称", detail: "TODO: 一句话说明" }],
  },
  {
    id: "service-2",
    label: "Service Two",
    index: "02",
    items: [{ title: "TODO: 服务/产品名称", detail: "TODO: 一句话说明" }],
  },
  {
    id: "service-3",
    label: "Service Three",
    index: "03",
    items: [{ title: "TODO: 服务/产品名称", detail: "TODO: 一句话说明" }],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-32 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <p className="font-label text-[14px] tracking-[0.4em] uppercase text-[#c9a96e] mb-10 md:mb-20">
          Services
        </p>

        <div className="space-y-16 md:space-y-24">
          {categories.map((cat) => (
            <div key={cat.id}>
              <div className="flex items-baseline gap-4 mb-8 border-b border-white/8 pb-4">
                <span className="font-label text-[13px] tracking-[0.2em] text-white/25">
                  {cat.index}
                </span>
                <h3 className="font-display font-bold text-xl md:text-2xl text-[#eeebe4]">
                  {cat.label}
                </h3>
              </div>

              <div className="space-y-6">
                {cat.items.map((item, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <p className="text-[#eeebe4] text-[16px]">{item.title}</p>
                    {item.detail && (
                      <p className="text-[rgba(238,235,228,0.45)] text-[14px]">
                        {item.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
