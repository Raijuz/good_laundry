# GOODLAUNDRY – Hệ thống Giặt ủi Công nghiệp B2B

Ứng dụng web B2B sử dụng **FastAPI** (backend) + **ReactJS + Tailwind CSS** (frontend, Vite).

## Chạy dự án

**Terminal 1 – Backend (FastAPI):**
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn backend.main:app --reload --port 8000
```

**Terminal 2 – Frontend (React + Tailwind CSS):**
```bash
cd frontend
npm install
npm run dev
```
- Website: http://localhost:5173
- Swagger API Docs: http://localhost:8000/docs

## Hệ thống Route

### Header & Trang chính
- `/` – Trang chủ (13 khối B2B theo wireframe: Hero, 6 chỉ số KPI, Giải pháp 6 ngành, 5 Dịch vụ cốt lõi, Vì sao chọn chúng tôi, Quy trình khép kín 6 bước, Năng lực xưởng, Đối tác & Đánh giá, Gói hợp tác theo sản lượng, Mạng lưới 14+ cơ sở, Banner tư vấn mở tiệm, FAQ, Form nhận báo giá & giặt thử)
- `/giai-phap` – Tổng quan Giải pháp theo ngành
  - `/giai-phap/khach-san-resort` – Khách sạn & Resort
  - `/giai-phap/nha-hang-fb` – Nhà hàng & F&B
  - `/giai-phap/spa-salon-me-va-be` – Spa, Salon, Mẹ & bé
  - `/giai-phap/benh-vien-phong-kham` – Bệnh viện & Phòng khám
  - `/giai-phap/truong-hoc-ky-tuc-xa` – Trường học & Ký túc xá
  - `/giai-phap/doanh-nghiep-nha-may` – Doanh nghiệp & Nhà máy
- `/dich-vu` – Tổng quan Danh mục dịch vụ
  - `/dich-vu/giat-uot-cong-nghiep` – Giặt ướt công nghiệp
  - `/dich-vu/say-cong-nghiep` – Sấy công nghiệp
  - `/dich-vu/ui-la-do-vai` – Ủi / là đồ vải
  - `/dich-vu/phan-loai-dong-goi` – Phân loại & đóng gói
  - `/dich-vu/giat-hap-giat-kho` – Giặt hấp / giặt khô
- `/bang-gia-hop-tac` – Bảng giá & Hợp tác
- `/nang-luc-quy-trinh` – Năng lực & Quy trình
- `/khach-hang` – Khách hàng & Đối tác tiêu biểu
- `/ve-chung-toi` – Về chúng tôi
- `/nhan-bao-gia` – Nhận báo giá & Đăng ký giặt thử

### Footer & Mở rộng
- `/tu-van-mo-hinh-giat` – Tư vấn mở tiệm giặt / giặt tự động
- `/lien-he` – Liên hệ
- `/blog` & `/blog/:slug` – Blog kiến thức đồ vải
- `/ho-so-nang-luc` – Hồ sơ năng lực (hỗ trợ in / xuất PDF)
- `/chinh-sach-bao-mat` – Chính sách bảo mật
- `/dieu-khoan-den-bu` – Điều khoản đền bù
