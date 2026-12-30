import { Link, useParams } from "react-router-dom";
import { useApi } from "../api.js";
import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { LoadingState, PageHero } from "../components/Ui.jsx";

export default function SolutionDetail() {
  const { slug } = useParams();
  const { data, loading, error } = useApi(`/solutions/${slug}`);

  return (
    <div>
      <PageHero
        badge={data ? `Giải pháp ngành · ${data.short_desc}` : "Giải pháp theo ngành"}
        title={data ? `Giải pháp giặt ủi cho ${data.name}` : "Giải pháp theo ngành"}
        subtitle={data?.tagline}
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Giải pháp theo ngành", path: "/giai-phap" },
          { label: data?.name || "Chi tiết" },
        ]}
        actions={
          <>
            <a href="#bao-gia" className="btn-teal">
              Đăng ký khảo sát &amp; giặt thử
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
          {/* Top Overview + Image */}
          <div className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 aspect-[16/10]">
                <img
                  src={data.image}
                  alt={data.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <h2 className="text-xl font-extrabold text-[#102437]">
                Danh mục đồ vải xử lý chuyên sâu
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {data.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 rounded-lg bg-[#f3f5f8] px-4 py-3">
                    <span className="font-bold text-[#0e7c7b]">✓</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl border border-[#0e7c7b]/30 bg-[#f0fdfa] px-4 py-3 text-xs text-slate-700">
                <strong className="text-[#102437]">Gói đề xuất:</strong> {data.recommended_package}
              </div>
            </div>
          </div>

          {/* Challenges vs GOODLAUNDRY Standards */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#102437]">
                Bài toán vận hành ngành {data.name}
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                {data.challenges.map((ch) => (
                  <li key={ch} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#102437]">
                Tiêu chuẩn xử lý tại GOODLAUNDRY
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                {data.standards.map((st) => (
                  <li key={st} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-bold text-[#0e7c7b]">✓</span>
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 6-step Closed Process */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h3 className="mb-4 text-lg font-extrabold text-[#102437]">
              Quy trình giao nhận khép kín 6 bước
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {data.process.map((step) => (
                <div
                  key={step.step}
                  className="rounded-xl border border-slate-200/80 bg-[#f3f5f8] p-4 text-center"
                >
                  <div className="text-sm font-extrabold text-[#0e7c7b]">{step.step}</div>
                  <div className="mt-1 text-xs font-semibold text-[#102437]">{step.title}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Other Industry Solutions */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h3 className="mb-4 text-lg font-extrabold text-[#102437]">
              Khám phá giải pháp cho các ngành khác
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {data.other_solutions.map((o) => (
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

      <QuoteCtaSection defaultIndustry={data?.name || ""} />
    </div>
  );
}
