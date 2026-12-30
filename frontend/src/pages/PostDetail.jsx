import { Link, useParams } from "react-router-dom";
import { useApi } from "../api.js";
import QuoteCtaSection from "../components/QuoteCtaSection.jsx";
import { LoadingState, PageHero } from "../components/Ui.jsx";

export default function PostDetail() {
  const { slug } = useParams();
  const { data: post, loading, error } = useApi(`/posts/${slug}`);

  return (
    <div>
      <PageHero
        badge={post?.date || "Blog"}
        title={post?.title || "Bài viết"}
        breadcrumbs={[
          { label: "Trang chủ", path: "/" },
          { label: "Blog", path: "/blog" },
          { label: post?.title || "Chi tiết" },
        ]}
      />

      <LoadingState loading={loading} error={error} />

      {post && (
        <div className="w-full px-4 py-10 sm:px-6 lg:px-10">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
            {post.image && (
              <div className="mb-6 overflow-hidden rounded-xl border border-slate-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="max-h-[420px] w-full object-cover"
                />
              </div>
            )}
            <div
              className="wp-content"
              dangerouslySetInnerHTML={{ __html: post.content_html }}
            />
          </article>

          {post.related?.length > 0 && (
            <div className="mt-8">
              <h3 className="mb-4 text-lg font-extrabold text-[#102437]">Bài viết khác</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {post.related.map((rel) => (
                  <Link
                    key={rel.id}
                    to={rel.path}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#0e7c7b]"
                  >
                    <div className="text-xs text-slate-400">{rel.date}</div>
                    <div className="mt-1 line-clamp-2 text-sm font-bold text-[#102437]">
                      {rel.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <QuoteCtaSection />
    </div>
  );
}
