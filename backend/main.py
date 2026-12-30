from __future__ import annotations

import json
import os
from datetime import datetime
from pathlib import Path
from typing import Any, Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
SUBMISSIONS_FILE = DATA_DIR / "submissions.json"

app = FastAPI(
    title="GOODLAUNDRY B2B API",
    description="Backend API cho hệ thống giặt ủi công nghiệp GOODLAUNDRY",
    version="3.0.0",
)

cors_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
]
extra_origins = os.getenv("CORS_ORIGINS", "")
if extra_origins:
    cors_origins.extend(
        origin.strip().rstrip("/")
        for origin in extra_origins.split(",")
        if origin.strip()
    )

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _load_json(filename: str, default: Any) -> Any:
    path = DATA_DIR / filename
    if not path.exists():
        return default
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


POSTS: list[dict[str, Any]] = _load_json("posts.json", [])

SOLUTIONS: list[dict[str, Any]] = [
    {
        "slug": "khach-san-resort",
        "path": "/giai-phap/khach-san-resort",
        "name": "Khách sạn & Resort",
        "short_desc": "Khăn, ga, vỏ gối, áo choàng",
        "tagline": "Đảm bảo đồ vải buồng phòng luôn trắng sáng, mềm mại và giao đúng khung giờ thay phòng.",
        "image": "/images/giat-ui-khach-san.jpg",
        "items": [
            "Ga trải giường, vỏ chăn, vỏ gối tiêu chuẩn 3–5 sao",
            "Khăn tắm, khăn mặt, khăn tay, thảm chân cotton dày",
            "Áo choàng tắm, dép vải, rèm cửa, tấm bảo vệ nệm",
            "Đồng phục lễ tân, buồng phòng và bộ phận vận hành",
        ],
        "challenges": [
            "Công suất phòng biến động mạnh vào cuối tuần và mùa cao điểm du lịch.",
            "Yêu cầu độ trắng đồng đều, không mùi hóa chất nồng và giữ độ bông xốp của khăn.",
            "Cần giao nhận đúng khung giờ cố định để kịp xoay vòng buồng phòng.",
        ],
        "standards": [
            "Phân luồng riêng đồ buồng phòng trắng và đồ màu; giặt ở chế độ nhiệt kiểm soát 60–75°C.",
            "Định lượng hóa chất tự động giúp sợi vải bền gấp 1.4 lần so với giặt tẩy thủ công.",
            "Là lô công nghiệp phẳng phiu, gấp chuẩn kích thước kệ kho khách sạn và đóng bao PE chống ẩm.",
            "Cân và ký biên bản 2 chiều theo từng chủng loại đồ vải.",
        ],
        "recommended_package": "Chuyên nghiệp (300–700 kg/ngày) hoặc Sản lượng lớn (700–1.000 kg/ngày)",
    },
    {
        "slug": "nha-hang-fb",
        "path": "/giai-phap/nha-hang-fb",
        "name": "Nhà hàng & F&B",
        "short_desc": "Khăn bàn, tạp dề, đồng phục",
        "tagline": "Xử lý triệt để vết dầu mỡ, nước sốt, rượu vang và giữ phom phẳng chuẩn bàn tiệc.",
        "image": "/images/giat-ui-nha-hang.jpg",
        "items": [
            "Khăn trải bàn tiệc, khăn overlay, khăn ăn (napkin)",
            "Áo bọc ghế, nơ ghế trung tâm hội nghị – tiệc cưới",
            "Đồng phục bếp, tạp dề, khăn lau chuyên dụng khu bếp",
            "Đồng phục nhân viên phục vụ, quản lý nhà hàng",
        ],
        "challenges": [
            "Vết bẩn hữu cơ cứng đầu: dầu mỡ, cà ri, nước tương, rượu vang đỏ và cà phê.",
            "Khăn bàn, khăn ăn cần phẳng tuyệt đối, không ố vàng hay lưu mùi thức ăn.",
            "Lịch tiệc phát sinh gấp cần xoay vòng đồ vải nhanh trong 12–24 giờ.",
        ],
        "standards": [
            "Tiền xử lý (pre-spotting) vết dầu mỡ và đạm bằng enzyme chuyên dụng trước khi vào lồng giặt.",
            "Giặt ướt công nghiệp kết hợp chất trợ kiềm an toàn, khử mùi thực phẩm triệt để.",
            "Ủi máy là lô khổ lớn giúp khăn bàn thẳng nếp, đồng đều để gấp tạo hình bàn tiệc.",
            "Phân loại đóng gói riêng theo từng chi nhánh trong chuỗi F&B.",
        ],
        "recommended_package": "Tiêu chuẩn (100–300 kg/ngày) hoặc Hợp đồng chuỗi F&B",
    },
    {
        "slug": "spa-salon-me-va-be",
        "path": "/giai-phap/spa-salon-me-va-be",
        "name": "Spa, Salon, Mẹ & bé",
        "short_desc": "Khăn liệu trình, xử lý tinh dầu",
        "tagline": "Khử sạch tinh dầu tích tụ trong sợi khăn, dịu nhẹ tuyệt đối cho làn da nhạy cảm và trẻ nhỏ.",
        "image": "/images/giat-ui-spa.jpg",
        "items": [
            "Khăn trải giường massage, khăn quấn người, khăn cuốn đầu",
            "Khăn ủ mặt, áo choàng spa, váy quây liệu trình",
            "Khăn choàng cắt nhuộm salon tóc, khăn gội đầu",
            "Khăn xô, chăn gối, đồ vải chăm sóc Mẹ & bé sau sinh",
        ],
        "challenges": [
            "Tinh dầu massage, sáp, kem dưỡng thấm sâu gây bết sợi khăn và mùi hôi dầu cũ.",
            "Thuốc nhuộm, hóa chất salon dễ làm lem màu nếu không tách luồng.",
            "Đồ vải Mẹ & bé đòi hỏi hóa chất trung tính, không gây kích ứng da.",
        ],
        "standards": [
            "Công thức nhũ hóa tinh dầu chuyên biệt giúp khăn spa sạch sâu, thông thoáng và mềm xốp.",
            "Lồng giặt riêng hoàn toàn cho nhóm Mẹ & bé với nước lọc mềm và chất giặt dịu nhẹ không hương liệu gắt.",
            "Sấy khử khuẩn nhiệt độ chuẩn, loại bỏ nấm mốc và tác nhân gây dị ứng da.",
            "Đóng gói kín từng lố theo ca liệu trình để cơ sở dễ bảo quản trong tủ ấm.",
        ],
        "recommended_package": "Tiêu chuẩn (100–300 kg/ngày)",
    },
    {
        "slug": "benh-vien-phong-kham",
        "path": "/giai-phap/benh-vien-phong-kham",
        "name": "Bệnh viện & Phòng khám",
        "short_desc": "Phân luồng, giặt khử khuẩn",
        "tagline": "Quy trình phân luồng một chiều, giặt khử khuẩn nhiệt – hóa chất nghiêm ngặt chống nhiễm khuẩn chéo.",
        "image": "/images/xuong-giatsaynhanh.jpg",
        "items": [
            "Ga giường bệnh nhân, vỏ gối, chăn mền nội trú",
            "Áo blouse bác sĩ, điều dưỡng, đồng phục kỹ thuật viên",
            "Đồ vải phòng thủ thuật, phòng khám đa khoa, nha khoa, thẩm mỹ y khoa",
            "Rèm ngăn giường bệnh, khăn trải bàn khám",
        ],
        "challenges": [
            "Nguy cơ nhiễm khuẩn chéo cao nếu trộn lẫn đồ vải y tế với đồ vải dân dụng.",
            "Cần xử lý vết máu, dịch sinh học và thuốc sát khuẩn mà không làm mục sợi vải.",
            "Yêu cầu chứng từ, quy trình kiểm soát vệ sinh và giao nhận đúng giờ giao ca.",
        ],
        "standards": [
            "Phân luồng khu bẩn – khu sạch một chiều, lồng giặt và xe đẩy tách biệt hoàn toàn.",
            "Chu trình giặt khử khuẩn kết hợp nhiệt độ cao và hóa chất diệt khuẩn đạt chuẩn y tế.",
            "Hệ thống lọc nước và trung hòa pH đảm bảo đồ vải an toàn cho bệnh nhân lưu trú dài ngày.",
            "Đóng túi niêm phong sạch ngay sau khi sấy – là, vận chuyển bằng thùng kín khử trùng.",
        ],
        "recommended_package": "Chuyên nghiệp (300–700 kg/ngày) hoặc Sản lượng lớn",
    },
    {
        "slug": "truong-hoc-ky-tuc-xa",
        "path": "/giai-phap/truong-hoc-ky-tuc-xa",
        "name": "Trường học & Ký túc xá",
        "short_desc": "Khối lượng theo học kỳ",
        "tagline": "Đáp ứng linh hoạt đợt cao điểm theo tuần/học kỳ cho trường bán trú, nội trú và ký túc xá.",
        "image": "/images/may-giat-say-electrolux.jpg",
        "items": [
            "Chăn, ga, gối, nệm mỏng phòng ngủ bán trú mầm non – tiểu học",
            "Bộ đồ giường ký túc xá đại học, trung tâm đào tạo, khu lưu trú học viên",
            "Đồng phục thể chất, áo khoác, rèm cửa phòng học – hội trường",
            "Khăn ăn, tạp dề khu bếp ăn bán trú trường học",
        ],
        "challenges": [
            "Sản lượng dồn dập vào cuối tuần, cuối tháng hoặc kỳ nghỉ giữa học kỳ.",
            "Cần phân loại chính xác theo từng lớp học, tầng, tòa nhà ký túc xá để tránh nhầm lẫn.",
            "Ngân sách cố định theo năm học, yêu cầu hóa đơn VAT và chứng từ đối soát rõ ràng.",
        ],
        "standards": [
            "Gắn mã/nhãn phân loại theo từng lớp, phòng hoặc tòa KTX ngay từ khâu thu gom.",
            "Giặt sấy khử khuẩn, loại bỏ mạt bụi và mùi ẩm mốc mùa mưa cho chăn gối học sinh.",
            "Năng lực điều phối tăng ca lên tới 1.000 kg/ngày cho các đợt tổng vệ sinh toàn trường.",
            "Đối soát minh bạch theo tháng/học kỳ, xuất hóa đơn tài chính đầy đủ.",
        ],
        "recommended_package": "Tiêu chuẩn hoặc Chuyên nghiệp linh hoạt theo học kỳ",
    },
    {
        "slug": "doanh-nghiep-nha-may",
        "path": "/giai-phap/doanh-nghiep-nha-may",
        "name": "Doanh nghiệp & Nhà máy",
        "short_desc": "Đồng phục, đồ bảo hộ",
        "tagline": "Giặt sạch dầu mỡ công nghiệp, bụi xưởng và phân chia đồng phục theo từng bộ phận – ca kíp.",
        "image": "/images/store.png",
        "items": [
            "Đồng phục công nhân sản xuất, kỹ sư nhà máy, xưởng cơ khí – thực phẩm",
            "Quần áo bảo hộ lao động, áo phản quang, mũ vải, găng tay vải",
            "Đồng phục văn phòng, showroom, chuỗi siêu thị – bán lẻ",
            "Chăn ga khu lưu trú chuyên gia và phòng nghỉ ca nhà máy",
        ],
        "challenges": [
            "Quần áo bảo hộ bám bụi công nghiệp, dầu máy hoặc mùi nguyên liệu sản xuất.",
            "Số lượng nhân sự lớn chia nhiều ca, cần trả đúng size/mã nhân viên hoặc tổ đội.",
            "Yêu cầu độ bền đường may, dải phản quang và logo thêu/in trên đồng phục.",
        ],
        "standards": [
            "Thiết lập chương trình giặt riêng cho vải kaki, kate, vải chống tĩnh điện và đồ bảo hộ dày.",
            "Kiểm đếm, phân loại, dán nhãn theo từng phân xưởng / phòng ban trước khi đóng kiện.",
            "Lịch xe giao nhận cố định theo ca sản xuất, không làm gián đoạn vận hành nhà máy.",
            "Hợp đồng dài hạn ổn định đơn giá, đối soát tự động cuối kỳ.",
        ],
        "recommended_package": "Chuyên nghiệp (300–700 kg/ngày) hoặc Sản lượng lớn (700–1.000 kg/ngày)",
    },
]

