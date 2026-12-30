import { Link, useSearchParams } from "react-router-dom";
import { useApi } from "../api.js";
import { LoadingState, PageHero } from "../components/Ui.jsx";

export default function BlogList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
  const { data, loading, error } = useApi(`/posts?page=${page}&page_size=9`);

  return (
    <div>
      <PageHero
        badge="Kiến thức & Kinh nghiệm đồ vải"
        title="Blog kiến thức giặt ủi công nghiệp & bảo quản đồ vải"
        subtitle="Chia sẻ kinh nghiệm vận hành đồ vải buồng phòng, nhà hàng, spa và kỹ thuật xử lý vết bẩn chuyên sâu."
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Blog" },
        ]}
      />

      <LoadingState loading={loading} error={error} />

      {data && (
        <div className="w-full px-4 py-10 sm:px-6 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((post) => (
              <Link
                key={post.id}
                to={post.path}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-[#0e7c7b] hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={post.image || "/images/service-giat-say.jpg"}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="text-xs text-slate-400">{post.date}</div>
                  <h2 className="mt-1.5 line-clamp-2 text-base font-bold text-[#102437] group-hover:text-[#0e7c7b]">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-[#0e7c7b]">
                    Đọc bài viết →
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {data.total_pages > 1 && (
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {Array.from({ length: data.total_pages }, (_, idx) => idx + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setSearchParams(p === 1 ? {} : { page: String(p) })}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                    p === page
                      ? "border-[#0e7c7b] bg-[#0e7c7b] text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-[#0e7c7b]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
