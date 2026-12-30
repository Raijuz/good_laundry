import { Link } from "react-router-dom";

export function PageHero({ badge, title, subtitle, breadcrumbs = [], actions }) {
  return (
    <section className="w-full border-b border-slate-200 bg-white py-10 md:py-12">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        {breadcrumbs.length > 0 && (
          <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            {breadcrumbs.map((bc, idx) => {
              const last = idx === breadcrumbs.length - 1;
              return (
                <span key={`${bc.label}-${idx}`} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span>/</span>}
                  {last || !bc.path ? (
                    <span className="font-medium text-[#102437]">{bc.label}</span>
                  ) : (
                    <Link to={bc.path} className="hover:text-[#0e7c7b]">
                      {bc.label}
                    </Link>
                  )}
                </span>
              );
            })}
          </nav>
        )}
        {badge && (
          <span className="mb-3 inline-block rounded-full bg-[#f0fdfa] px-3 py-1 text-xs font-semibold text-[#0e7c7b]">
            {badge}
          </span>
        )}
        <h1 className="max-w-4xl text-2xl font-extrabold leading-[1.3] tracking-tight text-[#102437] md:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{subtitle}</p>
        )}
        {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}

export function LoadingState({ loading, error }) {
  if (loading) {
    return (
      <div className="py-20 text-center text-sm text-slate-500">
        Đang tải dữ liệu...
      </div>
    );
  }
  if (error) {
    return (
      <div className="py-20 text-center text-sm text-red-600">
        {error}
      </div>
    );
  }
  return null;
}