SERVICES: list[dict[str, Any]] = [
    {
        "slug": "giat-uot-cong-nghiep",
        "path": "/dich-vu/giat-uot-cong-nghiep",
        "name": "Giặt ướt công nghiệp",
        "short_desc": "Máy 60–80 kg/lần",
        "tagline": "Hệ thống máy giặt công nghiệp lồng treo công suất 60–80 kg/mẻ kết hợp bơm định lượng hóa chất tự động.",
        "image": "/images/may-giat-say-electrolux.jpg",
        "specs": [
            "Công suất máy: 60–80 kg/mẻ (4 tổ hợp máy giặt công nghiệp)",
            "Nguồn nước: Qua hệ thống lọc làm mềm nước đa tầng",
            "Hóa chất: Bơm định lượng tự động theo từng chương trình vải",
            "Nhiệt độ giặt: Điều chỉnh linh hoạt 30°C – 80°C",
        ],
        "highlights": [
            "Tách riêng hoàn toàn chương trình giặt cho khăn trắng, ga giường, khăn spa tinh dầu và đồng phục màu.",
            "Lực vắt ly tâm cao giúp rút ngắn thời gian sấy, bảo vệ cấu trúc sợi cotton.",
            "Loại bỏ vết bẩn sâu, khử khuẩn và trung hòa pH không gây kích ứng da.",
        ],
        "suitable_for": ["Ga giường, vỏ gối khách sạn", "Khăn tắm, khăn spa", "Khăn bàn F&B", "Đồng phục & bảo hộ"],
    },
    {
        "slug": "say-cong-nghiep",
        "path": "/dich-vu/say-cong-nghiep",
        "name": "Sấy công nghiệp",
        "short_desc": "Khô đều, giữ phom",
        "tagline": "Sấy đảo chiều kiểm soát cảm biến độ ẩm giúp đồ vải khô đều, bông xốp và không co rút.",
        "image": "/images/service-giat-say.jpg",
        "specs": [
            "Thiết bị: 4 máy sấy công nghiệp công suất 60–80 kg/lần",
            "Cảm biến: Tự động ngắt khi đạt độ ẩm chuẩn của từng chất liệu",
            "Chế độ làm nguội: Cool-down chống nhăn gãy sợi vải",
            "Lọc bụi vải: Vệ sinh màng lọc định kỳ sau mỗi ca vận hành",
        ],
        "highlights": [
            "Khăn bông đạt độ phồng mềm tự nhiên, thấm hút tốt, không bị thô ráp như phơi nắng gắt.",
            "Chủ động tiến độ 100% bất kể mùa mưa ẩm kéo dài.",
            "Nhiệt độ sấy chuẩn giúp tiêu diệt vi khuẩn và nấm mốc còn sót lại.",
        ],
        "suitable_for": ["Khăn tắm khách sạn & resort", "Khăn liệu trình spa", "Chăn mền ký túc xá", "Đồng phục số lượng lớn"],
    },
    {
        "slug": "ui-la-do-vai",
        "path": "/dich-vu/ui-la-do-vai",
        "name": "Ủi / là đồ vải",
        "short_desc": "Máy là lô, ủi hơi nước",
        "tagline": "Kết hợp máy là lô công nghiệp khổ lớn cho đồ phẳng và bàn ủi hơi nước chuyên dụng cho đồng phục.",
        "image": "/images/service-giat-hap.jpg",
        "specs": [
            "Thiết bị phẳng: 1–2 máy là lô công nghiệp khổ rộng tốc độ cao",
            "Thiết bị định hình: Hệ thống bàn hút chân không & ủi hơi nước áp suất",
            "Độ ẩm đầu vào: Chuẩn hóa để mặt vải phẳng bóng tự nhiên",
            "Kiểm soát nhiệt: Phù hợp cotton, CVC, T300, T400, kaki, kate",
        ],
        "highlights": [
            "Ga giường, vỏ chăn, khăn trải bàn tiệc phẳng mịn đồng đều trên toàn bộ bề mặt.",
            "Đồng phục sơ mi, quần tây, blouse được ủi giữ ly sắc nét, không bóng cháy mặt vải.",
            "Tăng tốc độ hoàn thiện đơn hàng sản lượng 700–1.000 kg/ngày.",
        ],
        "suitable_for": ["Ga trải giường, vỏ chăn T300/T400", "Khăn bàn nhà hàng – hội nghị", "Sơ mi, đồng phục nhân sự", "Áo blouse y tế"],
    },
    {
        "slug": "phan-loai-dong-goi",
        "path": "/dich-vu/phan-loai-dong-goi",
        "name": "Phân loại & đóng gói",
        "short_desc": "Kiểm đếm, dán nhãn",
        "tagline": "Kiểm tra QC từng mẻ, phân loại theo nhóm/phòng ban, đóng màng PE sạch và dán nhãn đối soát rõ ràng.",
        "image": "/images/service-spa.png",
        "specs": [
            "Kiểm đếm: Cân & đếm 2 chiều kèm phiếu giao nhận có chữ ký",
            "Kiểm soát chất lượng (QC): Tách riêng đồ rách/ố cũ để báo khách hoặc giặt lại miễn phí",
            "Quy cách đóng gói: Bọc túi PE chống bụi ẩm hoặc treo mắc theo yêu cầu",
            "Định danh: Dán nhãn tên cơ sở, chi nhánh, bộ phận, ngày giao và khối lượng",
        ],
        "highlights": [
            "Giảm tỷ lệ thất thoát xuống dưới 0,1% nhờ quy trình định danh khép kín.",
            "Khách hàng chuỗi nhiều chi nhánh dễ dàng nhập kho ngay mà không mất công kiểm chia lại.",
            "Bảo vệ đồ vải sạch tuyệt đối trong suốt quá trình vận chuyển từ xưởng đến kho khách hàng.",
        ],
        "suitable_for": ["Chuỗi khách sạn, chuỗi spa/F&B", "Bệnh viện nhiều chuyên khoa", "Nhà máy chia theo phân xưởng", "Trường học & KTX"],
    },
    {
        "slug": "giat-hap-giat-kho",
        "path": "/dich-vu/giat-hap-giat-kho",
        "name": "Giặt hấp / giặt khô",
        "short_desc": "Đồ vải cao cấp, giữ phom",
        "tagline": "Xử lý dung môi và hơi nước chuyên sâu cho vest, đầm dạ hội, rèm cao cấp, chăn lông vũ và chất liệu kỵ nước.",
        "image": "/images/giat-hap-1.jpg",
        "specs": [
            "Công nghệ: Giặt khô dung môi an toàn & thổi phom hơi nước chân không",
            "Xử lý điểm: Tẩy điểm thủ công từng vết bẩn trước khi đưa vào máy",
            "Chất liệu: Len, lụa tơ tằm, dạ, tweed, da lộn, lông vũ, vest dựng canh",
            "Bàn giao: Ép phom, treo móc bọc túi bảo quản chuyên biệt",
        ],
        "highlights": [
            "Giữ nguyên cấu trúc dựng phom của vest quản lý, đồng phục lễ tân khách sạn 5 sao.",
            "Không co rút, không phai hay lem màu trên các chất liệu nhạy cảm với nước.",
            "Phục vụ trọn gói nhu cầu giặt đồ khách lưu trú (Guest Laundry) cho các khách sạn đối tác.",
        ],
        "suitable_for": ["Đồng phục quản lý, lễ tân, vest", "Đồ khách lưu trú khách sạn (Guest Laundry)", "Rèm cửa hai lớp, chăn lông vũ", "Trang phục lụa, len, dạ cao cấp"],
    },
]

