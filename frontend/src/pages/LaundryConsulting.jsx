import { useState } from "react";
import { api } from "../api.js";
import { PageHero } from "../components/Ui.jsx";

const MODELS = [
  "Tiệm giặt sấy dân sinh / giặt tự động (Coin/Auto Laundry)",
  "Xưởng giặt ủi công nghiệp quy mô vừa (200–500 kg/ngày)",
  "Xưởng giặt ủi công nghiệp quy mô lớn (500–1.000+ kg/ngày)",
  "Hợp tác liên kết cơ sở / Định hướng nhượng quyền GOODLAUNDRY",
];

export default function LaundryConsulting() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    model_type: MODELS[0],
    budget: "",
    note: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const setField = (k) => (e) => setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await api("/consultations", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setFeedback({ ok: true, text: res.message });
      setForm({ name: "", phone: "", location: "", model_type: MODELS[0], budget: "", note: "" });
    } catch (err) {
      setFeedback({ ok: false, text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHero
        badge="Tư vấn setup & vận hành thực chiến"
        title="Muốn mở tiệm giặt hoặc giặt tự động?"
        subtitle="Đồng hành từ khâu khảo sát mặt bằng, lựa chọn cấu hình máy giặt – sấy tối ưu vốn, thiết kế quy trình vận hành đến định hướng liên kết thương hiệu GOODLAUNDRY."
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Tư vấn mô hình giặt" },
        ]}
      />

      <div className="w-full space-y-8 px-4 py-10 sm:px-6 lg:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["1. Tư vấn mô hình & tài chính", "Phân tích tệp khách hàng khu vực, dự toán chi phí đầu tư, điểm hòa vốn và thời gian thu hồi vốn."],
            ["2. Cấu hình máy móc & phụ trợ", "Lựa chọn tổ hợp máy giặt, máy sấy, là lô, hệ thống điện 3 pha, cấp thoát nước và lọc nước."],
            ["3. Chuyển giao SOP vận hành", "Đào tạo phân loại vải, định mức hóa chất, xử lý tẩy điểm và quy trình QC hạn chế đền bù."],
            ["4. Định hướng liên kết chuỗi", "Cơ hội tham gia mạng lưới cơ sở liên kết GOODLAUNDRY để cùng khai thác nguồn khách hàng B2B."],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-sm font-extrabold text-[#102437]">{title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

        <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <h3 className="text-xl font-extrabold text-[#102437]">
            Đăng ký nhận tư vấn mô hình giặt
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Để lại thông tin dự kiến của bạn, đội ngũ setup xưởng sẽ liên hệ trao đổi trực tiếp.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                type="text"
                placeholder="Họ và tên *"
                value={form.name}
                onChange={setField("name")}
                className="input-field"
              />
              <input
                required
                type="tel"
                placeholder="Số điện thoại / Zalo *"
                value={form.phone}
                onChange={setField("phone")}
                className="input-field"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                type="text"
                placeholder="Tỉnh / Thành phố dự kiến mở *"
                value={form.location}
                onChange={setField("location")}
                className="input-field"
              />
              <input
                type="text"
                placeholder="Ngân sách dự kiến (tuỳ chọn)"
                value={form.budget}
                onChange={setField("budget")}
                className="input-field"
              />
            </div>
            <select
              value={form.model_type}
              onChange={setField("model_type")}
              className="input-field"
            >
              {MODELS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <textarea
              rows="3"
              placeholder="Ghi chú thêm về mặt bằng hoặc nhu cầu cần tư vấn..."
              value={form.note}
              onChange={setField("note")}
              className="input-field"
            />
            <button type="submit" disabled={submitting} className="btn-teal w-full py-3">
              {submitting ? "Đang gửi..." : "Gửi đăng ký tư vấn"}
            </button>

            {feedback && (
              <div
                className={`rounded-lg border px-4 py-3 text-sm ${
                  feedback.ok
                    ? "border-teal-200 bg-teal-50 text-teal-800"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {feedback.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
