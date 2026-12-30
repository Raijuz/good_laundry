import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Solutions from "./pages/Solutions.jsx";
import SolutionDetail from "./pages/SolutionDetail.jsx";
import Services from "./pages/Services.jsx";
import ServiceDetail from "./pages/ServiceDetail.jsx";
import PricingCooperation from "./pages/PricingCooperation.jsx";
import CapabilityProcess from "./pages/CapabilityProcess.jsx";
import Customers from "./pages/Customers.jsx";
import About from "./pages/About.jsx";
import QuotePage from "./pages/QuotePage.jsx";
import LaundryConsulting from "./pages/LaundryConsulting.jsx";
import Contact from "./pages/Contact.jsx";
import BlogList from "./pages/BlogList.jsx";
import PostDetail from "./pages/PostDetail.jsx";
import PolicyPage from "./pages/PolicyPage.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        {/* Trang chủ */}
        <Route path="/" element={<Home />} />

        {/* Giải pháp theo ngành + 6 sub-routes:
            /giai-phap/khach-san-resort
            /giai-phap/nha-hang-fb
            /giai-phap/spa-salon-me-va-be
            /giai-phap/benh-vien-phong-kham
            /giai-phap/truong-hoc-ky-tuc-xa
            /giai-phap/doanh-nghiep-nha-may */}
        <Route path="/giai-phap" element={<Solutions />} />
        <Route path="/giai-phap/:slug" element={<SolutionDetail />} />

        {/* Dịch vụ + 5 sub-routes:
            /dich-vu/giat-uot-cong-nghiep
            /dich-vu/say-cong-nghiep
            /dich-vu/ui-la-do-vai
            /dich-vu/phan-loai-dong-goi
            /dich-vu/giat-hap-giat-kho */}
        <Route path="/dich-vu" element={<Services />} />
        <Route path="/dich-vu/:slug" element={<ServiceDetail />} />

        {/* Các mục còn lại trên Header */}
        <Route path="/bang-gia-hop-tac" element={<PricingCooperation />} />
        <Route path="/nang-luc-quy-trinh" element={<CapabilityProcess />} />
        <Route path="/khach-hang" element={<Customers />} />
        <Route path="/ve-chung-toi" element={<About />} />
        <Route path="/nhan-bao-gia" element={<QuotePage />} />

        {/* Các route từ Banner & Footer */}
        <Route path="/tu-van-mo-hinh-giat" element={<LaundryConsulting />} />
        <Route path="/lien-he" element={<Contact />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<PostDetail />} />
        <Route path="/ho-so-nang-luc" element={<CapabilityProcess isProfileDownload />} />
        <Route path="/chinh-sach-bao-mat" element={<PolicyPage type="privacy" />} />
        <Route path="/dieu-khoan-den-bu" element={<PolicyPage type="compensation" />} />

        {/* Tương thích chuyển hướng từ các đường dẫn cũ */}
        <Route path="/bang-gia" element={<Navigate to="/bang-gia-hop-tac" replace />} />
        <Route path="/gioi-thieu" element={<Navigate to="/ve-chung-toi" replace />} />
        <Route path="/tin-tuc" element={<Navigate to="/blog" replace />} />
        <Route path="/tin-tuc.html" element={<Navigate to="/blog" replace />} />
        <Route path="/lien-he.html" element={<Navigate to="/lien-he" replace />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