SITE_DATA: dict[str, Any] = {
    "brand": "GOODLAUNDRY",
    "company_legal": "Công ty TNHH Kinh doanh & Dịch vụ Như Ý",
    "tax_code": "0316052357",
    "hotline": "0984 000 802",
    "hotline_raw": "0984000802",
    "email": "goodlaundry.vn@gmail.com",
    "navigation": [
        {
            "label": "Giải pháp theo ngành",
            "path": "/giai-phap",
            "children": [{"label": s["name"], "path": s["path"], "desc": s["short_desc"]} for s in SOLUTIONS],
        },
        {
            "label": "Dịch vụ",
            "path": "/dich-vu",
            "children": [{"label": sv["name"], "path": sv["path"], "desc": sv["short_desc"]} for sv in SERVICES],
        },
        {"label": "Bảng giá & Hợp tác", "path": "/bang-gia-hop-tac"},
        {"label": "Năng lực & Quy trình", "path": "/nang-luc-quy-trinh"},
        {"label": "Khách hàng", "path": "/khach-hang"},
        {"label": "Về chúng tôi", "path": "/ve-chung-toi"},
    ],
    "footer_links": [
        {"label": "Tư vấn mô hình giặt", "path": "/tu-van-mo-hinh-giat"},
        {"label": "Liên hệ", "path": "/lien-he"},
        {"label": "Blog", "path": "/blog"},
        {"label": "Tải hồ sơ năng lực", "path": "/ho-so-nang-luc"},
        {"label": "Chính sách bảo mật", "path": "/chinh-sach-bao-mat"},
        {"label": "Điều khoản đền bù", "path": "/dieu-khoan-den-bu"},
    ],
}

