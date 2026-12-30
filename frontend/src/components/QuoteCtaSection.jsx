import { useState } from "react";
import { api } from "../api.js";

const INDUSTRIES = [
  "Khách sạn & Resort",
  "Nhà hàng & F&B",
  "Spa, Salon, Mẹ & bé",
  "Bệnh viện & Phòng khám",
  "Trường học & Ký túc xá",
  "Doanh nghiệp & Nhà máy",
];

const REGIONS = ["Hà Nội", "TP. Hồ Chí Minh", "Phan Thiết / Tỉnh khác"];

const VOLUMES = [
  "Dưới 100 kg/ngày",
  "100–300 kg/ngày",
  "300–700 kg/ngày",
  "700–1.000 kg/ngày",
  "Trên 1.000 kg/ngày",
];

export default function QuoteCtaSection({ defaultIndustry = "" }) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    industry: defaultIndustry || INDUSTRIES[0],
    region: REGIONS[0],
    estimated_volume: VOLUMES[1],
    note: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const setField = (k) => (e) => setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await api("/quotes", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setFeedback({ ok: true, text: res.message });
      setForm((prev) => ({ ...prev, name: "", company: "", phone: "", note: "" }));
    } catch (err) {
      setFeedback({ ok: false, text: err.message || "Không thể gửi yêu cầu, vui lòng thử lại." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="bao-gia"
      className="w-full pt-10 pb-14 text-white md:pt-12 md:pb-16"
      style={{
        background:
          "linear-gradient(180deg, #102437 0%, #102437 58%, #0f3a4a 76%, #0e5c63 90%, #0e7c7b 100%)",
      }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Heading + Contact Info + Quote Form grouped together */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                Sẵn sàng khảo sát và giặt thử?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Đăng ký khảo sát đồ vải tận nơi và giặt thử miễn phí để đánh giá trực tiếp chất lượng trước khi ký hợp đồng.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-slate-200">
                <span>
                  Hotline / Zalo:{" "}
                  <a href="tel:0984000802" className="font-bold text-white hover:underline">
                    0984 000 802
                  </a>
                </span>
                <span>
                  Email:{" "}
                  <a
                    href="mailto:goodlaundry.vn@gmail.com"
                    className="font-medium text-white hover:underline"
                  >
                    goodlaundry.vn@gmail.com
                  </a>
                </span>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-5 rounded-xl bg-white p-5 text-slate-800 shadow-md md:p-6"
            >
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <input
                  required
                  type="text"
                  placeholder="Họ tên *"
                  value={form.name}
                  onChange={setField("name")}
                  className="input-field"
                />
                <input
                  required
                  type="text"
                  placeholder="Công ty / Đơn vị *"
                  value={form.company}
                  onChange={setField("company")}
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
                <select
                  value={form.industry}
                  onChange={setField("industry")}
                  className="input-field"
                >
                  {INDUSTRIES.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
                <select
                  value={form.region}
                  onChange={setField("region")}
                  className="input-field"
                >
                  {REGIONS.map((reg) => (
                    <option key={reg} value={reg}>
                      Khu vực: {reg}
                    </option>
                  ))}
                </select>
                <select
                  value={form.estimated_volume}
                  onChange={setField("estimated_volume")}
                  className="input-field"
                >
                  {VOLUMES.map((vol) => (
                    <option key={vol} value={vol}>
                      {vol}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-teal px-6 py-3"
                >
                  {submitting ? "Đang gửi..." : "Gửi yêu cầu báo giá"}
                </button>
                <span className="text-xs text-slate-500">
                  Phản hồi báo giá trong 30 phút làm việc
                </span>
              </div>

              {feedback && (
                <div
                  className={`mt-4 rounded-lg border px-4 py-2.5 text-xs font-medium ${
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

          {/* Right Column: Industrial Washing Machines Image */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-white/15 bg-slate-800 shadow-lg">
              <img
                src="/images/service-giat-say.jpg"
                alt="Hệ thống máy giặt công nghiệp GOODLAUNDRY"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102437]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl bg-[#102437]/80 px-4 py-2.5 text-xs font-medium text-white backdrop-blur">
                <span>Hệ thống máy giặt lồng ngang công nghiệp</span>
                <span className="rounded bg-[#0e7c7b] px-2 py-0.5 font-semibold">
                  Giặt thử miễn phí
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
