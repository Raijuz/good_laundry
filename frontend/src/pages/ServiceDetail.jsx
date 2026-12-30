import { Link, useParams } from "react-router-dom";
import { useApi } from "../api.js";
import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { LoadingState, PageHero } from "../components/Ui.jsx";

export default function ServiceDetail() {
  const { slug } = useParams();
  const { data, loading, error } = useApi(`/services/${slug}`);

  return (
    <div>
      <PageHero
        badge={data ? `Dịch vụ · ${data.short_desc}` : "Dịch vụ công nghiệp"}
        title={data?.name || "Chi tiết dịch vụ"}
        subtitle={data?.tagline}
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Dịch vụ", path: "/dich-vu" },
          { label: data?.name || "Chi tiết" },
        ]}
        actions={
          <>
            <a href="#bao-gia" className="btn-teal">
              Nhận báo giá
            </a>
            <a href="tel:0984000802" className="btn-outline-dark">
              Gọi 0984 000 802
            </a>
          </>
        }
      />

      <LoadingState loading={loading} error={error} />

      {data && (
        <div className="w-full space-y-8 px-4 py-10 sm:px-6 lg:px-10">
          <div className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 aspect-[16/10]">
                <img src={data.image} alt={data.name} className="h-full w-full object-cover" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="text-xl font-extrabold text-[#102437]">
                Thông số thiết bị &amp; vận hành
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {data.specs.map((sp) => (
                  <li key={sp} className="flex items-start gap-2.5 rounded-lg bg-[#f3f5f8] px-4 py-3">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#0e7c7b]" />
                    <span>{sp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-7">
              <h3 className="text-lg font-extrabold text-[#102437]">
                Ưu điểm chất lượng tại GOODLAUNDRY
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                {data.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <span className="font-bold text-[#0e7c7b]">✓</span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-5">
              <h3 className="text-lg font-extrabold text-[#102437]">
                Nhóm đồ vải phù hợp
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {data.suitable_for.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-[#f3f5f8] px-3 py-2 text-xs font-semibold text-[#102437]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Other Services */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h3 className="mb-4 text-lg font-extrabold text-[#102437]">
              Các dịch vụ khác trong dây chuyền
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {data.other_services.map((o) => (
                <Link
                  key={o.slug}
                  to={o.path}
                  className="rounded-xl border border-slate-200/80 bg-[#f3f5f8] p-4 transition hover:border-[#0e7c7b] hover:bg-white"
                >
                  <div className="text-sm font-bold text-[#102437]">{o.name}</div>
                  <div className="mt-1 text-xs text-slate-500">{o.short_desc}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      <QuoteCtaSection />
    </div>
  );
}