STATS = [
    {"value": "7+", "label": "năm kinh nghiệm"},
    {"value": "14", "label": "cơ sở"},
    {"value": "100+", "label": "đối tác"},
    {"value": "1.000", "label": "kg/ngày tối đa"},
    {"value": ">99,5%", "label": "giao đúng hẹn"},
    {"value": "<0,1%", "label": "thất thoát"},
]

WHY_CHOOSE_US = [
    {
        "title": "Quy trình công nghiệp",
        "desc": "Thiết bị, nhân sự, giao nhận theo hợp đồng",
    },
    {
        "title": "Đáp ứng sản lượng lớn",
        "desc": "700–1.000 kg/ngày",
    },
    {
        "title": "Giao nhận khép kín",
        "desc": "Phiếu có chữ ký, cân 2 chiều",
    },
    {
        "title": "Kiểm tra chất lượng (QC)",
        "desc": "Trước khi bàn giao",
    },
    {
        "title": "Đối soát & hóa đơn tập trung",
        "desc": "Minh bạch theo kỳ",
    },
    {
        "title": "Hợp đồng chuỗi",
        "desc": "Nhiều chi nhánh, đồng bộ chất lượng",
    },
]

CLOSED_PROCESS = [
    {"step": 1, "title": "Đầu mối phối hợp", "detail": "Cử nhân sự phụ trách riêng từng doanh nghiệp, thống nhất tiêu chuẩn đồ vải và đầu mối giao nhận."},
    {"step": 2, "title": "Ghi nhận sản lượng", "detail": "Kiểm đếm, cân 2 chiều tại điểm nhận kèm phiếu giao nhận có đầy đủ chữ ký xác nhận."},
    {"step": 3, "title": "Phân loại theo nhóm", "detail": "Tách luồng theo ngành, màu sắc, mức độ bẩn và gắn mã định danh riêng của từng khách hàng."},
    {"step": 4, "title": "Lịch nhận – trả", "detail": "Vận hành giặt – sấy – là lô và điều xe giao trả đúng khung giờ cố định trong hợp đồng."},
    {"step": 5, "title": "Kiểm tra QC", "detail": "Kiểm tra độ sạch, độ khô, độ phẳng và đóng gói PE kín trước khi xuất xưởng bàn giao."},
    {"step": 6, "title": "Đối soát định kỳ", "detail": "Tổng hợp bảng kê sản lượng minh bạch cuối tháng/kỳ, xuất hóa đơn VAT tập trung cho doanh nghiệp."},
]

