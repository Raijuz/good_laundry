import { useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../api.js";
import { ChevronDown } from "../components/Icons.jsx";
import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { LoadingState } from "../components/Ui.jsx";

export default function Home() {
  const { data, loading, error } = useApi("/home");
  const [openFaq, setOpenFaq] = useState(0);

  if (loading || error) {
    return <LoadingState loading={loading} error={error} />;
  }

  return (
    <div className="w-full divide-y divide-slate-200">
      {/* 1. Hero Banner (full-width edge-to-edge) */}
      <section className="w-full bg-white py-8 md:py-12">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-2xl font-extrabold leading-[1.3] tracking-tight text-[#102437] sm:text-4xl xl:text-[44px]">
                {data.hero.title}
              </h1>
              <p className="mt-4 text-base text-slate-600 md:text-lg">
                {data.hero.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#bao-gia" className="btn-teal px-6 py-3">
                  Nhận báo giá
                </a>
                <a href="tel:0984000802" className="btn-outline-dark px-6 py-3">
                  Gọi 0984 000 802
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 sm:text-[13.5px]">
                {data.hero.trust_items.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    {idx > 0 && <span className="text-slate-300">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
                <img
                  src={data.hero.image}
                  alt="Xưởng giặt ủi công nghiệp GOODLAUNDRY"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 rounded-lg bg-[#102437]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
                  Xưởng vận hành công nghiệp thực tế
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dải số liệu (6 KPIs) */}
      <section className="w-full bg-white py-6 md:py-8">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {data.stats.map((st) => (
              <div
                key={st.label}
                className="rounded-xl border border-slate-200/80 bg-[#f3f5f8] px-4 py-5 text-center"
              >
                <div className="text-2xl font-extrabold tracking-tight text-[#0e7c7b] md:text-3xl">
                  {st.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-600 sm:text-[13px]">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Giải pháp riêng cho từng ngành (6 sub-routes) */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold tracking-tight text-[#102437] md:text-2xl">
              Giải pháp riêng cho từng ngành
            </h2>
            <Link
              to="/giai-phap"
              className="text-xs font-semibold text-[#0e7c7b] hover:underline sm:text-sm"
            >
              Xem tất cả ›
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.solutions.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className="group rounded-xl border border-slate-200/80 bg-[#f3f5f8] p-5 transition hover:border-[#0e7c7b] hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#102437] group-hover:text-[#0e7c7b]">
                    {item.name}
                  </h3>
                  <span className="text-sm text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0e7c7b]">
                    →
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
                  {item.short_desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Dịch vụ (5 sub-routes) */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold tracking-tight text-[#102437] md:text-2xl">
              Dịch vụ
            </h2>
            <Link
              to="/dich-vu"
              className="text-xs font-semibold text-[#0e7c7b] hover:underline sm:text-sm"
            >
              Chi tiết dịch vụ ›
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {data.services.map((sv) => (
              <Link
                key={sv.slug}
                to={sv.path}
                className="group rounded-xl border border-slate-200/80 bg-[#f3f5f8] p-5 transition hover:border-[#0e7c7b] hover:bg-white hover:shadow-sm"
              >
                <h3 className="text-[15px] font-bold text-[#102437] group-hover:text-[#0e7c7b]">
                  {sv.name}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 sm:text-[13px]">{sv.short_desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Vì sao doanh nghiệp chọn chúng tôi */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <h2 className="mb-5 text-xl font-extrabold tracking-tight text-[#102437] md:text-2xl">
            Vì sao doanh nghiệp chọn chúng tôi
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.why_choose_us.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200/80 bg-[#f3f5f8] p-5"
              >
                <h3 className="text-base font-bold text-[#102437]">{item.title}</h3>
                <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Quy trình giao nhận khép kín (6 bước) */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold tracking-tight text-[#102437] md:text-2xl">
              Quy trình giao nhận khép kín
            </h2>
            <Link
              to="/nang-luc-quy-trinh"
              className="text-xs font-semibold text-[#0e7c7b] hover:underline sm:text-sm"
            >
              Xem quy trình SOP ›
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {data.process.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-slate-200/80 bg-[#f3f5f8] px-4 py-5 text-center"
              >
                <div className="text-base font-extrabold text-[#102437]">{step.step}</div>
                <div className="mt-1.5 text-xs font-medium text-slate-600 sm:text-[13.5px]">
                  {step.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Năng lực xưởng */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <img
                  src={data.factory.secondary_image}
                  alt="Hệ thống máy giặt và máy sấy công nghiệp"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="text-xl font-extrabold tracking-tight text-[#102437] md:text-2xl">
                {data.factory.title}
              </h2>
              <div className="mt-4 rounded-xl border border-slate-200/80 bg-[#f3f5f8] p-6">
                <ul className="space-y-3 text-sm text-slate-700 sm:text-[15px]">
                  {data.factory.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0e7c7b]" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4">
                <Link
                  to="/nang-luc-quy-trinh"
                  className="text-sm font-semibold text-[#0e7c7b] hover:underline"
                >
                  Tìm hiểu năng lực vận hành chi tiết →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Đối tác tiêu biểu & Đánh giá */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold tracking-tight text-[#102437] md:text-2xl">
              Đối tác tiêu biểu
            </h2>
            <Link
              to="/khach-hang"
              className="text-xs font-semibold text-[#0e7c7b] hover:underline sm:text-sm"
            >
              Xem khách hàng ›
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {data.partners.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-[#f3f5f8] px-4 py-5 text-center"
              >
                <div className="text-xs font-extrabold uppercase tracking-wide text-[#102437]">
                  {partner.name}
                </div>
                <div className="mt-1 text-[11px] text-slate-500">{partner.sector}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {data.testimonials.map((item) => (
              <div
                key={item.author}
                className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#f3f5f8] p-5"
              >
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-4 border-t border-slate-200/80 pt-3 text-xs">
                  <span className="font-bold text-[#102437]">{item.author}</span>
                  <span className="text-slate-500">
                    {" "}
                    · {item.role} · {item.company}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Gói dịch vụ theo sản lượng */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <h2 className="mb-5 text-xl font-extrabold tracking-tight text-[#102437] md:text-2xl">
            Gói dịch vụ theo sản lượng
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {data.packages.items.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-xl border p-6 ${
                  pkg.highlighted
                    ? "border-[#0e7c7b]/40 bg-[#f0fdfa]/60"
                    : "border-slate-200/80 bg-[#f3f5f8]"
                }`}
              >
                <h3 className="text-base font-bold text-[#102437]">{pkg.name}</h3>
                <div className="mt-1 text-sm font-semibold text-[#0e7c7b]">
                  {pkg.volume}
                </div>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  {pkg.target}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <span className="text-xs font-medium text-slate-600 sm:text-sm">
              {data.packages.discount_note}
            </span>
            <Link to="/bang-gia-hop-tac" className="btn-outline-dark px-4 py-2 text-xs sm:text-sm">
              Xem chi tiết
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Mạng lưới cơ sở */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-[#eef6f6] via-[#f3f5f8] to-[#e6eff7] p-6">
                <div>
                  <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#0e7c7b] shadow-sm">
                    Mạng lưới 14+ cơ sở vận hành
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-[#102437] md:text-xl">
                    Bản đồ Hà Nội · TP.HCM · Phan Thiết
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Hệ thống xưởng kết nối điều phối công suất chéo, sẵn sàng phục vụ các chuỗi khách sạn, F&amp;B và doanh nghiệp đa chi nhánh trên toàn quốc.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-white/90 p-3.5 shadow-sm">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#102437]">
                      <span className="h-2 w-2 rounded-full bg-[#0e7c7b]" />
                      Miền Bắc
                    </div>
                    <div className="mt-1 text-xs text-slate-500">Hà Nội (10 cơ sở)</div>
                  </div>
                  <div className="rounded-lg bg-white/90 p-3.5 shadow-sm">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#102437]">
                      <span className="h-2 w-2 rounded-full bg-[#0e7c7b]" />
                      Miền Trung
                    </div>
                    <div className="mt-1 text-xs text-slate-500">Phan Thiết &amp; liên kết</div>
                  </div>
                  <div className="rounded-lg bg-white/90 p-3.5 shadow-sm">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#102437]">
                      <span className="h-2 w-2 rounded-full bg-[#0e7c7b]" />
                      Miền Nam
                    </div>
                    <div className="mt-1 text-xs text-slate-500">TP.HCM (4+ cơ sở)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              {data.network.map((reg) => (
                <div
                  key={reg.region}
                  className="rounded-xl border border-slate-200/80 bg-[#f3f5f8] p-5"
                >
                  <h3 className="text-base font-bold text-[#102437]">{reg.region}</h3>
                  <div className="mt-1 text-xs font-semibold text-[#0e7c7b] sm:text-sm">
                    {reg.summary}
                  </div>
                  <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">{reg.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Banner tư vấn mô hình giặt */}
      <section className="w-full bg-[#f3f5f8] py-7">
        <div className="flex w-full flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-10">
          <div>
            <h2 className="text-base font-extrabold text-[#102437] md:text-lg">
              {data.consulting_banner.title}
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              {data.consulting_banner.subtitle}
            </p>
          </div>
          <Link to={data.consulting_banner.cta_path} className="btn-teal shrink-0">
            {data.consulting_banner.cta_label}
          </Link>
        </div>
      </section>

      {/* 12. Câu hỏi thường gặp */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <h2 className="mb-5 text-xl font-extrabold tracking-tight text-[#102437] md:text-2xl">
            Câu hỏi thường gặp
          </h2>

          <div className="space-y-2.5">
            {data.faqs.map((faq, idx) => {
              const expanded = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-xl border border-slate-200/80 bg-[#f3f5f8]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(expanded ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#102437] transition hover:text-[#0e7c7b]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        expanded ? "rotate-180 text-[#0e7c7b]" : ""
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="border-t border-slate-200/70 bg-white px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Kêu gọi hành động cuối trang */}
      <QuoteCtaSection />
    </div>
  );
}
