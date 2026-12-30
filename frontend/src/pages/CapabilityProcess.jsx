import { useApi } from "../api.js";
import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { LoadingState, PageHero } from "../components/Ui.jsx";

export default function CapabilityProcess({ isProfileDownload = false }) {
  const { data, loading, error } = useApi("/capability");

  return (
    <div>
      <PageHero
        badge={isProfileDownload ? "Hồ sơ năng lực GOODLAUNDRY" : "Năng lực xưởng & SOP 6 bước"}
        title={
          isProfileDownload
            ? "Hồ sơ năng lực giặt ủi công nghiệp GOODLAUNDRY"
            : "Năng lực vận hành & Quy trình giao nhận khép kín"
        }
        subtitle="Công suất tối đa 1.000 kg/ngày, dây chuyền máy giặt – sấy – là lô đồng bộ và quy trình kiểm soát chất lượng (QC) 2 chiều giúp tỷ lệ giao đúng hẹn đạt >99,5%."
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: isProfileDownload ? "Tải hồ sơ năng lực" : "Năng lực & Quy trình" },
        ]}
        actions={
          <>
            {isProfileDownload && (
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-teal"
              >
                In / Lưu PDF Hồ sơ năng lực
              </button>
            )}
            <a href="#bao-gia" className={isProfileDownload ? "btn-outline-dark" : "btn-teal"}>
              Đăng ký tham quan xưởng &amp; giặt thử
            </a>
          </>
        }
      />

      <LoadingState loading={loading} error={error} />

      {data && (
        <div className="w-full space-y-8 px-4 py-10 sm:px-6 lg:px-10">
          {/* Stats */}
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

          {/* Factory Specs */}
          <div className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 aspect-[16/10]">
                <img
                  src={data.factory.image}
                  alt="Năng lực xưởng GOODLAUNDRY"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <h2 className="text-xl font-extrabold text-[#102437] md:text-2xl">
                Cấu hình thiết bị &amp; nhân sự xưởng
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Hệ thống máy công nghiệp vận hành liên tục theo ca cùng quy trình lọc nước mềm và bơm hóa chất định lượng tự động.
              </p>
              <div className="mt-4 space-y-2.5">
                {data.factory.specs.map((sp) => (
                  <div
                    key={sp}
                    className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#f3f5f8] px-4 py-3 text-sm font-semibold text-[#102437]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#0e7c7b]" />
                    <span>{sp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed 6-step Closed-loop Process */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-xl font-extrabold text-[#102437] md:text-2xl">
              Quy trình giao nhận khép kín 6 bước
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {data.process.map((step) => (
                <div
                  key={step.step}
                  className="rounded-xl border border-slate-200/80 bg-[#f3f5f8] p-5"
                >
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0e7c7b] text-sm font-extrabold text-white">
                    {step.step}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#102437]">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Network */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-4 text-xl font-extrabold text-[#102437]">
              Mạng lưới 14+ cơ sở toàn quốc
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {data.network.map((reg) => (
                <div
                  key={reg.region}
                  className="rounded-xl border border-slate-200/80 bg-[#f3f5f8] p-5"
                >
                  <h3 className="text-base font-bold text-[#102437]">{reg.region}</h3>
                  <div className="mt-1 text-sm font-semibold text-[#0e7c7b]">{reg.summary}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{reg.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <QuoteCtaSection />
    </div>
  );
}