FACTORY_CAPABILITY = {
    "title": "Năng lực xưởng",
    "image": "/images/xuong-giatsaynhanh.jpg",
    "secondary_image": "/images/may-giat-say-electrolux.jpg",
    "specs": [
        "4 máy giặt + 4 máy sấy, 60–80 kg/lần",
        "1–2 máy là lô công nghiệp",
        "Lọc nước và bơm hóa chất tự động",
        "25–31 nhân sự vận hành",
    ],
}

PARTNERS = [
    {"name": "Lotus Boutique Hotel", "sector": "Khách sạn & Lưu trú"},
    {"name": "An Miên Spa & Wellness", "sector": "Chuỗi Spa & Trị liệu"},
    {"name": "Maison F&B Dining", "sector": "Nhà hàng & Tiệc cưới"},
    {"name": "Tâm Đức Medical Clinic", "sector": "Phòng khám Đa khoa"},
    {"name": "Seaview Mũi Né Resort", "sector": "Resort Nghỉ dưỡng"},
    {"name": "VietTech Manufacturing", "sector": "Nhà máy Sản xuất"},
]

TESTIMONIALS = [
    {
        "quote": "Từ khi chuyển sang GOODLAUNDRY, tỷ lệ khăn và ga buồng phòng giao đúng khung 8h sáng luôn đạt gần như tuyệt đối, bề mặt vải phẳng và giữ độ trắng rất ổn định.",
        "author": "Chị Nguyễn Thu Hà",
        "role": "Trưởng bộ phận Buồng phòng",
        "company": "Lotus Boutique Hotel (85 phòng)",
    },
    {
        "quote": "Khăn spa dùng nhiều tinh dầu trước đây rất hay bị hôi dầu sau vài tuần, nhưng xưởng xử lý sạch mùi hoàn toàn. Bảng đối soát cuối tháng cho cả 4 cơ sở rất rõ ràng.",
        "author": "Anh Trần Minh Quân",
        "role": "Giám đốc Vận hành",
        "company": "Hệ thống An Miên Spa & Wellness",
    },
    {
        "quote": "Nhà hàng tiệc cưới cuối tuần thường tăng sản lượng gấp đôi nhưng xưởng vẫn đáp ứng kịp trong ngày, khăn bàn và áo ghế đóng gói theo từng sảnh rất tiện nhập kho.",
        "author": "Chị Lê Phương Thảo",
        "role": "Quản lý Thu mua",
        "company": "Maison F&B Dining Center",
    },
]

