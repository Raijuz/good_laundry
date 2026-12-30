import { Link } from "react-router-dom";
import { useApi } from "../api.js";
import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { LoadingState, PageHero } from "../components/Ui.jsx";

export default function About() {
  const { data, loading, error } = useApi("/about");

  return (
    <div>
      <PageHero
        badge="Về GOODLAUNDRY"
        title="Đối tác giặt ủi công nghiệp tin cậy của hơn 100 tổ chức"
        subtitle="Chăm chút từng nếp vải. Nâng niu trải nghiệm khách hàng của bạn với hệ thống 14+ cơ sở vận hành chuẩn hóa tại Hà Nội, TP. Hồ Chí Minh và Phan Thiết."
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Về chúng tôi" },
        ]}
        actions={
          <>
            <Link to="/ho-so-nang-luc" className="btn-teal">
              Xem hồ sơ năng lực
            </Link>
            <Link to="/lien-he" className="btn-outline-dark">
              Liên hệ văn phòng
            </Link>
          </>
        }
      />

      <LoadingState loading={loading} error={error} />

      {data && (
        <div className="w-full space-y-8 px-4 py-10 sm:px-6 lg:px-10">
          <div className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="text-xl font-extrabold text-[#102437] md:text-2xl">
                Từ xưởng giặt chuyên dụng đến mạng lưới 14 cơ sở liên vùng
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                <strong>GOODLAUNDRY</strong> (trực thuộc{" "}
                <strong>{data.site.company_legal}</strong> – MST{" "}
                <strong>{data.site.tax_code}</strong>) được xây dựng chuyên biệt cho bài toán đồ vải B2B: sản lượng lớn, tiêu chuẩn vệ sinh khắt khe và tiến độ giao nhận chính xác theo giờ.
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Với hơn 7 năm vận hành thực chiến, chúng tôi chuẩn hóa toàn bộ quy trình từ lọc nước, định lượng hóa chất tự động, phân luồng chống nhiễm chéo đến phiếu cân kiểm đếm 2 chiều và đối soát hóa đơn VAT tập trung cho khách hàng chuỗi.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-slate-200 aspect-[16/10]">
                <img
                  src={data.factory.image}
                  alt="Xưởng vận hành GOODLAUNDRY"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 6 KPIs */}
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {data.stats.map((st) => (
              <div
                key={st.label}
                className="rounded-xl border border-slate-200 bg-white px-3 py-5 text-center shadow-sm"
              >
                <div className="text-2xl font-extrabold text-[#0e7c7b]">{st.value}</div>
                <div className="mt-1 text-xs font-medium text-slate-600">{st.label}</div>
              </div>
            ))}
          </div>

          {/* Core Strengths & Network */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#102437]">Cam kết vận hành B2B</h3>
              <div className="mt-4 space-y-3">
                {data.why_choose_us.map((w) => (
                  <div key={w.title} className="rounded-xl bg-[#f3f5f8] p-4">
                    <div className="text-sm font-bold text-[#102437]">{w.title}</div>
                    <div className="mt-0.5 text-xs text-slate-600">{w.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#102437]">
                Pháp nhân &amp; Mạng lưới cơ sở
              </h3>
              <div className="mt-4 rounded-xl border border-[#0e7c7b]/30 bg-[#f0fdfa] p-4 text-sm text-slate-700">
                <div className="font-bold text-[#102437]">{data.site.company_legal}</div>
                <div className="mt-1 text-xs">Mã số thuế: {data.site.tax_code}</div>
                <div className="mt-1 text-xs">Hotline / Zalo: {data.site.hotline}</div>
                <div className="mt-1 text-xs">Email: {data.site.email}</div>
              </div>

              <div className="mt-4 space-y-3">
                {data.network.map((reg) => (
                  <div key={reg.region} className="rounded-xl bg-[#f3f5f8] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#102437]">{reg.region}</span>
                      <span className="text-xs font-semibold text-[#0e7c7b]">{reg.summary}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{reg.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <QuoteCtaSection />
    </div>
  );
}
