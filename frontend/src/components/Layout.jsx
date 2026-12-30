import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { ChevronDown } from "./Icons.jsx";

export const INDUSTRY_LINKS = [
  {
    label: "Khách sạn & Resort",
    path: "/giai-phap/khach-san-resort",
    desc: "Khăn, ga, vỏ gối, áo choàng",
  },
  {
    label: "Nhà hàng & F&B",
    path: "/giai-phap/nha-hang-fb",
    desc: "Khăn bàn, tạp dề, đồng phục",
  },
  {
    label: "Spa, Salon, Mẹ & bé",
    path: "/giai-phap/spa-salon-me-va-be",
    desc: "Khăn liệu trình, xử lý tinh dầu",
  },
  {
    label: "Bệnh viện & Phòng khám",
    path: "/giai-phap/benh-vien-phong-kham",
    desc: "Phân luồng, giặt khử khuẩn",
  },
  {
    label: "Trường học & Ký túc xá",
    path: "/giai-phap/truong-hoc-ky-tuc-xa",
    desc: "Khối lượng theo học kỳ",
  },
  {
    label: "Doanh nghiệp & Nhà máy",
    path: "/giai-phap/doanh-nghiep-nha-may",
    desc: "Đồng phục, đồ bảo hộ",
  },
];

export const SERVICE_LINKS = [
  {
    label: "Giặt ướt công nghiệp",
    path: "/dich-vu/giat-uot-cong-nghiep",
    desc: "Máy 60–80 kg/lần",
  },
  {
    label: "Sấy công nghiệp",
    path: "/dich-vu/say-cong-nghiep",
    desc: "Khô đều, giữ phom",
  },
  {
    label: "Ủi / là đồ vải",
    path: "/dich-vu/ui-la-do-vai",
    desc: "Máy là lô, ủi hơi nước",
  },
  {
    label: "Phân loại & đóng gói",
    path: "/dich-vu/phan-loai-dong-goi",
    desc: "Kiểm đếm, dán nhãn",
  },
  {
    label: "Giặt hấp / giặt khô",
    path: "/dich-vu/giat-hap-giat-kho",
    desc: "Đồ vải cao cấp, giữ phom",
  },
];

const NAV_ITEMS = [
  { label: "Giải pháp theo ngành", path: "/giai-phap", children: INDUSTRY_LINKS },
  { label: "Dịch vụ", path: "/dich-vu", children: SERVICE_LINKS },
  { label: "Bảng giá & Hợp tác", path: "/bang-gia-hop-tac" },
  { label: "Năng lực & Quy trình", path: "/nang-luc-quy-trinh" },
  { label: "Khách hàng", path: "/khach-hang" },
  { label: "Về chúng tôi", path: "/ve-chung-toi" },
];

const FOOTER_LINKS = [
  { label: "Tư vấn mô hình giặt", path: "/tu-van-mo-hinh-giat" },
  { label: "Liên hệ", path: "/lien-he" },
  { label: "Blog", path: "/blog" },
  { label: "Tải hồ sơ năng lực", path: "/ho-so-nang-luc" },
  { label: "Chính sách bảo mật", path: "/chinh-sach-bao-mat" },
  { label: "Điều khoản đền bù", path: "/dieu-khoan-den-bu" },
];

