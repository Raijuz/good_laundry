import { Link } from "react-router-dom";
import { useApi } from "../api.js";
import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { LoadingState, PageHero } from "../components/Ui.jsx";

export default function Services() {
  const { data, loading, error } = useApi("/services");

  return (
    <div>
      <PageHero
        badge="5 công đoạn & dịch vụ cốt lõi"
        title="Danh mục dịch vụ giặt ủi công nghiệp"
        subtitle="Hệ thống dây chuyền đồng bộ từ giặt ướt công suất lớn, sấy kiểm soát ẩm, là lô phẳng, phân loại đóng gói định danh đến giặt hấp/giặt khô đồ vải cao cấp."
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Dịch vụ" },
        ]}
        actions={
          <>
            <a href="#bao-gia" className="btn-teal">
              Nhận báo giá dịch vụ
            </a>
            <Link to="/bang-gia-hop-tac" className="btn-outline-dark">
              Xem gói hợp tác sản lượng
            </Link>
          </>
        }
      />

      <LoadingState loading={loading} error={error} />

      {data && (
        <section className="w-full px-4 py-10 sm:px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.map((sv) => (
              <Link
                key={sv.slug}
                to={sv.path}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-[#0e7c7b] hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={sv.image}
                    alt={sv.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="text-xs font-semibold text-[#0e7c7b]">{sv.short_desc}</div>
                  <h2 className="mt-1 text-lg font-extrabold text-[#102437] group-hover:text-[#0e7c7b]">
                    {sv.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {sv.tagline}
                  </p>
                  <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-[#0e7c7b]">
                    Xem thông số &amp; quy trình →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <QuoteCtaSection />
    </div>
  );
}
