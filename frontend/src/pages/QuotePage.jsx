import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { PageHero } from "../components/Ui.jsx";

export default function QuotePage() {
  return (
    <div>
      <PageHero
        badge="Khảo sát & Giặt thử miễn phí"
        title="Nhận báo giá giặt ủi công nghiệp cho đơn vị của bạn"
        subtitle="Để lại thông tin sản lượng và nhóm đồ vải. Chuyên viên B2B GOODLAUNDRY sẽ gửi bảng chào giá chi tiết kèm lịch nhận mẫu giặt thử miễn phí trong 30 phút làm việc."
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Nhận báo giá" },
        ]}
      />

      <div className="w-full px-4 py-8 sm:px-6 lg:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Giặt thử miễn phí", "Đánh giá trực tiếp độ sạch, độ phẳng và mùi hương trước khi ký hợp đồng."],
            ["Xuất hóa đơn VAT", "Bảng kê đối soát minh bạch cuối kỳ và hóa đơn GTGT đầy đủ."],
            ["Giao nhận đúng hẹn >99,5%", "Xe giao nhận chuyên trách theo khung giờ cố định mỗi ngày."],
            ["Đền bù rõ ràng", "Phiếu cân kiểm đếm 2 chiều, tỷ lệ thất thoát thực tế <0,1%."],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-bold text-[#102437]">{title}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <QuoteCtaSection />
    </div>
  );
}