const BUBBLES = [
  { bottom: -28, left: "4%", dur: "6.4s", delay: "-2.1s", scale: 0.95, sway: "12px" },
  { bottom: -75, left: "10%", dur: "5.4s", delay: "-4.9s", scale: 0.75, sway: "-14px" },
  { bottom: -90, left: "15%", dur: "5.8s", delay: "-3.4s", scale: 1.05, sway: "16px" },
  { bottom: -37, left: "19%", dur: "6.2s", delay: "-0.9s", scale: 0.85, sway: "-10px" },
  { bottom: -58, left: "24%", dur: "5.6s", delay: "-2.5s", scale: 0.9, sway: "14px" },
  { bottom: -10, left: "30%", dur: "6.8s", delay: "-4.1s", scale: 1.1, sway: "-16px" },
  { bottom: -22, left: "34%", dur: "4.9s", delay: "-3.8s", scale: 0.7, sway: "10px" },
  { bottom: -4, left: "39%", dur: "5.2s", delay: "-1.6s", scale: 0.82, sway: "-12px" },
  { bottom: -86, left: "44%", dur: "5.5s", delay: "-4.5s", scale: 1.0, sway: "15px" },
  { bottom: -110, left: "48%", dur: "6.6s", delay: "-5.9s", scale: 1.15, sway: "-14px" },
  { bottom: -64, left: "53%", dur: "5.0s", delay: "-0.5s", scale: 0.72, sway: "11px" },
  { bottom: -28, left: "58%", dur: "6.1s", delay: "-2.7s", scale: 0.95, sway: "-15px" },
  { bottom: -95, left: "63%", dur: "5.3s", delay: "-1.5s", scale: 0.8, sway: "13px" },
  { bottom: -80, left: "70%", dur: "6.5s", delay: "-0.2s", scale: 1.08, sway: "-12px" },
  { bottom: -45, left: "76%", dur: "5.7s", delay: "-3.1s", scale: 0.88, sway: "14px" },
  { bottom: -65, left: "82%", dur: "6.0s", delay: "-1.3s", scale: 0.96, sway: "-16px" },
  { bottom: -120, left: "87%", dur: "6.7s", delay: "-2.9s", scale: 1.12, sway: "12px" },
  { bottom: -62, left: "92%", dur: "5.1s", delay: "-0.3s", scale: 0.78, sway: "-10px" },
  { bottom: -140, left: "8%", dur: "5.9s", delay: "-3.3s", scale: 0.92, sway: "14px" },
  { bottom: -130, left: "96%", dur: "5.4s", delay: "-1.8s", scale: 0.84, sway: "-13px" },
];

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState(null);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  const isActive = (item) =>
    pathname === item.path || pathname.startsWith(`${item.path}/`);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Full-width Sticky Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="flex w-full items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-10">
          {/* Brand Logo */}
          <Link
            to="/"
            className="shrink-0 text-lg font-extrabold tracking-tight text-[#102437] md:text-xl"
          >
            GOODLAUNDRY
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex xl:gap-3">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              const hasChildren = Boolean(item.children?.length);

              return (
                <div key={item.path} className="group relative">
                  <Link
                    to={item.path}
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-[#f0fdfa] font-semibold text-[#0e7c7b]"
                        : "text-slate-700 hover:bg-slate-100 hover:text-[#102437]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:rotate-180" />
                    )}
                  </Link>

                  {hasChildren && (
                    <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                      <div
                        className={`rounded-xl border border-slate-200 bg-white p-2 shadow-xl ${
                          item.children.length >= 6
                            ? "grid w-[520px] grid-cols-2 gap-1"
                            : "w-72 space-y-0.5"
                        }`}
                      >
                        {item.children.map((sub) => {
                          const subActive = pathname === sub.path;
                          return (
                            <Link
                              key={sub.path}
                              to={sub.path}
                              className={`block rounded-lg px-3.5 py-2.5 transition ${
                                subActive
                                  ? "bg-[#f0fdfa] text-[#0e7c7b]"
                                  : "hover:bg-slate-50"
                              }`}
                            >
                              <div className="text-[13.5px] font-semibold text-[#102437]">
                                {sub.label}
                              </div>
                              {sub.desc && (
                                <div className="mt-0.5 text-xs text-slate-500">
                                  {sub.desc}
                                </div>
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="hidden shrink-0 lg:block">
            <Link to="/nhan-bao-gia" className="btn-teal whitespace-nowrap">
              Nhận báo giá
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/nhan-bao-gia"
              className="rounded-lg bg-[#0e7c7b] px-3 py-1.5 text-xs font-semibold text-white"
            >
              Nhận báo giá
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Mở menu"
              className="rounded-lg border border-slate-200 p-2 text-[#102437]"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = expandedGroup === item.path;
                return (
                  <div key={item.path} className="border-b border-slate-100 last:border-0">
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.path}
                        className={`flex-1 py-2.5 text-sm font-semibold ${
                          isActive(item) ? "text-[#0e7c7b]" : "text-[#102437]"
                        }`}
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() => setExpandedGroup(isExpanded ? null : item.path)}
                          className="p-2 text-slate-500"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && isExpanded && (
                      <div className="mb-2 space-y-1 rounded-lg bg-slate-50 p-2">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.path}
                            to={sub.path}
                            className="block rounded-md px-3 py-2 text-xs font-medium text-slate-700 hover:bg-white hover:text-[#0e7c7b]"
                          >
                            <span className="font-semibold text-[#102437]">{sub.label}</span>
                            {sub.desc && <span className="text-slate-500"> · {sub.desc}</span>}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Teal Footer (#0e7c7b matching CTA buttons) + Animated Glossy Soap Bubbles */}
      <footer className="relative w-full overflow-hidden bg-[#0e7c7b] text-white">
        {/* Animated soap bubbles */}
        <div className="bubble-container" aria-hidden="true">
          {BUBBLES.map((b, i) => (
            <span
              key={i}
              className="gsn-bubble"
              style={{
                left: b.left,
                bottom: `${b.bottom}px`,
                "--dur": b.dur,
                "--delay": b.delay,
                "--max-scale": b.scale,
                "--sway": b.sway,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 w-full px-4 py-12 sm:px-6 lg:px-10">
          <div className="grid gap-8 border-b border-white/20 pb-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <Link to="/" className="text-xl font-extrabold tracking-tight text-white">
                GOODLAUNDRY
              </Link>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/90">
                Giải pháp giặt ủi công nghiệp khép kín cho khách sạn, F&amp;B, spa, bệnh viện, trường học và nhà máy tại Hà Nội, TP.HCM &amp; Phan Thiết.
              </p>
              <div className="mt-4 space-y-1 text-sm text-white/95">
                <div>
                  Hotline / Zalo:{" "}
                  <a href="tel:0984000802" className="font-bold text-white hover:underline">
                    0984 000 802
                  </a>
                </div>
                <div>
                  Email:{" "}
                  <a
                    href="mailto:goodlaundry.vn@gmail.com"
                    className="font-semibold text-white hover:underline"
                  >
                    goodlaundry.vn@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="text-xs font-bold uppercase tracking-wider text-white">
                Giải pháp theo ngành
              </div>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-white/90">
                {INDUSTRY_LINKS.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="transition hover:text-white hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <div className="text-xs font-bold uppercase tracking-wider text-white">
                Danh mục dịch vụ
              </div>
              <ul className="mt-3 space-y-2 text-sm text-white/90">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="transition hover:text-white hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 text-xs leading-relaxed text-white/90 sm:text-[13px]">
            <div className="font-semibold text-white">
              GOODLAUNDRY · Công ty TNHH Kinh doanh &amp; Dịch vụ Như Ý · MST 0316052357
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {FOOTER_LINKS.map((link, idx) => (
                <span key={link.path} className="inline-flex items-center gap-2.5">
                  {idx > 0 && <span className="text-white/50">·</span>}
                  <Link
                    to={link.path}
                    className="font-medium text-white/90 transition hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