VOLUME_PACKAGES = [
    {
        "name": "Tiêu chuẩn",
        "volume": "100–300 kg/ngày",
        "target": "Spa, salon, nhà hàng, khách sạn nhỏ",
        "features": [
            "Giao nhận tận nơi 1 chuyến/ngày theo khung giờ cố định",
            "Giặt riêng lồng, phân loại và đóng gói tiêu chuẩn",
            "Phiếu cân 2 chiều, đối soát & xuất hóa đơn VAT theo tháng",
            "Ưu đãi hợp đồng khoán: giảm 3%",
        ],
    },
    {
        "name": "Chuyên nghiệp",
        "volume": "300–700 kg/ngày",
        "target": "Khách sạn, resort vừa, chuỗi spa/F&B",
        "highlighted": True,
        "features": [
            "Giao nhận 1–2 chuyến/ngày, ưu tiên xử lý nhanh mùa cao điểm",
            "Công thức hóa chất tinh chỉnh riêng cho chuẩn vải của đơn vị",
            "Đầu mối điều phối & QC phụ trách riêng, hỗ trợ chuỗi chi nhánh",
            "Ưu đãi hợp đồng khoán: giảm 5%",
        ],
    },
    {
        "name": "Sản lượng lớn",
        "volume": "700–1.000 kg/ngày",
        "target": "Khách sạn, resort, cụm cơ sở lớn",
        "features": [
            " Lịch xe chuyên trách nhiều khung giờ theo ca vận hành",
            "Đối soát & hóa đơn tập trung toàn hệ thống / tập đoàn",
            "Cam kết SLA tiến độ và dự phòng công suất tăng đột biến",
            "Ưu đãi hợp đồng khoán: tối đa 7%",
        ],
    },
]

NETWORK_REGIONS = [
    {
        "region": "Hà Nội",
        "summary": "10 cơ sở",
        "detail": "Phủ rộng các quận nội thành và cụm lưu trú, nhà hàng, bệnh viện, trường học tại Hà Nội.",
    },
    {
        "region": "TP. Hồ Chí Minh",
        "summary": "4 cơ sở, đang mở cơ sở thứ 5",
        "detail": "Phục vụ nhanh khu vực Quận 1, Quận 3, Quận 10, Phú Nhuận, Bình Thạnh, Quận 7 và TP. Thủ Đức.",
    },
    {
        "region": "Các tỉnh & Phan Thiết",
        "summary": "Cơ sở liên kết, định hướng mở rộng",
        "detail": "Đáp ứng cụm resort nghỉ dưỡng ven biển Phan Thiết – Mũi Né và mở rộng mạng lưới đối tác liên kết.",
    },
]

FAQS = [
    {
        "q": "Giá đã gồm VAT chưa?",
        "a": "Báo giá gửi doanh nghiệp luôn thể hiện rõ đơn giá chưa gồm VAT và mức thuế VAT theo quy định hiện hành. GOODLAUNDRY xuất đầy đủ hóa đơn GTGT (VAT) hợp lệ và bảng kê đối soát sản lượng theo từng kỳ thanh toán.",
    },
    {
        "q": "Có giặt thử trước khi ký hợp đồng không?",
        "a": "Có. Chúng tôi hỗ trợ khảo sát thực tế đồ vải và giặt thử miễn phí một mẻ mẫu (khăn, ga, khăn bàn hoặc đồng phục) để quý đơn vị trực tiếp đánh giá độ sạch, độ phẳng, mùi hương và quy cách đóng gói trước khi ký hợp đồng.",
    },
    {
        "q": "Hợp đồng tối thiểu bao lâu?",
        "a": "Thời hạn hợp đồng linh hoạt từ 3 tháng, 6 tháng đến 12 tháng (hoặc theo học kỳ đối với trường học). Hợp đồng khoán từ 6–12 tháng sẽ nhận mức chiết khấu ưu đãi từ 3% – 5% đến tối đa 7%.",
    },
    {
        "q": "Xử lý thế nào nếu đồ vải hư hỏng?",
        "a": "Hợp đồng quy định rõ điều khoản đền bù minh bạch dựa trên biên bản kiểm đếm 2 chiều và tuổi thọ khấu hao thực tế của đồ vải nếu phát sinh hư hỏng hoặc thất thoát do lỗi vận hành của xưởng (tỷ lệ thất thoát thực tế tại hệ thống luôn duy trì <0,1%).",
    },
    {
        "q": "Sản lượng tăng đột biến thì sao?",
        "a": "Với công suất 1.000 kg/ngày cùng mạng lưới 14 cơ sở hỗ trợ điều phối chéo, GOODLAUNDRY luôn dự phòng ca máy và xe vận chuyển để đáp ứng khi khách sạn, nhà hàng vào mùa cao điểm lễ Tết hoặc có sự kiện lớn.",
    },
]


