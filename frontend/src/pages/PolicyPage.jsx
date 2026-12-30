import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { PageHero } from "../components/Ui.jsx";

const POLICIES = {
  privacy: {
    badge: "Chính sách & Bảo mật",
    title: "Chính sách bảo mật thông tin doanh nghiệp",
    sections: [
      [
        "1. Mục đích thu thập thông tin",
        "GOODLAUNDRY chỉ thu thập thông tin liên hệ, địa chỉ giao nhận, sản lượng ước tính và thông tin xuất hóa đơn VAT nhằm phục vụ việc báo giá, thực hiện hợp đồng giặt ủi và đối soát chứng từ định kỳ.",
      ],
      [
        "2. Cam kết bảo mật dữ liệu đối tác",
        "Toàn bộ dữ liệu sản lượng buồng phòng, tần suất vận hành và thông tin hợp đồng của khách hàng được bảo mật nội bộ nghiêm ngặt, tuyệt đối không chia sẻ cho bên thứ ba ngoài mục đích thực hiện nghĩa vụ thuế/pháp lý theo quy định.",
      ],
      [
        "3. Liên hệ cập nhật thông tin",
        "Quý đối tác có thể yêu cầu cập nhật đầu mối phối hợp hoặc thông tin xuất hóa đơn bất kỳ lúc nào qua Hotline/Zalo 0984 000 802 hoặc email goodlaundry.vn@gmail.com.",
      ],
    ],
  },
  compensation: {
    badge: "SLA & Cam kết chất lượng",
    title: "Điều khoản kiểm đếm & đền bù đồ vải minh bạch",
    sections: [
      [
        "1. Quy trình kiểm đếm & cân 2 chiều",
        "Mọi chuyến nhận đồ bẩn và bàn giao đồ sạch đều có phiếu giao nhận ghi rõ số lượng/khối lượng kèm chữ ký xác nhận của nhân viên giao nhận GOODLAUNDRY và đại diện kho của khách hàng. Tỷ lệ thất thoát thực tế toàn hệ thống duy trì dưới 0,1%.",
      ],
      [
        "2. Cam kết giặt lại miễn phí (QC)",
        "Trường hợp phát hiện đồ vải chưa đạt độ sạch hoặc độ phẳng theo tiêu chuẩn đã thống nhất khi bàn giao, GOODLAUNDRY tiếp nhận và xử lý giặt lại hoàn toàn miễn phí trong chuyến gần nhất.",
      ],
      [
        "3. Nguyên tắc đền bù hư hỏng / thất thoát",
        "Nếu xảy ra hư hỏng rách, cháy hoặc thất thoát đồ vải được xác nhận do lỗi vận hành của xưởng, GOODLAUNDRY thực hiện đền bù trực tiếp hoặc khấu trừ ngay vào kỳ đối soát tháng theo biểu khung khấu hao tuổi thọ đồ vải quy định rõ trong phụ lục hợp đồng.",
      ],
    ],
  },
};

export default function PolicyPage({ type = "privacy" }) {
  const content = POLICIES[type] || POLICIES.privacy;

  return (
    <div>
      <PageHero
        badge={content.badge}
        title={content.title}
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: content.title },
        ]}
      />

      <div className="w-full px-4 py-10 sm:px-6 lg:px-10">
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          {content.sections.map(([heading, body]) => (
            <div key={heading}>
              <h2 className="text-lg font-extrabold text-[#102437]">{heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">{body}</p>
            </div>
          ))}
        </div>
      </div>

      <QuoteCtaSection />
    </div>
  );
}
