import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="text-6xl font-extrabold text-[#0e7c7b]">404</div>
      <h1 className="mt-3 text-2xl font-extrabold text-[#102437]">
        Không tìm thấy trang bạn yêu cầu
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Đường dẫn có thể đã thay đổi. Vui lòng quay về trang chủ hoặc chọn danh mục trên thanh điều hướng.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-teal">
          Về trang chủ
        </Link>
        <Link to="/nhan-bao-gia" className="btn-outline-dark">
          Nhận báo giá
        </Link>
      </div>
    </div>
  );
}
