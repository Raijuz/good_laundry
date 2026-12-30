import { Link } from "react-router-dom";
import { useApi } from "../api.js";
import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { LoadingState, PageHero } from "../components/Ui.jsx";

export default function Customers() {
  const { data, loading, error } = useApi("/customers");

  return (
    <div>
      <PageHero
        badge="100+ đối tác tổ chức & doanh nghiệp"
        title="Khách hàng & Đối tác tiêu biểu"
        subtitle="Đồng hành cùng các khách sạn, resort, chuỗi nhà hàng F&B, hệ thống spa, phòng khám và nhà máy với tỷ lệ giao đúng hẹn >99,5% và tỷ lệ thất thoát <0,1%."
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Khách hàng" },
        ]}
        actions={
          <a href="#bao-gia" className="btn-teal">
            Đăng ký giặt thử miễn phí
          </a>
        }
      />

      <LoadingState loading={loading} error={error} />

      {data && (
        <div className="w-full space-y-8 px-4 py-10 sm:px-6 lg:px-10">
          {/* Partner Grid */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-5 text-xl font-extrabold text-[#102437]">
              Đối tác tiêu biểu theo lĩnh vực
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {data.partners.map((p) => (
                <div
                  key={p.name}
                  className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#f3f5f8] p-5 text-center"
                >
                  <div className="text-xs font-extrabold uppercase text-[#102437]">{p.name}</div>
                  <div className="mt-1 text-[11px] text-[#0e7c7b] font-medium">{p.sector}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-5 text-xl font-extrabold text-[#102437]">
              Đánh giá từ bộ phận vận hành &amp; thu mua
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {data.testimonials.map((t) => (
                <div
                  key={t.author}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#f3f5f8] p-6"
                >
                  <p className="text-sm leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-5 border-t border-slate-200 pt-3">
                    <div className="text-sm font-bold text-[#102437]">{t.author}</div>
                    <div className="text-xs text-slate-500">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Industry links */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-4 text-lg font-extrabold text-[#102437]">
              Xem giải pháp theo ngành của bạn
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {data.solutions.map((s) => (
                <Link
                  key={s.slug}
                  to={s.path}
                  className="rounded-xl border border-slate-200 bg-[#f3f5f8] p-4 transition hover:border-[#0e7c7b] hover:bg-white"
                >
                  <div className="text-sm font-bold text-[#102437]">{s.name}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{s.short_desc}</div>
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