def _load_submissions() -> dict[str, list[dict[str, Any]]]:
    if not SUBMISSIONS_FILE.exists():
        return {"quotes": [], "consultations": [], "contacts": []}
    with SUBMISSIONS_FILE.open("r", encoding="utf-8") as f:
        data = json.load(f)
    data.setdefault("quotes", [])
    data.setdefault("consultations", [])
    data.setdefault("contacts", [])
    return data


def _save_submissions(data: dict[str, list[dict[str, Any]]]) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with SUBMISSIONS_FILE.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


class QuoteIn(BaseModel):
    name: str
    company: str
    phone: str
    industry: str
    region: str
    estimated_volume: str
    note: str = ""


class ConsultationIn(BaseModel):
    name: str
    phone: str
    location: str
    model_type: str
    budget: str = ""
    note: str = ""


class ContactIn(BaseModel):
    name: str
    email: EmailStr
    phone: str = ""
    subject: str = ""
    message: str


def _post_summary(p: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": p["id"],
        "slug": p["slug"],
        "path": f"/blog/{p['slug']}",
        "title": p["title"],
        "date": p["date"],
        "excerpt": p["excerpt"],
        "image": p["image"],
        "categories": p.get("categories", []),
    }


@app.get("/api/site")
def get_site():
    return SITE_DATA


@app.get("/api/home")
def get_home():
    return {
        "site": SITE_DATA,
        "hero": {
            "title": "Giải pháp giặt ủi công nghiệp cho khách sạn, F&B, spa, y tế và tổ chức",
            "subtitle": "Chăm chút từng nếp vải. Nâng niu trải nghiệm khách hàng của bạn.",
            "trust_items": [
                "Giao nhận tận nơi",
                "Xuất hóa đơn VAT",
                "Đền bù rõ ràng",
                "Giặt thử miễn phí",
            ],
            "image": "/images/xuong-giatsaynhanh.jpg",
        },
        "stats": STATS,
        "solutions": [
            {"slug": s["slug"], "path": s["path"], "name": s["name"], "short_desc": s["short_desc"]}
            for s in SOLUTIONS
        ],
        "services": [
            {"slug": sv["slug"], "path": sv["path"], "name": sv["name"], "short_desc": sv["short_desc"]}
            for sv in SERVICES
        ],
        "why_choose_us": WHY_CHOOSE_US,
        "process": CLOSED_PROCESS,
        "factory": FACTORY_CAPABILITY,
        "partners": PARTNERS,
        "testimonials": TESTIMONIALS,
        "packages": {
            "items": VOLUME_PACKAGES,
            "discount_note": "Ưu đãi hợp đồng khoán: giảm 3% – 5% – tối đa 7%",
        },
        "network": NETWORK_REGIONS,
        "consulting_banner": {
            "title": "Muốn mở tiệm giặt hoặc giặt tự động?",
            "subtitle": "Tư vấn mô hình, máy móc, vận hành, định hướng nhượng quyền",
            "cta_label": "Tìm hiểu tư vấn",
            "cta_path": "/tu-van-mo-hinh-giat",
        },
        "faqs": FAQS,
    }


@app.get("/api/solutions")
def list_solutions():
    return SOLUTIONS


@app.get("/api/solutions/{slug}")
def get_solution(slug: str):
    for s in SOLUTIONS:
        if s["slug"] == slug:
            return {
                **s,
                "other_solutions": [
                    {"slug": o["slug"], "path": o["path"], "name": o["name"], "short_desc": o["short_desc"]}
                    for o in SOLUTIONS
                    if o["slug"] != slug
                ],
                "process": CLOSED_PROCESS,
            }
    raise HTTPException(status_code=404, detail="Không tìm thấy giải pháp ngành")


@app.get("/api/services")
def list_services():
    return SERVICES


@app.get("/api/services/{slug}")
def get_service(slug: str):
    for sv in SERVICES:
        if sv["slug"] == slug:
            return {
                **sv,
                "other_services": [
                    {"slug": o["slug"], "path": o["path"], "name": o["name"], "short_desc": o["short_desc"]}
                    for o in SERVICES
                    if o["slug"] != slug
                ],
                "factory": FACTORY_CAPABILITY,
            }
    raise HTTPException(status_code=404, detail="Không tìm thấy dịch vụ")


