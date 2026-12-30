import { useState } from "react";
import { useApi } from "../api.js";
import { ChevronDown } from "../components/Icons.jsx";
import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { LoadingState, PageHero } from "../components/Ui.jsx";

export default function PricingCooperation() {
  const { data, loading, error } = useApi("/pricing");
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      <PageHero
        badge="Bảng giá B2B & Chính sách hợp đồng"
        title="Bảng giá & Gói hợp tác theo sản lượng"
        subtitle="Minh bạch đơn giá, tối ưu chi phí theo quy mô đồ vải mỗi ngày. Hỗ trợ giặt thử miễn phí, đối soát tập trung theo kỳ và xuất hóa đơn VAT đầy đủ."
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Bảng giá & Hợp tác" },
        ]}
        actions={
          <>
            <a href="#bao-gia" className="btn-teal">
              Nhận báo giá chi tiết
            </a>
            <a href="tel:0984000802" className="btn-outline-dark">
              Tư vấn hợp đồng: 0984 000 802
            </a>
          </>
        }
      />

      <LoadingState loading={loading} error={error} />

      {data && (
        <div className="w-full space-y-8 px-4 py-10 sm:px-6 lg:px-10">
          {/* 3 Volume Packages */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-xl font-extrabold text-[#102437] md:text-2xl">
              Gói dịch vụ theo sản lượng
            </h2>
            <p className="mt-1 text-sm text-[#0e7c7b] font-semibold">
              {data.discount_note}
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {data.packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`flex flex-col justify-between rounded-2xl border p-6 ${
                    pkg.highlighted
                      ? "border-[#0e7c7b] bg-[#f0fdfa]/50 shadow-sm"
                      : "border-slate-200 bg-[#f3f5f8]"
                  }`}
                >
                  <div>
                    {pkg.highlighted && (
                      <span className="mb-3 inline-block rounded-full bg-[#0e7c7b] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        Phổ biến nhất
                      </span>
                    )}
                    <h3 className="text-lg font-extrabold text-[#102437]">{pkg.name}</h3>
                    <div className="mt-1 text-base font-bold text-[#0e7c7b]">{pkg.volume}</div>
                    <p className="mt-1 text-xs text-slate-600">{pkg.target}</p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                      {pkg.features.map((ft) => (
                        <li key={ft} className="flex items-start gap-2">
                          <span className="font-bold text-[#0e7c7b]">✓</span>
                          <span>{ft}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a href="#bao-gia" className="btn-teal mt-6 w-full">
                    Nhận báo giá gói {pkg.name}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Reference Price Table */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-xl font-extrabold text-[#102437]">
              Khung đơn giá tham khảo theo nhóm đồ vải
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Đơn giá chính thức được tối ưu dựa trên khối lượng bình quân/ngày, khoảng cách giao nhận và yêu cầu đóng gói riêng.
            </p>

            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#102437] text-white">
                    <th className="px-4 py-3 font-semibold">Nhóm đồ vải / Dịch vụ</th>
                    <th className="px-4 py-3 text-center font-semibold">Đơn vị</th>
                    <th className="px-4 py-3 font-semibold">Khung giá tham khảo</th>
                    <th className="px-4 py-3 font-semibold">Ghi chú</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {data.reference_items.map((row) => (
                    <tr key={row.category} className="odd:bg-white even:bg-[#f8fafc]">
                      <td className="px-4 py-3.5 font-semibold text-[#102437]">{row.category}</td>
                      <td className="px-4 py-3.5 text-center text-slate-600">{row.unit}</td>
                      <td className="px-4 py-3.5 font-bold text-[#0e7c7b]">{row.range}</td>
                      <td className="px-4 py-3.5 text-xs text-slate-500">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQs */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-4 text-xl font-extrabold text-[#102437]">
              Câu hỏi thường gặp về giá &amp; hợp đồng
            </h2>
            <div className="space-y-2.5">
              {data.faqs.map((faq, idx) => {
                const expanded = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-[#f3f5f8]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(expanded ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#102437]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          expanded ? "rotate-180 text-[#0e7c7b]" : ""
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div className="border-t border-slate-200 bg-white px-5 py-4 text-sm leading-relaxed text-slate-600">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <QuoteCtaSection />
    </div>
  );
}
