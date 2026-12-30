import { useState } from "react";
import { api } from "../api.js";
import { PageHero } from "../components/Ui.jsx";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const setField = (k) => (e) => setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await api("/contact", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setFeedback({ ok: true, text: res.message });
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setFeedback({ ok: false, text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHero
        badge="Kết nối với GOODLAUNDRY"
        title="Liên hệ khảo sát, hợp tác & chăm sóc khách hàng"
        subtitle="Đội ngũ điều phối B2B luôn sẵn sàng hỗ trợ báo giá, đặt lịch giặt thử và giải đáp thắc mắc trên toàn hệ thống Hà Nội – TP.HCM – Phan Thiết."
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Liên hệ" },
        ]}
      />

      <div className="w-full px-4 py-10 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-[#102437]">Thông tin pháp nhân &amp; liên hệ</h2>
              <div className="mt-3 space-y-2 text-sm text-slate-600">
                <div className="font-semibold text-[#102437]">
                  GOODLAUNDRY – Công ty TNHH Kinh doanh &amp; Dịch vụ Như Ý
                </div>
                <div>Mã số thuế: 0316052357</div>
                <div>
                  Hotline / Zalo:{" "}
                  <a href="tel:0984000802" className="font-bold text-[#0e7c7b] hover:underline">
                    0984 000 802
                  </a>
                </div>
                <div>
                  Email:{" "}
                  <a
                    href="mailto:goodlaundry.vn@gmail.com"
                    className="font-medium text-[#0e7c7b] hover:underline"
                  >
                    goodlaundry.vn@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {[
              ["Khu vực Hà Nội", "10 cơ sở vận hành", "Phục vụ nhanh các quận nội thành và khu vực lân cận."],
              ["Khu vực TP. Hồ Chí Minh", "4 cơ sở, đang mở cơ sở thứ 5", "Phục vụ các quận trung tâm, Phú Nhuận, Bình Thạnh, Quận 7, TP. Thủ Đức."],
              ["Các tỉnh & Phan Thiết", "Cơ sở liên kết, định hướng mở rộng", "Đáp ứng cụm resort nghỉ dưỡng và đối tác chuỗi liên tỉnh."],
            ].map(([region, count, desc]) => (
              <div
                key={region}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#102437]">{region}</span>
                  <span className="text-xs font-semibold text-[#0e7c7b]">{count}</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{desc}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-xl font-extrabold text-[#102437]">Gửi tin nhắn trực tiếp</h2>
              <form onSubmit={onSubmit} className="mt-5 space-y-4">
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
                    type="email"
                    placeholder="Email *"
                    value={form.email}
                    onChange={setField("email")}
                    className="input-field"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="tel"
                    placeholder="Số điện thoại"
                    value={form.phone}
                    onChange={setField("phone")}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Tiêu đề"
                    value={form.subject}
                    onChange={setField("subject")}
                    className="input-field"
                  />
                </div>
                <textarea
                  required
                  rows="5"
                  placeholder="Nội dung liên hệ *"
                  value={form.message}
                  onChange={setField("message")}
                  className="input-field"
                />
                <button type="submit" disabled={submitting} className="btn-teal px-8 py-3">
                  {submitting ? "Đang gửi..." : "Gửi liên hệ"}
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
      </div>
    </div>
  );
}