@app.get("/api/pricing")
def get_pricing():
    return {
        "packages": VOLUME_PACKAGES,
        "discount_note": "Ưu đãi hợp đồng khoán: giảm 3% – 5% – tối đa 7%",
        "reference_items": [
            {"category": "Đồ vải Khách sạn & Resort", "unit": "kg", "range": "12.000đ – 18.000đ/kg", "note": "Tùy sản lượng & tần suất giao nhận"},
            {"category": "Khăn Spa, Salon (xử lý tinh dầu)", "unit": "kg", "range": "15.000đ – 22.000đ/kg", "note": "Bao gồm chu trình nhũ hóa khử dầu"},
            {"category": "Khăn bàn, Napkin, Áo ghế F&B", "unit": "kg / cái", "range": "14.000đ – 20.000đ/kg", "note": "Bao gồm tẩy điểm thực phẩm & là lô"},
            {"category": "Đồ vải Y tế – Phòng khám", "unit": "kg", "range": "16.000đ – 24.000đ/kg", "note": "Phân luồng riêng & giặt khử khuẩn"},
            {"category": "Đồng phục & Đồ bảo hộ nhà máy", "unit": "kg / bộ", "range": "12.000đ – 20.000đ/kg", "note": "Phân loại đóng gói theo bộ phận"},
            {"category": "Giặt hấp / Giặt khô cao cấp", "unit": "cái / bộ", "range": "30.000đ – 85.000đ", "note": "Vest, áo dài, đầm, chăn lông vũ, rèm"},
        ],
        "faqs": FAQS,
    }


@app.get("/api/capability")
def get_capability():
    return {
        "stats": STATS,
        "factory": FACTORY_CAPABILITY,
        "process": CLOSED_PROCESS,
        "why_choose_us": WHY_CHOOSE_US,
        "network": NETWORK_REGIONS,
    }


@app.get("/api/customers")
def get_customers():
    return {
        "stats": STATS,
        "partners": PARTNERS,
        "testimonials": TESTIMONIALS,
        "solutions": [
            {"slug": s["slug"], "path": s["path"], "name": s["name"], "short_desc": s["short_desc"]}
            for s in SOLUTIONS
        ],
    }


@app.get("/api/about")
def get_about():
    return {
        "site": SITE_DATA,
        "stats": STATS,
        "network": NETWORK_REGIONS,
        "why_choose_us": WHY_CHOOSE_US,
        "factory": FACTORY_CAPABILITY,
    }


@app.get("/api/posts")
def list_posts(
    q: Optional[str] = Query(default=None),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=9, ge=1, le=50),
):
    filtered = POSTS
    if q:
        needle = q.strip().lower()
        filtered = [
            p for p in filtered if needle in p["title"].lower() or needle in p["excerpt"].lower()
        ]
    total = len(filtered)
    total_pages = max(1, (total + page_size - 1) // page_size)
    start = (page - 1) * page_size
    return {
        "items": [_post_summary(p) for p in filtered[start : start + page_size]],
        "total": total,
        "page": page,
        "total_pages": total_pages,
    }


@app.get("/api/posts/{slug}")
def get_post(slug: str):
    clean = slug.removesuffix(".html")
    for p in POSTS:
        if p["slug"] == clean:
            related = [_post_summary(o) for o in POSTS if o["id"] != p["id"]][:3]
            return {**p, "related": related}
    raise HTTPException(status_code=404, detail="Không tìm thấy bài viết")


@app.get("/api/routes")
def list_routes():
    return {
        "header": [
            "/",
            "/giai-phap",
            *[s["path"] for s in SOLUTIONS],
            "/dich-vu",
            *[sv["path"] for sv in SERVICES],
            "/bang-gia-hop-tac",
            "/nang-luc-quy-trinh",
            "/khach-hang",
            "/ve-chung-toi",
            "/nhan-bao-gia",
        ],
        "footer": [item["path"] for item in SITE_DATA["footer_links"]],
    }


@app.post("/api/quotes", status_code=201)
def create_quote(data: QuoteIn):
    store = _load_submissions()
    entry = {
        "id": len(store["quotes"]) + 1,
        "created_at": datetime.now().isoformat(timespec="seconds"),
        **data.model_dump(),
    }
    store["quotes"].append(entry)
    _save_submissions(store)
    return {
        "ok": True,
        "id": entry["id"],
        "message": "Đã ghi nhận yêu cầu báo giá & giặt thử! Bộ phận B2B GOODLAUNDRY sẽ liên hệ trong vòng 30 phút làm việc.",
    }


@app.post("/api/consultations", status_code=201)
def create_consultation(data: ConsultationIn):
    store = _load_submissions()
    entry = {
        "id": len(store["consultations"]) + 1,
        "created_at": datetime.now().isoformat(timespec="seconds"),
        **data.model_dump(),
    }
    store["consultations"].append(entry)
    _save_submissions(store)
    return {
        "ok": True,
        "id": entry["id"],
        "message": "Đăng ký tư vấn mô hình giặt thành công! Chuyên gia setup xưởng sẽ liên hệ trao đổi chi tiết cùng bạn.",
    }


@app.post("/api/contact", status_code=201)
def create_contact(data: ContactIn):
    store = _load_submissions()
    entry = {
        "id": len(store["contacts"]) + 1,
        "created_at": datetime.now().isoformat(timespec="seconds"),
        **data.model_dump(),
    }
    store["contacts"].append(entry)
    _save_submissions(store)
    return {
        "ok": True,
        "id": entry["id"],
        "message": "Cảm ơn bạn đã liên hệ GOODLAUNDRY! Chúng tôi sẽ phản hồi sớm nhất.",
    }
