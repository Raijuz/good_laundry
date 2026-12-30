import { Link } from "react-router-dom";
import { useApi } from "../api.js";
import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { LoadingState, PageHero } from "../components/Ui.jsx";

export default function Solutions() {
  const { data, loading, error } = useApi("/solutions");

  return (
    <div>
      <PageHero
        badge="6 giải pháp chuyên biệt"
        title="Giải pháp giặt ủi công nghiệp riêng cho từng ngành"
        subtitle="Mỗi ngành có đặc thù đồ vải, vết bẩn và khung giờ xoay vòng khác nhau. GOODLAUNDRY thiết kế quy trình phân luồng, nhiệt độ và hóa chất tối ưu cho từng mô hình vận hành."
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Giải pháp theo ngành" },
        ]}
        actions={
          <>
            <a href="#bao-gia" className="btn-teal">
              Nhận báo giá theo ngành
            </a>
            <a href="tel:0984000802" className="btn-outline-dark">
              Gọi 0984 000 802
            </a>
          </>
        }
      />

      <LoadingState loading={loading} error={error} />

      {data && (
        <section className="w-full px-4 py-10 sm:px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-[#0e7c7b] hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="text-xs font-semibold text-[#0e7c7b]">{item.short_desc}</div>
                  <h2 className="mt-1 text-lg font-extrabold text-[#102437] group-hover:text-[#0e7c7b]">
                    {item.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.tagline}
                  </p>
                  <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-[#0e7c7b]">
                    Xem giải pháp chi tiết →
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
