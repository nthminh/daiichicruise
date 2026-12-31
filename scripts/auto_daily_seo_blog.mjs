/**
 * DAIICHI CRUISE & TRAVEL — LIVE TRENDING EVENTS & GLOBAL MEDIA SEO BLOG ENGINE
 * -----------------------------------------------------------------------------
 * Chức năng:
 * 1. Tự động săn tin tức & sự kiện du lịch đang HOT từ các báo/tạp chí uy tín quốc tế
 *    và trong nước (National Geographic, Lonely Planet, TripAdvisor, Sydney Morning Herald,
 *    Escape, VnExpress International, VnEconomy, Báo Quảng Ninh...) bằng nhiều ngôn ngữ.
 * 2. Lọc bỏ 100% tin tiêu cực; chỉ chọn lọc sự kiện, giải thưởng, xu hướng du lịch mới
 *    và tổng hợp thành cẩm nang mang lại lợi ích thực tế cao nhất cho người đọc.
 * 3. Sử dụng hình ảnh địa danh thật 100% (Ninh Bình, Vịnh Hạ Long, Vịnh Lan Hạ, Cát Bà).
 * 4. Tích hợp nút "❤️ Thích bài viết" (Like) cho người đọc trên cả trang HTML độc lập và Trang chủ.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const BLOG_DIR = path.join(ROOT, 'seo', 'blog');
const BLOG_IMG_DIR = path.join(ROOT, 'assets', 'blog');
const BLOG_JS_FILE = path.join(ROOT, 'shared', 'blog_posts.js');
const SITEMAP_FILE = path.join(ROOT, 'sitemap.xml');

if (!fs.existsSync(BLOG_DIR)) fs.mkdirSync(BLOG_DIR, { recursive: true });
if (!fs.existsSync(BLOG_IMG_DIR)) fs.mkdirSync(BLOG_IMG_DIR, { recursive: true });

// Bộ từ khóa chặn tin tiêu cực để đảm bảo 100% bài viết mang năng lượng tích cực & hữu ích cho du khách
const NEGATIVE_KEYWORDS = [
  'tử vong', 'nạn nhân', 'tai nạn', 'chìm', 'lật', 'cháy', 'khởi tố', 'bắt giữ', 'xử phạt',
  'buôn lậu', 'thi thể', 'mất tích', 'bão', 'lũ', 'sạt lở', 'ô nhiễm', 'chặt chém', 'lừa đảo',
  'accident', 'death', 'dead', 'victim', 'capsize', 'sink', 'sank', 'crash', 'arrest', 'crime',
  'typhoon', 'storm', 'drown', 'tragedy', 'lawsuit', 'scam', 'injured'
];

// Kho bài viết chuyên sâu tổng hợp từ các sự kiện & vinh danh thực tế trên báo chí quốc tế (National Geographic, TripAdvisor, Forbes, UNESCO...)
const TOPIC_BANK = [
  {
    slug: 'kinh-nghiem-du-thuyen-vinh-lan-ha-cat-ba-tu-a-z',
    region: 'Lan Ha',
    regionLabel: 'Vịnh Lan Hạ · Cát Bà',
    sourceBadge: 'Theo National Geographic & Cẩm Nang Thực Tế',
    image: 'assets/blog/vinh-lan-ha-cat-ba.jpg',
    initialLikes: 348,
    initialViews: 1920,
    title: {
      vi: 'National Geographic Vinh Danh Vịnh Lan Hạ Là "Xứ Sở Thần Tiên Nổi Trên Mặt Nước": Kinh Nghiệm Đi Tự Túc A–Z (2026)',
      en: 'National Geographic Hails Lan Ha Bay as a "Floating Wonderland": Complete 2026 Travel Guide',
      ja: 'National Geographic が「水上のワンダーランド」と絶賛した Lan Ha 湾＆Cat Ba 完全ガイド (2026)',
      ko: 'National Geographic 선정 "바다 위의 원더랜드" Lan Ha 만 & Cat Ba 완벽 여행 가이드 (2026)',
      zh: '《国家地理》盛赞的“水上仙境” Lan Ha 湾与 Cat Ba 岛：2026 实用自由行全攻略',
      fr: 'National Geographic salue la Baie de Lan Ha comme un « Pays des Merveilles Flottant » : Guide 2026'
    },
    excerpt: {
      vi: 'Tạp chí National Geographic và Sydney Morning Herald vừa gợi ý du khách quốc tế tìm đến Vịnh Lan Hạ & đảo Cát Bà nhờ vẻ đẹp nguyên sơ của 400 đảo đá vôi, 139 bãi cát trắng vắng người và làng chài nổi Cái Bèo 7.000 năm tuổi.',
      en: 'National Geographic and the Sydney Morning Herald spotlight Lan Ha Bay & Cat Ba Island for its 400 emerald karsts, 139 pristine white-sand beaches, and the 7,000-year-old Cai Beo floating village.',
      ja: 'National Geographic や海外メディアが注目する Lan Ha 湾。400の石灰岩島、139の白砂ビーチ、7,000年の歴史を持つ Cai Beo 水上村の魅力と実用アドバイス。',
      ko: 'National Geographic과 해외 유력 매체가 주목한 Lan Ha 만! 400여 개의 카르스트 섬과 139개 해변, 7,000년 역사의 Cai Beo 수상 마을 여행 팁을 정리했습니다.',
      zh: '《国家地理》与国际媒体力荐 Lan Ha 湾：400座翠绿岛屿、139处靜谧白沙滩与7000年历史的 Cai Beo 水上渔村实用出行指南。',
      fr: 'National Geographic met en lumière la baie de Lan Ha : 400 îlots karstiques, 139 plages sauvages et le village flottant millénaire de Cai Beo.'
    },
    keywords: ['National Geographic Vịnh Lan Hạ', 'kinh nghiệm đi vịnh Lan Hạ', 'du lịch Cát Bà 2026', 'Làng chài Cái Bèo', 'Hang Sáng Tối', 'Daiichi Luxury Cruise'],
    readingTime: '6 phút đọc',
    sections: [
      {
        h2: '1. Vì sao báo chí quốc tế khuyên du khách chọn Vịnh Lan Hạ & đảo Cát Bà?',
        p: 'Trong bài viết chuyên sâu "How to explore the floating wonderland of Lan Ha Bay", tạp chí National Geographic cùng tờ Sydney Morning Herald (Úc) nhận định Vịnh Lan Hạ sở hữu địa chất núi đá vôi kỳ vĩ tương đồng với Vịnh Hạ Long nhưng giữ được sự tĩnh lặng hiếm có. Với hơn 400 hòn đảo phủ cây xanh rợp bóng và 139 bãi tắm cát trắng tự nhiên nằm ẩn mình giữa các eo núi, du khách có thể chèo thuyền kayak và bơi lội giữa làn nước xanh ngọc bích mà không gặp cảnh quá tải tàu thuyền.'
      },
      {
        h2: '2. Mẹo chọn khung giờ vàng tham quan Làng chài Cái Bèo & Hang Sáng Tối',
        p: 'Để có trải nghiệm thực tế đáng giá nhất cho chuyến đi: Hãy xuất phát qua Làng chài cổ Cái Bèo vào khoảng 08:30 – 10:00 sáng hoặc 12:15 trưa khi nắng chiếu xiên xuống hơn 300 hộ gia đình nuôi cá lồng trên mặt vịnh. Khi đến khu vực Hang Sáng Tối (ranh giới tự nhiên giữa Vịnh Lan Hạ và Vịnh Hạ Long), bạn nên tự tay chèo kayak xuyên qua vòm hang đá dài 100m để tiến vào thung lũng nước phẳng lặng như gương bên trong.'
      },
      {
        h2: '3. So sánh chi phí thực tế: Đi tour trong ngày hay ngủ đêm trên du thuyền 5★?',
        p: '• Nếu bạn ở khách sạn tại trung tâm Cát Bà hoặc đi về trong ngày từ Hà Nội: Tour du thuyền ngày 5★ (như Daiichi VIP 4) có mức giá rất hợp lý chỉ từ 650.000đ – 850.000đ/khách (đã bao gồm bữa trưa hải sản, kayak, xe đạp làng Việt Hải và vé vịnh).\n• Nếu bạn muốn nghỉ dưỡng trọn vẹn: Hải trình ngủ đêm 2N1Đ trên du thuyền 5★ Daiichi Luxury Cruise (phòng Suite có ban công riêng, bể sục Jacuzzi 4 mùa và Cầu Kính Skywalk) mang lại trải nghiệm ngắm hoàng hôn và câu mực đêm giữa vịnh tĩnh lặng.'
      },
      {
        h2: '4. Hướng dẫn di chuyển tiết kiệm thời gian nhất từ Hà Nội',
        p: 'Thay vì phải tự bắt nhiều chặng xe và xếp hàng mua vé phà, du khách đi tự túc nên đặt vé liên tuyến Xe Limousine / Xe Bus cao tốc 5B kết hợp Tàu cao tốc riêng của Daiichi Travel (khởi hành từ 24 Hàng Bè – Phố Cổ Hà Nội). Tổng thời gian di chuyển từ Hà Nội đến thẳng trung tâm Cát Bà và bến du thuyền chỉ mất đúng 3 giờ đồng hồ.'
      }
    ],
    faqs: [
      {
        q: 'Đi Vịnh Lan Hạ tháng mấy nước trong và thời tiết đẹp nhất?',
        a: 'Từ tháng 4 đến tháng 10 là mùa nắng đẹp, nước biển trong xanh rất hợp bơi lội, chèo kayak và SUP. Từ tháng 10 đến tháng 3 năm sau thời tiết mát dịu (18–25°C), ít mưa, cực kỳ lý tưởng để nghỉ dưỡng ngủ đêm trên du thuyền 5 sao và đạp xe tại Làng cổ Việt Hải.'
      },
      {
        q: 'Người lớn tuổi và trẻ nhỏ đi Vịnh Lan Hạ có bị say sóng không?',
        a: 'Vịnh Lan Hạ được bao bọc bởi hơn 400 đảo đá vôi nên mặt nước êm như mặt hồ quanh năm, hầu như không có sóng lớn, rất an toàn và êm ái cho cả người cao tuổi lẫn trẻ nhỏ.'
      }
    ]
  },
  {
    slug: 'so-sanh-vinh-ha-long-va-vinh-lan-ha-nen-di-dau',
    region: 'Ha Long',
    regionLabel: 'Vịnh Hạ Long · Vịnh Lan Hạ',
    sourceBadge: 'Tin Mới Di Sản Liên Vùng UNESCO',
    image: 'assets/blog/vinh-ha-long-real.jpg',
    initialLikes: 295,
    initialViews: 1640,
    title: {
      vi: 'Mở Rộng Kết Nối Di Sản Vịnh Hạ Long – Vịnh Lan Hạ – Cát Bà: Du Khách Được Lợi Gì & Nên Chọn Tuyến Nào?',
      en: 'UNESCO Heritage Connection Between Ha Long Bay & Lan Ha Bay: Practical Guide for Travelers',
      ja: '世界遺産 Ha Long 湾と Lan Ha 湾の広域連携：旅行者にとってのメリットと最適ルートの選び方',
      ko: '유네스코 세계유산 Ha Long 만 – Lan Ha 만 광역 연결: 여행자에게 좋은 점과 코스 선택법',
      zh: '世界遗产 Ha Long 湾与 Lan Ha 湾跨区域联动：游客有哪些实际便利与航线选择建议？',
      fr: 'Connexion du Patrimoine UNESCO Baie de Ha Long – Baie de Lan Ha : Quels avantages pour les voyageurs ?'
    },
    excerpt: {
      vi: 'Việc Quảng Ninh và Hải Phòng đẩy mạnh kết nối không gian Di sản Thiên nhiên Thế giới liên tỉnh Vịnh Hạ Long – Quần đảo Cát Bà giúp du khách dễ dàng kết hợp tham quan cả hai kỳ quan trong cùng một chuyến đi.',
      en: 'New inter-provincial heritage connectivity between Quang Ninh and Hai Phong makes it easier than ever to experience both Ha Long Bay and Lan Ha Bay – Cat Ba in a single trip.',
      ja: 'Ha Long 湾と Cat Ba 諸島（Lan Ha 湾）のシームレスな連携により、1回の旅行で両方の絶景を巡ることが可能になりました。',
      ko: 'Ha Long 만과 Cat Ba 군도(Lan Ha 만)의 유산 구역 연결로 한 번의 여행에서 두 바다의 매력을 모두 즐길 수 있게 되었습니다.',
      zh: '随着广宁与海防加速推进 Ha Long 湾—Cat Ba 群岛跨省世界自然遗产互通，游客可在一次行程中轻松畅游两大海湾。',
      fr: 'La liaison renforcée entre la baie de Ha Long et l\'archipel de Cat Ba (baie de Lan Ha) permet de découvrir les deux merveilles en un seul voyage.'
    },
    keywords: ['kết nối vịnh Hạ Long vịnh Lan Hạ', 'so sánh vịnh Hạ Long và vịnh Lan Hạ', 'di sản thế giới UNESCO', 'Tuần Châu đi Cát Bà', 'du thuyền 5 sao'],
    readingTime: '5 phút đọc',
    sections: [
      {
        h2: '1. Tin vui cho du khách: Kết nối liền mạch không gian di sản Quảng Ninh – Hải Phòng',
        p: 'Sau khi UNESCO công nhận quần thể Vịnh Hạ Long – Quần đảo Cát Bà là Di sản Thiên nhiên Thế giới liên tỉnh, các tuyến giao thông thủy và bộ kết nối giữa Hạ Long (Tuần Châu / Bãi Cháy) và Cát Bà – Vịnh Lan Hạ đã được mở rộng tối đa. Du khách hiện nay không còn phải đắn đo "chọn 1 bỏ 1" mà có thể trải nghiệm trọn vẹn cả hai vịnh chỉ trong 2 đến 3 ngày.'
      },
      {
        h2: '2. Bảng so sánh thực tế giúp bạn chọn đúng điểm đến theo sở thích',
        p: '• Chọn Vịnh Hạ Long nếu: Bạn đi lần đầu và muốn chụp ảnh cùng Hòn Trống Mái, leo lên đỉnh đảo Ti Tốp ngắm toàn cảnh hoặc đi bộ khám phá các hang động thạch nhũ khô khổng lồ như Hang Sửng Sốt, Động Thiên Cung.\n• Chọn Vịnh Lan Hạ – Cát Bà nếu: Bạn thích không gian yên tĩnh, muốn tự chèo kayak xuyên qua hang nước ngầm (Hang Sáng Tối), nhảy xuống tắm biển trực tiếp tại các bãi cát hoang sơ giữa vịnh (Ba Trái Đào, Vạn Bội) và đạp xe xuyên rừng nguyên sinh vào Làng cổ Việt Hải.'
      },
      {
        h2: '3. Mẹo nối tuyến Hạ Long ⇄ Cát Bà chỉ trong 1 giờ 30 phút',
        p: 'Nếu bạn đang ở Bãi Cháy hoặc Tuần Châu (Hạ Long), bạn có thể sử dụng tuyến xe kết nối thẳng sang đảo Cát Bà của Daiichi Travel (chỉ mất khoảng 1h30) để tiếp tục lên du thuyền khám phá Vịnh Lan Hạ mà không phải vòng ngược về đất liền.'
      }
    ],
    faqs: [
      {
        q: 'Đi du thuyền Vịnh Lan Hạ có ngắm được các đảo đá của Vịnh Hạ Long không?',
        a: 'Có! Hải trình du thuyền ngủ đêm và tour 1 ngày trên Vịnh Lan Hạ di chuyển tới khu vực Hang Sáng Tối và Ba Trái Đào — đây chính là đường ranh giới tự nhiên giáp ranh trực tiếp với phía Nam Vịnh Hạ Long.'
      }
    ]
  },
  {
    slug: 'kham-pha-ninh-binh-trang-an-tam-coc-hang-mua-1-ngay',
    region: 'Ninh Binh',
    regionLabel: 'Ninh Bình · Tràng An · Tam Cốc',
    sourceBadge: 'Điểm Đến Hot Nhất Châu Á (Forbes & Escape)',
    image: 'assets/blog/ninh-binh-tam-coc-hang-mua.jpg',
    initialLikes: 276,
    initialViews: 1480,
    title: {
      vi: 'Báo Quốc Tế Gọi Tên Ninh Bình Là "Điểm Đến Hot Nhất Việt Nam": Kinh Nghiệm Đi Tràng An, Tam Cốc & Hang Múa Không Đông Đúc',
      en: 'International Media Names Ninh Binh Vietnam’s Hottest Destination: Insider Guide to Trang An, Tam Coc & Hang Mua',
      ja: '海外メディアが「ベトナム最注目の旅行先」に選出！Ninh Binh（Trang An・Tam Coc・Hang Mua）混雑回避ガイド',
      ko: '해외 언론 선정 "베트남 최고 인기 여행지" Ninh Binh: Trang An, Tam Coc, Hang Mua 알짜배기 공략법',
      zh: '国际媒体评选 Ninh Binh 为“越南最热门目的地”：Trang An、Tam Coc 与 Hang Mua 错峰游览实用指南',
      fr: 'La presse internationale sacre Ninh Binh « Destination la plus prisée du Vietnam » : Guide pratique Trang An, Tam Coc & Hang Mua'
    },
    excerpt: {
      vi: 'Tạp chí Escape (Úc), Forbes và TripAdvisor liên tục xếp Ninh Bình vào nhóm điểm đến hấp dẫn nhất thế giới. Bỏ túi ngay khung giờ vàng đi thuyền Tràng An không phải xếp hàng và mẹo leo đỉnh Hang Múa săn ảnh đẹp.',
      en: 'Featured in Escape Australia, Forbes, and TripAdvisor Travelers’ Choice, Ninh Binh captivates visitors with karst rivers and ancient temples. Learn the best hours to beat the crowds.',
      ja: 'Forbes や TripAdvisor で世界トップクラスの評価を受ける Ninh Binh。待ち時間なしで舟に乗る時間帯や Hang Mua 絶景撮影のコツを解説。',
      ko: 'Forbes와 TripAdvisor가 극찬한 Ninh Binh! 대기 없이 보트를 타는 황금 시간대와 Hang Mua 인생샷 촬영 팁을 확인하세요.',
      zh: '荣登《福布斯》与 TripAdvisor 榜单的 Ninh Binh，如何避开人潮乘船游览 Trang An 并登顶 Hang Mua 拍出大片？一文看懂。',
      fr: 'Classée parmi les meilleures destinations mondiales par Forbes et TripAdvisor, Ninh Binh dévoile ses secrets : horaires idéaux et conseils photo.'
    },
    keywords: ['du lịch Ninh Bình 2026', 'kinh nghiệm đi Tràng An', 'Tam Cốc Hang Múa', 'xe Ninh Bình đi Cát Bà', 'Di sản thế giới Tràng An'],
    readingTime: '6 phút đọc',
    sections: [
      {
        h2: '1. Vì sao Ninh Bình liên tục lọt Top điểm đến được yêu thích nhất thế giới?',
        p: 'Theo tờ Escape (Úc) và bảng xếp hạng TripAdvisor Travelers’ Choice, Ninh Bình thu hút du khách toàn cầu nhờ sự kết hợp hiếm có giữa Di sản Văn hóa và Thiên nhiên Thế giới (Quần thể danh thắng Tràng An). Không chỉ có những dãy núi đá vôi sừng sững soi bóng xuống dòng sông Ngô Đồng, nơi đây còn mang vẻ đẹp thanh bình của làng quê Bắc Bộ với cánh đồng lúa chín, đầm sen dưới chân núi và cố đô Hoa Lư ngàn năm lịch sử.'
      },
      {
        h2: '2. Kinh nghiệm thực tế: Chọn tuyến thuyền nào ở Tràng An & đi giờ nào vắng khách?',
        p: 'Tại bến thuyền Tràng An có 3 tuyến đò chèo tay (mỗi chuyến kéo dài 2,5 – 3 tiếng, giá vé niêm yết 250.000đ/người lớn):\n• Tuyến 1 (9 hang động + 3 điểm tâm linh): Dành cho người thích khám phá hệ thống hang nước dài và cổ kính.\n• Tuyến 2 (4 hang động + Hành cung Vũ Lâm + Phim trường Kong): Tuyến cân bằng, cảnh sắc núi non mở rộng, rất hợp chụp ảnh.\n• Tuyến 3 (Hang Đột – hang nước dài nhất 1km + Đền Suối Tiên): Ít phải chờ đò nhất vào dịp cuối tuần.\n💡 Mẹo nhỏ: Hãy đến bến thuyền trước 08:00 sáng hoặc sau 14:30 chiều để không phải xếp hàng và có ánh nắng dịu đẹp nhất.'
      },
      {
        h2: '3. Bí quyết leo 486 bậc đá Hang Múa & Mẹo nối chuyến đi thẳng Cát Bà – Vịnh Lan Hạ',
        p: 'Khi chinh phục đỉnh Ngọa Long tại Hang Múa, bạn nên mang giày thể thao bám tốt và đi vào khoảng 16:00 – 17:30 để vừa mát mẻ vừa đón được hoàng hôn buông xuống cánh đồng Tam Cốc. Đặc biệt, sau khi tham quan Ninh Bình, bạn không cần quay ngược về Hà Nội mà có thể đặt xe Limousine Daiichi đón tận khách sạn ở Tam Cốc / Tràng An đi thẳng ra đảo Cát Bà – Vịnh Lan Hạ chỉ mất 3 giờ 30 phút.'
      }
    ],
    faqs: [
      {
        q: 'Nên đi Ninh Bình vào mùa nào đẹp nhất trong năm?',
        a: 'Tháng 1–3 âm lịch là mùa lễ hội xuân Chùa Bái Đính – Tràng An; cuối tháng 5 đến đầu tháng 6 là mùa lúa chín vàng rực tại Tam Cốc; tháng 6–7 là mùa sen nở hồng rực dưới chân Hang Múa; và tháng 9–11 là mùa thu nắng vàng dịu mát.'
      },
      {
        q: 'Từ Ninh Bình đi thẳng ra Vịnh Lan Hạ – Cát Bà bằng cách nào?',
        a: 'Daiichi Travel có tuyến xe Limousine & Bus đón trực tiếp tại khu vực Tam Cốc / Tràng An (Ninh Bình) đi thẳng ra bến tàu Cát Bà hàng ngày với giá chỉ từ 250.000đ/khách.'
      }
    ]
  },
  {
    slug: 'lang-co-viet-hai-vien-ngoc-xanh-giua-vuon-quoc-gia-cat-ba',
    region: 'Lan Ha',
    regionLabel: 'Làng Cổ Việt Hải · Vịnh Lan Hạ',
    sourceBadge: 'Xu Hướng Du Lịch Xanh & Bền Vững',
    image: 'assets/blog/vuon-quoc-gia-cat-ba-viet-hai.jpg',
    initialLikes: 198,
    initialViews: 1090,
    title: {
      vi: 'Xu Hướng Du Lịch Chữa Lành Tại Làng Cổ Việt Hải: Đạp Xe Xuyên Rừng Nguyên Sinh Giữa Lòng Vịnh Lan Hạ',
      en: 'Slow Travel in Ancient Viet Hai Village: Cycling Through Cat Ba Biosphere Reserve',
      ja: '世界生物圏保存地域 Cat Ba 島の秘境「Viet Hai 古村」：原生林サイクリングと癒やしの旅',
      ko: '유네스코 생물권보전지역 Cat Ba 섬의 숨은 보석 "Viet Hai 고대 마을" 힐링 자전거 여행',
      zh: '世界生物圈保护区 Cat Ba 岛秘境“Viet Hai 古村”：穿越原始森林的治愈系骑行指南',
      fr: 'Tourisme Durable au Village Ancien de Viet Hai : Vélo au Cœur de la Réserve de Biosphère de Cat Ba'
    },
    excerpt: {
      vi: 'Nằm tách biệt hoàn toàn giữa vùng lõi Khu dự trữ sinh quyển thế giới Cát Bà và bốn bề là núi đá vôi Vịnh Lan Hạ, Làng cổ Việt Hải đang trở thành điểm đến "chữa lành" được du khách Âu – Á yêu thích nhất.',
      en: 'Tucked deep inside the core zone of the Cat Ba World Biosphere Reserve and surrounded by Lan Ha Bay karsts, Viet Hai Village is Northern Vietnam’s ultimate eco-healing escape.',
      ja: 'Cat Ba 生物圏保存地域の中心に位置する Viet Hai 古村。緑豊かな渓谷でのサイクリングと天然ドクターフィッシュ足湯が人気を集めています。',
      ko: 'Cat Ba 생물권보전지역 중심부에 자리한 Viet Hai 고대 마을. 원시림 터널 자전거 라이딩과 천연 닥터피쉬 족욕 체험 가이드를 확인하세요.',
      zh: '坐落于 Cat Ba 世界生物圈保护区核心地带的 Viet Hai 古村，凭穿山骑行道与天然森林溪流鱼疗成为热门生态旅游地。',
      fr: 'Niché au cœur de la réserve de biosphère de Cat Ba, le village de Viet Hai séduit les voyageurs en quête de nature authentique.'
    },
    keywords: ['Làng cổ Việt Hải', 'Vườn quốc gia Cát Bà', 'đạp xe Việt Hải', 'du lịch sinh thái Cát Bà', 'tour vịnh Lan Hạ 1 ngày'],
    readingTime: '5 phút đọc',
    sections: [
      {
        h2: '1. Trải nghiệm cung đường đạp xe 5km đẹp nhất đảo Cát Bà',
        p: 'Ngay khi du thuyền cập bến Việt Hải trên Vịnh Lan Hạ, du khách sẽ được nhận xe đạp thể thao (hoặc ngồi xe điện thoáng mát) để lướt dọc con đường uốn lượn một bên là vách núi đá vôi, một bên là mặt vịnh xanh thẫm. Điểm thú vị nhất là khoảnh khắc đạp xe xuyên qua đường hầm núi đá mát lạnh để bước vào thung lũng bình yên của ngôi làng hơn 100 năm tuổi.'
      },
      {
        h2: '2. Ngâm chân suối cá tự nhiên & Thưởng thức ẩm thực bản địa',
        p: 'Dừng chân bên dòng suối nhỏ chảy từ rừng nguyên sinh Vườn Quốc gia Cát Bà, bạn có thể thả chân xuống làn nước mát lạnh để hàng trăm chú cá nhỏ massage tự nhiên, xóa tan mọi mệt mỏi. Người dân làng Việt Hải vô cùng hiếu khách và giữ gìn lối sống xanh không khói bụi.'
      }
    ],
    faqs: [
      {
        q: 'Làm sao để vào tham quan Làng cổ Việt Hải?',
        a: 'Đường vào Làng cổ Việt Hải đẹp và thuận tiện nhất là đi bằng đường thủy qua Vịnh Lan Hạ (đã nằm sẵn trong lịch trình Du thuyền ngủ đêm 2N1Đ và Tour 1 ngày VIP 1 / VIP 4 của Daiichi Cruise).'
      }
    ]
  },
  {
    slug: 'cau-kinh-skywalk-va-be-suc-jacuzzi-tren-du-thuyen-5-sao-lan-ha',
    region: 'Lan Ha',
    regionLabel: 'Du Thuyền 5★ · Vịnh Lan Hạ',
    sourceBadge: 'Cẩm Nang Nghỉ Dưỡng 5 Sao',
    image: 'assets/photos/luxury-jacuzzi.jpg',
    initialLikes: 242,
    initialViews: 1310,
    title: {
      vi: 'Kinh Nghiệm Chọn Phòng Du Thuyền 5 Sao Vịnh Lan Hạ: Mẹo Chọn Tầng Phòng, Săn Hoàng Hôn Cầu Kính Skywalk & Jacuzzi',
      en: 'How to Choose the Best 5-Star Cruise Suite on Lan Ha Bay: Deck Selection, Glass Skywalk & Jacuzzi Tips',
      ja: 'Lan Ha 湾 5つ星クルーズ客室選びのコツ：階層別の特徴とガラス Skywalk・温水 Jacuzzi 活用術',
      ko: 'Lan Ha 만 5성급 크루즈 객실 선택 꿀팁: 층별 장단점과 오션 Skywalk & 온수 Jacuzzi 즐기기',
      zh: 'Lan Ha 湾五星级游轮选房实用指南：楼层对比、海上玻璃栈道 Skywalk 与恒温 Jacuzzi 最佳拍照时间',
      fr: 'Comment Choisir sa Suite sur une Croisière 5★ en Baie de Lan Ha : Conseils Ponts, Skywalk & Jacuzzi'
    },
    excerpt: {
      vi: 'Nên chọn phòng Suite ở tầng 1, tầng 2 hay tầng 4 trên du thuyền ngủ đêm? Khung giờ nào chụp ảnh trên Cầu Kính Skywalk và ngâm bể sục Jacuzzi bốn mùa đẹp nhất? Xem ngay kinh nghiệm thực tế.',
      en: 'Should you book a Suite on Deck 1, Deck 2, or Deck 4? What is the golden hour for photos on the over-the-sea Glass Skywalk and heated Jacuzzi? Read our insider tips.',
      ja: '1階・2階・4階のどの Suite を選ぶべき？海上ガラス Skywalk や温水 Jacuzzi で最高の写真を撮るための実用ガイド。',
      ko: '1층, 2층, 4층 중 어떤 Suite 객실이 나에게 맞을까? 해상 유리 전망대 Skywalk와 온수 Jacuzzi 골든타임 팁을 공개합니다.',
      zh: '过夜游轮该选一楼、二楼还是四楼套房？哪个时间段在 Skywalk 玻璃栈道和恒温 Jacuzzi 拍照最出片？实用干货汇总。',
      fr: 'Faut-il privilégier le pont 1, 2 ou 4 ? Quels sont les meilleurs créneaux pour profiter du Skywalk en verre et du Jacuzzi chauffé ?'
    },
    keywords: ['kinh nghiệm chọn phòng du thuyền', 'Cầu kính Skywalk du thuyền', 'bể sục Jacuzzi vịnh Lan Hạ', 'Daiichi Luxury Cruise 5 sao'],
    readingTime: '5 phút đọc',
    sections: [
      {
        h2: '1. Bí quyết chọn tầng phòng Suite phù hợp với từng thành viên gia đình',
        p: '• Tầng 1 (Junior / Triple Suite – 28m²): Gần mặt nước nhất, độ ổn định cao nhất, cực kỳ phù hợp cho gia đình có người lớn tuổi hoặc người nhạy cảm với sóng biển.\n• Tầng 2 (Senior Balcony & Family Suite – 28m² đến 42m²): Tầm nhìn cao thoáng đãng, có ban công riêng rộng rãi để ngồi uống trà sáng ngắm đảo đá vôi.\n• Tầng 4 (Royal Suite VIP – 52m²): Hạng phòng tổng thống cao nhất với tầm nhìn Panorama toàn cảnh, bồn tắm hướng biển và không gian riêng tư tuyệt đối.'
      },
      {
        h2: '2. Khung giờ vàng chụp ảnh Cầu Kính Skywalk & Ngâm bể sục Jacuzzi bốn mùa',
        p: 'Trên du thuyền Daiichi Luxury Cruise 5★, thời điểm mặt trời bắt đầu hạ xuống sau các đỉnh núi đá vôi (từ 17:15 đến 18:15) là lúc bầu trời chuyển sắc cam tím rực rỡ nhất. Bạn có thể vừa ngâm mình trong làn nước ấm áp của bể sục Jacuzzi bốn mùa tại mũi tàu, vừa bước ra Cầu Kính Skywalk trong suốt vươn ra mặt biển để lưu lại những bức ảnh kỷ niệm đắt giá.'
      }
    ],
    faqs: [
      {
        q: 'Tất cả các hạng phòng trên Daiichi Luxury Cruise có ban công riêng không?',
        a: '100% cả 30 phòng Suite trên du thuyền Daiichi Luxury Cruise 5★ đều sở hữu cửa kính tràn viền và ban công riêng nhìn thẳng ra Vịnh Lan Hạ.'
      }
    ]
  },
  {
    slug: 'lich-trinh-3-ngay-2-dem-ha-noi-ninh-binh-ha-long-lan-ha',
    region: 'Ha Long',
    regionLabel: 'Liên Tuyến · Ninh Bình · Hạ Long · Lan Hạ',
    sourceBadge: 'Lịch Trình Tối Ưu Cho Gia Đình & Khách Quốc Tế',
    image: 'assets/blog/ninh-binh-trang-an.jpg',
    initialLikes: 215,
    initialViews: 1180,
    title: {
      vi: 'Lịch Trình 3 Ngày 2 Đêm Kết Hợp Ninh Bình – Vịnh Hạ Long – Vịnh Lan Hạ Không Cần Quay Lại Hà Nội',
      en: 'Seamless 3D2N Itinerary: Combining Ninh Binh, Ha Long Bay & Lan Ha Bay Without Backtracking to Hanoi',
      ja: 'ハノイに戻らず効率よく巡る！Ninh Binh – Ha Long 湾 – Lan Ha 湾 2泊3日黄金ルート',
      ko: '하노이로 되돌아갈 필요 없는 Ninh Binh – Ha Long 만 – Lan Ha 만 2박 3일 직통 황금 코스',
      zh: '无需折返河内！Ninh Binh – Ha Long 湾 – Lan Ha 湾 3天2晚无缝串联实用行程单',
      fr: 'Itinéraire Optimisé 3J2N : Combiner Ninh Binh, Ha Long & Lan Ha sans Repasser par Hanoï'
    },
    excerpt: {
      vi: 'Nhiều du khách mất oan 4–5 tiếng vì đi Ninh Bình xong lại quay ngược về Hà Nội rồi mới đi Hạ Long / Cát Bà. Xem ngay cung đường nối tuyến trực tiếp tiết kiệm cả thời gian lẫn chi phí.',
      en: 'Don’t waste 5 hours backtracking to Hanoi! Discover how to connect directly from Ninh Binh (Trang An / Tam Coc) to Cat Ba Island and Lan Ha – Ha Long Bay in just 3.5 hours.',
      ja: 'Ninh Binh 観光後にハノイへ引き返すのは時間の無駄！直통 Limousine を使って3時間半で Cat Ba・Lan Ha 湾へ移動する賢いモデルコース。',
      ko: 'Ninh Binh 여행 후 하노이로 돌아가면 5시간이 낭비됩니다! 직통 Limousine으로 3시간 30분 만에 Cat Ba와 Lan Ha 만으로 이동하는 스마트 일정을 소개합니다.',
      zh: '游览完 Ninh Binh 不必再绕回河内！乘直达 Limousine 仅需 3.5 小时即可直抵 Cat Ba 岛与 Lan Ha 湾登船，省时又省心。',
      fr: 'Ne perdez plus 5 heures à retourner à Hanoï ! Reliez directement Ninh Binh à l\'île de Cat Ba et la baie de Lan Ha en 3h30.'
    },
    keywords: ['lịch trình Ninh Bình Hạ Long Lan Hạ', 'xe Ninh Bình đi Cát Bà', 'tour miền Bắc 3 ngày 2 đêm', 'Daiichi Travel'],
    readingTime: '6 phút đọc',
    sections: [
      {
        h2: 'Ngày 1: Hà Nội – Ninh Bình (Tràng An / Tam Cốc – Hang Múa)',
        p: '07:30 khởi hành từ Hà Nội đi Ninh Bình (chỉ 1h30 qua cao tốc). Buổi sáng ngồi thuyền nan khám phá hệ thống hang động xuyên thủy tại Tràng An hoặc Tam Cốc. Buổi trưa thưởng thức đặc sản dê núi cơm cháy Ninh Bình. Chiều 15:30 chinh phục đỉnh Hang Múa ngắm toàn cảnh dòng Ngô Đồng và nghỉ đêm tại homestay/resort giữa thung lũng đá vôi.'
      },
      {
        h2: 'Ngày 2: Xe Limousine Ninh Bình đi thẳng Cát Bà – Du thuyền ngủ đêm 5★ Vịnh Lan Hạ & Vịnh Hạ Long',
        p: '07:30 sáng xe Limousine Daiichi đón bạn ngay tại khách sạn khu vực Tam Cốc / Tràng An đi thẳng ra cảng tàu Cát Bà (không cần vòng về Hà Nội). 12:00 làm thủ tục lên du thuyền 5★ Daiichi Luxury Cruise, thưởng thức bữa trưa hải sản khi tàu lướt qua Làng chài Cái Bèo tiến về vùng giáp ranh Vịnh Hạ Long. Chiều chèo kayak Hang Sáng Tối, tắm biển Ba Trái Đào, ngắm hoàng hôn trên Cầu Kính Skywalk và dự tiệc tối Fine Dining.'
      },
      {
        h2: 'Ngày 3: Đạp xe Làng cổ Việt Hải – Cao tốc 5B về thẳng Hà Nội / Sân bay Nội Bài',
        p: '06:30 tập Taichi đón bình minh trên boong thượng. 07:30 đạp xe xuyên rừng nguyên sinh khám phá Làng cổ Việt Hải. 09:30 thưởng thức bữa Brunch tự chọn trước khi tàu cập bến lúc 11:00. Xe Limousine đưa bạn qua cầu vượt biển Tân Vũ và cao tốc 5B về tới Phố Cổ Hà Nội chỉ lúc 14:30 chiều.'
      }
    ],
    faqs: [
      {
        q: 'Đặt combo trọn gói cả xe Limousine và du thuyền có rẻ hơn đặt lẻ từng chặng không?',
        a: 'Đặt trọn gói Combo (Xe + Du thuyền) trực tiếp tại Daiichi Cruise & Daiichi Travel luôn tiết kiệm hơn từ 100.000đ – 250.000đ/khách so với mua lẻ từng dịch vụ và được đảm bảo giờ giấc nối chuyến 100%.'
      }
    ]
  }
];

// Bộ 12 phong cách biên tập đa dạng kèm icon sinh động để các bài viết cạnh nhau luôn mới mẻ, cuốn hút và tự nhiên
const EDITORIAL_STYLES = [
  {
    badgeIcon: '🌅',
    badgePrefix: 'Góc Nhìn Quốc Tế',
    likesBase: 342,
    viewsBase: 1890,
    readTime: '4 phút đọc',
    buildTitle: (place) => ({
      vi: `🌅 Vì Sao Du Khách Quốc Tế Mê Mẩn ${place}? Bí Quyết Săn Khoảnh Khắc Đẹp Nhất Từ Người Bản Địa`,
      en: `🌅 Why Global Travelers Are Falling in Love with ${place}: Local Secrets & Best Golden Hours`,
      ja: `🌅 海外旅行者が魅了される「${place}」：地元ならではの絶景時間帯＆旅のコツ`,
      ko: `🌅 전 세계 여행자들이 반한 '${place}': 현지인이 알려주는 골든아워 & 꿀팁`,
      zh: `🌅 为什么全球游客都爱上${place}？当地人私藏的黄金时刻与出游秘诀`,
      fr: `🌅 Pourquoi les voyageurs du monde entier adorent ${place} : Secrets locaux & heures dorées`
    }),
    buildExcerpt: (place, focusVi, focusEn, source, headline) => ({
      vi: `✨ Tờ ${source} vừa dành lời khen ngợi đặc biệt: "${headline}". Không cần đi theo đám đông ồn ào — đây là lộ trình "đi sớm đón nắng, chiều ngắm hoàng hôn" giúp bạn thưởng thức trọn vẹn vẻ đẹp nguyên sơ tại ${place}.`,
      en: `✨ Spotlighted by ${source} ("${headline}"): Skip the tourist crowds with our local golden-hour route across ${place}.`,
      ja: `✨ ${source} で紹介された注目スポット。混雑を避けて絶景を満喫する実用ルート。`,
      ko: `✨ ${source} 추천 명소! 인파를 피해 여유롭게 즐기는 실전 여행 코스를 소개합니다.`,
      zh: `✨ 获 ${source} 专题推荐！避开人潮、独享静谧山水与海湾美景的实用路线。`,
      fr: `✨ Mis à l'honneur par ${source} : l'itinéraire idéal pour éviter la foule et vivre une expérience authentique.`
    })
  },
  {
    badgeIcon: '🛶',
    badgePrefix: 'Bí Kíp Xê Dịch',
    likesBase: 298,
    viewsBase: 1645,
    readTime: '5 phút đọc',
    buildTitle: (place) => ({
      vi: `🛶 Lịch Trình "Đi Trốn" Cuối Tuần Tại ${place}: Chọn Giờ Nào Vắng Khách, Ăn Gì Ngon & Chi Phí Bao Nhiêu?`,
      en: `🛶 The Ultimate Weekend Escape to ${place}: Quiet Hours, Must-Try Food & Real Budget Breakdown`,
      ja: `🛶 週末に行く「${place}」癒やし旅：空いている時間帯・グルメ・予算まとめ`,
      ko: `🛶 주말 힐링 여행 '${place}' 완벽 코스: 한적한 시간대, 맛집 & 실제 경비 총정리`,
      zh: `🛶 周末逃离喧嚣去${place}：错峰时段、必吃美食与真实花费全解析`,
      fr: `🛶 Échappée week-end à ${place} : Horaires calmes, gastronomie locale & budget réel`
    }),
    buildExcerpt: (place, focusVi, focusEn, source, headline) => ({
      vi: `🧭 Nếu bạn chỉ có 1–2 ngày nghỉ cuối tuần và muốn tìm một nơi nước xanh trong vắt, không khói bụi: ${focusVi}. Bỏ túi ngay bảng tính chi phí chi tiết từ A–Z và mẹo đặt xe + tàu không phải xếp hàng chờ đợi!`,
      en: `🧭 Planning a 1-2 day escape? ${focusEn}. Here is our transparent cost breakdown and queue-free booking tips.`,
      ja: `🧭 1〜2日の週末旅行に最適！${focusEn}。リアルな費用とスムーズな移動方法を解説。`,
      ko: `🧭 1~2일 주말 코스로 딱! ${focusEn}. 투명한 경비 계산과 대기 없는 이동 팁을 확인하세요.`,
      zh: `🧭 只有1-2天假期？${focusEn}。为您奉上透明费用清单与免排队出行妙招。`,
      fr: `🧭 Idéal pour 1 ou 2 jours d'évasion : ${focusEn}. Budget détaillé et astuces coupe-file.`
    })
  },
  {
    badgeIcon: '📸',
    badgePrefix: 'Tọa Độ Sống Ảo',
    likesBase: 416,
    viewsBase: 2310,
    readTime: '4 phút đọc',
    buildTitle: (place) => ({
      vi: `📸 5 Góc Lên Hình "Đắt Giá" Nhất Tại ${place} Đang Gây Sốt Trên Tạp Chí Du Lịch Thế Giới`,
      en: `📸 5 Breathtaking Photo Angles at ${place} Making Waves in International Travel Magazines`,
      ja: `📸 世界の旅行誌で話題！「${place}」で絶対撮りたい絶景フォトスポット5選`,
      ko: `📸 해외 여행 매거진이 주목한 '${place}' 인생샷 포토스팟 5선`,
      zh: `📸 刷屏国际旅游杂志！${place}最出片的5个绝美机位与穿搭指南`,
      fr: `📸 Les 5 plus beaux spots photo de ${place} qui(font sensation dans la presse voyage`
    }),
    buildExcerpt: (place, focusVi, focusEn, source, headline) => ({
      vi: `📷 Điểm tin từ ${source} ("${headline}"): ${focusVi}. Xem ngay gợi ý trang phục, góc máy từ ban công du thuyền 5★ và khung giờ ánh sáng xiên mặt nước đẹp như tranh vẽ!`,
      en: `📷 Featured in ${source} ("${headline}"): ${focusEn}. Discover the best camera angles, outfit colors, and sundeck viewpoints.`,
      ja: `📷 ${source} 掲載トレンド。船上バルコニーやカヤックからのベストアングルと服装のヒント。`,
      ko: `📷 ${source} 화제의 스팟! 5성급 크루즈 발코니와 카약에서 찍는 베스트 앵글과 코디 팁.`,
      zh: `📷 源自 ${source} 热门报道：揭秘五星游轮阳台与皮划艇最佳拍摄角度及穿搭色系。`,
      fr: `📷 Repéré dans ${source} : nos conseils photo depuis le pont du navire 5★ et en kayak.`
    })
  },
  {
    badgeIcon: '💎',
    badgePrefix: 'Trải Nghiệm 5 Sao',
    likesBase: 365,
    viewsBase: 1980,
    readTime: '6 phút đọc',
    buildTitle: (place) => ({
      vi: `💎 Review Thực Tế ${place}: Nên Đi Tour Trong Ngày Hay Ngủ Đêm Trên Du Thuyền 5★ Có Bể Sục Jacuzzi?`,
      en: `💎 Honest Review of ${place}: Day Trip vs. 5-Star Overnight Cruise with Heated Jacuzzi`,
      ja: `💎 「${place}」徹底比較：日帰りツアーとジャグジー付5つ星宿泊クルーズ、どっちが正解？`,
      ko: `💎 '${place}' 솔직 비교 리뷰: 당일 투어 vs 자쿠지 갖춘 5성급 숙박 크루즈, 무엇이 좋을까?`,
      zh: `💎 ${place}真实测评：选一日游还是带恒温按摩池的5星级过夜游轮？`,
      fr: `💎 Comparatif ${place} : Excursion à la journée ou Croisière 5★ de nuit avec Jacuzzi ?`
    }),
    buildExcerpt: (place, focusVi, focusEn, source, headline) => ({
      vi: `🥂 Rất nhiều du khách phân vân giữa tour đi về trong ngày từ Hà Nội/Cát Bà và kỳ nghỉ 2N1Đ trên du thuyền Suite ban công riêng ngắm ${place}. Bài phân tích ưu – nhược điểm từng lựa chọn dưới đây sẽ giúp bạn chốt lịch trình trong 2 phút!`,
      en: `🥂 Torn between a quick day tour and a 2D1N private-balcony suite voyage around ${place}? Compare pros, cons, and value for families & couples.`,
      ja: `🥂 日帰りと1泊2日スイートクルーズのメリット・デメリットを家族・カップル向けにわかりやすく比較。`,
      ko: `🥂 당일치기와 1박 2일 스위트 크루즈의 장단점을 커플·가족 여행객 시선에서 명쾌하게 비교해 드립니다.`,
      zh: `🥂 纠结一日游还是两天一夜海景阳台套房？两分钟帮情侣与家庭游客选出高性价比方案。`,
      fr: `🥂 Excursion d'un jour ou croisière 2J1N en suite avec balcon privé ? Le comparatif clair pour bien choisir.`
    })
  },
  {
    badgeIcon: '🌿',
    badgePrefix: 'Du Lịch Chữa Lành',
    likesBase: 329,
    viewsBase: 1750,
    readTime: '5 phút đọc',
    buildTitle: (place) => ({
      vi: `🌿 Tạm Rời Phố Thị 48 Giờ: Hành Trình Chèo Kayak, Nghe Sóng Vỗ & Thưởng Thức Hải Sản Tươi Sống Tại ${place}`,
      en: `🌿 48-Hour Mindful Retreat at ${place}: Kayaking Emerald Lagoons & Fresh Seafood Gastronomy`,
      ja: `🌿 都会を離れる48時間：「${place}」でカヤックと獲れたて海鮮を味わうスロートラベル`,
      ko: `🌿 도심을 떠나는 48시간: '${place}'에서 카약과 제철 해산물을 즐기는 슬로 트래블`,
      zh: `🌿 逃离都市48小时：在${place}划皮划艇、听海浪与品尝现捕海鲜的治愈之旅`,
      fr: `🌿 Parenthèse de 48h à ${place} : Kayak dans les lagons émeraude & fruits de mer frais`
    }),
    buildExcerpt: (place, focusVi, focusEn, source, headline) => ({
      vi: `🍃 Theo xu hướng "Slow Travel" được ${source} nhắc tới ("${headline}"), ${focusVi} đang là điểm hẹn lý tưởng nhất cho các gia đình và cặp đôi muốn nạp lại năng lượng mà chỉ mất 2–3 giờ di chuyển bằng Limousine từ Hà Nội.`,
      en: `🍃 Embracing the Slow Travel movement highlighted by ${source} ("${headline}"), ${focusEn} offers an effortless 2-3 hour Limousine escape from Hanoi.`,
      ja: `🍃 ${source} が注目するスロートラベル。ハノイからリムジンでわずか2〜3時間の極上リトリート。`,
      ko: `🍃 ${source}가 주목한 슬로 트래블 트렌드! 하노이에서 리무진으로 2~3시간이면 닿는 힐링 코스를 만나보세요.`,
      zh: `🍃 契合 ${source} 倡导的慢旅行风潮：从河内乘豪华专车仅需2-3小时即可抵达的山水疗愈胜地。`,
      fr: `🍃 Dans l'esprit Slow Travel salué par ${source} : une retraite nature à seulement 2-3h de Limousine de Hanoï.`
    })
  },
  {
    badgeIcon: '🧭',
    badgePrefix: 'Cẩm Nang Tự Túc A-Z',
    likesBase: 387,
    viewsBase: 2140,
    readTime: '5 phút đọc',
    buildTitle: (place) => ({
      vi: `🧭 Kinh Nghiệm Đi ${place} Tự Túc Cho Người Mới: Cách Đi Xe Limousine Cao Tốc & Chọn Tuyến Tàu Không Bị Say Sóng`,
      en: `🧭 First-Timer’s Guide to ${place}: Fast Highway Limousine Transfers & Calm-Water Cruise Routes`,
      ja: `🧭 初めての「${place}」個人旅行ガイド：高速リムジン移動＆揺れない安心クルーズ選び`,
      ko: `🧭 첫 방문자를 위한 '${place}' 자유여행 가이드: 고속도로 리무진 이동법 & 멀미 없는 크루즈 코스`,
      zh: `🧭 第一次去${place}自由行必看：高速豪华专车接驳与风平浪静游轮航线选择指南`,
      fr: `🧭 Guide pratique ${place} pour une première visite : Transfert Limousine rapide & croisière en eaux calmes`
    }),
    buildExcerpt: (place, focusVi, focusEn, source, headline) => ({
      vi: `🚐 Đi cùng người lớn tuổi hoặc trẻ nhỏ đến ${place} cần lưu ý gì? ${focusVi}. Xem ngay hướng dẫn kết nối xe Limousine đón tận Phố Cổ Hà Nội ra thẳng bến tàu chỉ 3 tiếng, mặt vịnh êm như hồ không lo say sóng!`,
      en: `🚐 Traveling with kids or seniors to ${place}? ${focusEn}. Learn how to connect door-to-door Old Quarter Limousines with calm-bay cruises in 3 hours.`,
      ja: `🚐 お子様やシニア連れの旅行でも安心！ハノイ旧市街から直行リムジンで3時間、波の静かな湾内クルーズ案内。`,
      ko: `🚐 아이나 부모님과 함께하는 여행도 안심! 하노이 구시가지에서 직통 리무진으로 3시간 만에 닿는 잔잔한만 크루즈 가이드.`,
      zh: `🚐 带老人孩子去${place}怎么走最轻松？河内老城区专车3小时直达码头，内湾水面如镜不晕船。`,
      fr: `🚐 Idéal en famille ou avec des seniors : liaison Limousine directe en 3h depuis Hanoï et navigation sur une mer d'huile.`
    })
  }
];
const TRENDING_TEMPLATES = [
  {
    region: 'Lan Ha',
    regionLabel: 'Bãi Tắm Ba Trái Đào · Vịnh Lan Hạ',
    place: 'Bãi Tắm Ba Trái Đào & Thung Lũng Đá Vôi Vịnh Lan Hạ',
    img: 'assets/blog/bai-tam-vinh-lan-ha-cat-ba.jpg',
    rssQuery: '(Lan Ha Bay OR Cat Ba Island) travel beach cruise',
    defaultSource: 'National Geographic & Lonely Planet',
    focusVi: 'Bãi cát trắng hình cánh cung ôm trọn làn nước ngọc bích trong vắt nhìn thấu đáy tại ranh giới tự nhiên giữa Vịnh Lan Hạ và Vịnh Hạ Long',
    focusEn: 'Crescent white-sand beaches and crystal-clear turquoise waters at the scenic border of Lan Ha Bay and Ha Long Bay'
  },
  {
    region: 'Ninh Binh',
    regionLabel: 'Danh Thắng Tràng An · Ninh Bình',
    place: 'Quần Thể Di Sản Thế Giới Tràng An & Cố Đô Hoa Lư (Ninh Bình)',
    img: 'assets/blog/ninh-binh-trang-an.jpg',
    rssQuery: 'Ninh Binh Trang An Tam Coc travel Vietnam',
    defaultSource: 'TripAdvisor Travelers’ Choice & Forbes',
    focusVi: 'Hành trình ngồi thuyền nan chèo tay xuyên qua các hang động đá vôi ngập nước và đền đài cổ kính tại Di sản Thế giới kép Tràng An – Ninh Bình',
    focusEn: 'Hand-rowed sampan boat journey through flooded limestone caves and ancient temples at UNESCO-listed Trang An in Ninh Binh'
  },
  {
    region: 'Ha Long',
    regionLabel: 'Di Sản Vịnh Hạ Long – Vịnh Lan Hạ',
    place: 'Kỳ Quan Đảo Đá Vôi Vịnh Hạ Long & Vịnh Lan Hạ',
    img: 'assets/blog/vinh-ha-long-dao-da.jpg',
    rssQuery: 'Ha Long Bay UNESCO heritage cruise travel',
    defaultSource: 'Condé Nast Traveler & UNESCO',
    focusVi: 'Khoảnh khắc mặt trời đỏ rực buông xuống sau hàng trăm đỉnh núi đá vôi hàng triệu năm tuổi trên hải trình du thuyền 5★ kết nối Vịnh Hạ Long và Vịnh Lan Hạ',
    focusEn: 'Golden hour spectacle as the sun dips behind hundreds of ancient limestone peaks across Ha Long Bay and Lan Ha Bay'
  },
  {
    region: 'Lan Ha',
    regionLabel: 'Hang Sáng Tối · Vịnh Lan Hạ',
    place: 'Hang Sáng Tối & Đầm Phá Bí Ẩn Trên Vịnh Lan Hạ',
    img: 'assets/photos/daycruise-2.jpg',
    rssQuery: 'Lan Ha Bay kayaking Cat Ba travel',
    defaultSource: 'Sydney Morning Herald & Wanderlust',
    focusVi: 'Trải nghiệm tự tay chèo thuyền kayak xuyên qua hang nước ngầm kỳ ảo nối liền thung lũng biển khép kín giữa lòng Vịnh Lan Hạ và Vịnh Hạ Long',
    focusEn: 'Kayaking through the mystical water cave connecting hidden emerald lagoons between Lan Ha Bay and Ha Long Bay'
  }
];

function slugify(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isPositiveNews(title) {
  if (!title || title.length < 15) return false;
  const lower = title.toLowerCase();
  return !NEGATIVE_KEYWORDS.some((kw) => lower.includes(kw));
}

/**
 * Săn tin tức & sự kiện đang HOT từ Google News quốc tế & trong nước
 */
async function fetchLiveTrendingHeadline(queryStr) {
  const feeds = [
    `https://news.google.com/rss/search?q=${encodeURIComponent(queryStr)}&hl=en-US&gl=US&ceid=US:en`,
    `https://news.google.com/rss/search?q=${encodeURIComponent('(Vịnh Lan Hạ OR Cát Bà OR Vịnh Hạ Long OR Ninh Bình) du lịch điểm đến')}&hl=vi&gl=VN&ceid=VN:vi`
  ];
  for (const url of feeds) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) DaiichiTravelSeoBot/2.0' }
      });
      if (!res.ok) continue;
      const xml = await res.text();
      const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
      for (const m of items) {
        const rawTitle = ((m[1].match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/) || [])[1] || '')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .trim();
        const source = ((m[1].match(/<source[^>]*>([\s\S]*?)<\/source>/) || [])[1] || 'International Travel Media').trim();
        const cleanTitle = rawTitle.replace(/\s+-\s+[^-]+$/, '').trim();
        if (isPositiveNews(cleanTitle)) {
          return { headline: cleanTitle, source };
        }
      }
    } catch (e) {
      // Fallback gracefully if offline
    }
  }
  return null;
}

function buildHtmlPage(post, allPosts = []) {
  const isEn = post.lang === 'en';
  const pageTitle = isEn ? (post.title.en || post.title.vi) : post.title.vi;
  const pageExcerpt = isEn ? (post.excerpt.en || post.excerpt.vi) : post.excerpt.vi;
  const numLocale = isEn ? 'en-US' : 'vi-VN';
  const canonicalUrl = `https://daiichicruise.vn/seo/blog/${post.slug}`;

  // Pick 6 deterministic related internal links so Googlebot crawls & indexes all blog articles
  const others = (allPosts || []).filter((p) => p && p.slug && p.slug !== post.slug);
  const myIdx = (allPosts || []).findIndex((p) => p && p.slug === post.slug);
  const sameLang = others.filter((p) => (p.lang === 'en') === isEn);
  const pool = sameLang.length >= 6 ? sameLang : others;
  const relatedPosts = [];
  if (pool.length) {
    const start = Math.max(0, myIdx) % pool.length;
    for (let i = 0; i < Math.min(6, pool.length); i++) {
      relatedPosts.push(pool[(start + i * 3) % pool.length]);
    }
  }
  const uniqueRelated = relatedPosts.filter((p, idx, arr) => arr.findIndex((x) => x.slug === p.slug) === idx).slice(0, 6);
  const imgUrl = post.image.startsWith('http')
    ? post.image
    : `https://daiichicruise.vn/${post.image.replace(/^\/+/, '')}`;
  const relImg = post.image.startsWith('http')
    ? post.image
    : `/${post.image.replace(/^\/+/, '')}`;
  const defaultLikes = post.initialLikes || 218;
  const defaultViews = post.initialViews || 1240;

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Daiichi Cruise', item: 'https://daiichicruise.vn/' },
          { '@type': 'ListItem', position: 2, name: isEn ? 'Travel Guide & Tips' : 'Cẩm Nang & Kinh Nghiệm Du Lịch', item: 'https://daiichicruise.vn/#blog' },
          { '@type': 'ListItem', position: 3, name: pageTitle, item: canonicalUrl }
        ]
      },
      {
        '@type': 'BlogPosting',
        inLanguage: isEn ? 'en' : 'vi',
        headline: pageTitle,
        description: pageExcerpt,
        image: [imgUrl],
        datePublished: post.date,
        dateModified: post.date,
        author: {
          '@type': 'Organization',
          name: 'Daiichi Cruise & Daiichi Travel',
          url: 'https://daiichicruise.vn'
        },
        publisher: {
          '@type': 'Organization',
          name: 'Daiichi Travel',
          logo: {
            '@type': 'ImageObject',
            url: 'https://daiichicruise.vn/assets/brand/emblem-Daiichi.png'
          }
        },
        interactionStatistic: [
          {
            '@type': 'InteractionCounter',
            interactionType: 'https://schema.org/LikeAction',
            userInteractionCount: defaultLikes
          },
          {
            '@type': 'InteractionCounter',
            interactionType: 'https://schema.org/ViewAction',
            userInteractionCount: defaultViews
          }
        ],
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
        keywords: (post.keywords || []).join(', ')
      },
      ...(post.faqs && post.faqs.length
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: post.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
              }))
            }
          ]
        : [])
    ]
  };

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'vi'}">
<head>
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-18502887757"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('set', 'linker', { 'domains': ['daiichicruise.vn', 'daiichitravel.com', 'daiichitravel.vn', 'lanhacruises.vn'], 'accept_incoming': true });
  gtag('config', 'AW-18502887757', { 'allow_enhanced_conversions': true });
</script>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${pageTitle} | Daiichi Cruise</title>
<meta name="description" content="${pageExcerpt.replace(/"/g, '&quot;')}" />
<meta name="keywords" content="${(post.keywords || []).join(', ')}" />
<link rel="canonical" href="${canonicalUrl}" />
<meta property="og:type" content="article" />
<meta property="og:locale" content="${isEn ? 'en_US' : 'vi_VN'}" />
<meta property="og:title" content="${pageTitle.replace(/"/g, '&quot;')}" />
<meta property="og:description" content="${pageExcerpt.replace(/"/g, '&quot;')}" />
<meta property="og:image" content="${imgUrl}" />
<meta property="og:url" content="${canonicalUrl}" />
<meta property="og:site_name" content="Daiichi Cruise" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="theme-color" content="#0A192F" />
<script type="application/ld+json">${JSON.stringify(schemaJson)}</script>
<style>
  :root{--navy:#0A192F;--gold:#D4A648;--red:#A8121E;--ink:#1E293B;--ink2:#475569;--line:#E2E8F0;--ivory:#FAF8F4}
  *{box-sizing:border-box}
  body{margin:0;font-family:'Plus Jakarta Sans','Be Vietnam Pro',system-ui,sans-serif;color:var(--ink);background:var(--ivory);line-height:1.75}
  header{background:var(--navy);color:#fff;padding:16px 24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-bottom:1px solid rgba(212,166,72,.3)}
  header a.brand{color:var(--gold);text-decoration:none;font-weight:800;letter-spacing:.08em;font-size:16px}
  main{max-width:840px;margin:0 auto;padding:36px 20px 72px}
  .meta-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:13px;color:var(--ink2);margin-bottom:14px}
  .meta-left{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .badge{background:rgba(212,166,72,.18);color:#92400E;font-weight:800;padding:4px 12px;border-radius:20px;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
  .source-pill{background:#EFF6FF;color:#1D4ED8;font-weight:700;padding:4px 11px;border-radius:20px;font-size:12px;border:1px solid #BFDBFE}
  h1{font-family:'Cormorant Garamond','Be Vietnam Pro',system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--navy);font-size:clamp(28px,4.5vw,42px);margin:0 0 14px;line-height:1.22}
  .lead{font-size:17px;color:var(--ink2);font-weight:500;margin-bottom:22px}
  .hero-img{width:100%;max-height:460px;object-fit:cover;border-radius:18px;box-shadow:0 16px 40px rgba(10,25,47,.15);margin:10px 0 28px}
  .like-box{background:#fff;border:1.5px solid #FECDD3;border-radius:16px;padding:18px 24px;margin:28px 0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;box-shadow:0 6px 20px rgba(225,29,72,.06)}
  .like-btn{display:inline-flex;align-items:center;gap:8px;background:#FFF1F2;color:#E11D48;border:1.5px solid #FDA4AF;padding:10px 20px;border-radius:24px;font-weight:800;font-size:14.5px;cursor:pointer;transition:all .2s}
  .like-btn.liked{background:#E11D48;color:#fff;border-color:#E11D48;box-shadow:0 6px 16px rgba(225,29,72,.3)}
  .like-btn:hover{transform:translateY(-1px)}
  .cta-box{background:linear-gradient(135deg,#0A192F 0%,#152C4E 100%);color:#fff;padding:24px 28px;border-radius:16px;margin:28px 0;border:1px solid rgba(212,166,72,.4);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px}
  .btn-gold{display:inline-block;background:linear-gradient(135deg,#F3C969 0%,#D4A648 100%);color:#0A192F;font-weight:800;text-decoration:none;padding:13px 24px;border-radius:10px;font-size:14.5px}
  .btn-outline{display:inline-block;background:#fff;color:var(--navy);border:1.5px solid var(--line);font-weight:700;text-decoration:none;padding:11px 20px;border-radius:10px;font-size:14px}
  article h2{font-family:'Cormorant Garamond','Be Vietnam Pro',system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--navy);font-size:26px;margin:32px 0 12px}
  article p{font-size:16px;color:#334155;margin:0 0 18px;white-space:pre-line}
  .faq-sec{margin-top:36px;padding-top:24px;border-top:1px solid var(--line)}
  details{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 18px;margin-bottom:10px}
  summary{font-weight:700;cursor:pointer;color:var(--navy);font-size:15.5px}
  details p{margin:10px 0 0;color:var(--ink2);font-size:14.5px}
  .tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:28px}
  .tag{background:#fff;border:1px solid var(--line);padding:5px 12px;border-radius:20px;font-size:12.5px;color:var(--ink2)}
  .related-sec{margin-top:36px;padding-top:24px;border-top:1px solid var(--line)}
  .related-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:14px}
  .related-card{display:block;background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 16px;text-decoration:none;color:var(--navy);transition:border-color .2s,transform .2s}
  .related-card:hover{border-color:var(--gold);transform:translateY(-2px)}
  .related-card .rc-meta{font-size:11.5px;color:var(--ink2);margin-bottom:4px}
  .related-card .rc-title{font-weight:700;font-size:14px;line-height:1.4;color:var(--navy)}
  footer{font-size:13px;color:var(--ink2);border-top:1px solid var(--line);margin-top:48px;padding-top:20px}
</style>
</head>
<body>
<header>
  <a class="brand notranslate" translate="no" href="/">⚓ DAIICHI CRUISE · LAN HA BAY</a>
  <div style="display:flex;gap:14px;align-items:center;font-size:13px">
    <a href="/seo/blog" style="color:#fff;text-decoration:none;font-weight:600">${isEn ? '← All Travel Guides' : '← Tất Cả Cẩm Nang Du Lịch'}</a>
    <a href="${isEn ? 'https://wa.me/84961004709' : 'tel:19009070'}" style="color:var(--gold);text-decoration:none;font-weight:800">${isEn ? '💬 WhatsApp +84 961 004 709' : '📞 1900 9070'}</a>
  </div>
</header>
<main>
  <div class="meta-bar">
    <div class="meta-left">
      <span class="badge notranslate" translate="no">📍 ${post.regionLabel}</span>
      ${post.sourceBadge ? `<span class="source-pill">🌐 ${post.sourceBadge}</span>` : ''}
      <span>📅 ${post.date}</span>
      <span>⏱ ${post.readingTime || (isEn ? '5 min read' : '5 phút đọc')}</span>
      <span id="view-counter">👁 ${defaultViews.toLocaleString(numLocale)} ${isEn ? 'views' : 'lượt xem'}</span>
    </div>
    <button type="button" class="like-btn" id="top-like-btn" onclick="toggleArticleLike()">
      <span class="heart-ic">🤍</span> <span class="like-label">${isEn ? 'Like article' : 'Thích bài viết'}</span> (<span class="like-count">${defaultLikes}</span>)
    </button>
  </div>
  <h1>${pageTitle}</h1>
  <p class="lead">${pageExcerpt}</p>
  <img class="hero-img" src="${relImg}" alt="${pageTitle.replace(/"/g, '&quot;')}" loading="eager" />

  <article>
    ${(post.sections || [])
      .map(
        (s) => `
    <h2>${s.h2}</h2>
    <p>${s.p}</p>${
          s.image
            ? `\n    <img class="hero-img" style="margin:12px 0 22px;max-height:420px" src="${
                s.image.startsWith('http') || s.image.startsWith('data:') ? s.image : `/${s.image.replace(/^\/+/, '')}`
              }" alt="${(s.h2 || pageTitle).replace(/"/g, '&quot;')}" loading="lazy" />`
            : ''
        }`
      )
      .join('\n')}
  </article>

  <!-- Reader engagement like box -->
  <div class="like-box">
    <div>
      <div style="font-weight:800;color:var(--navy);font-size:16px;margin-bottom:2px">${isEn ? 'Did you find this travel guide helpful for planning your trip?' : 'Bài viết này có mang lại kinh nghiệm hữu ích cho chuyến đi của bạn không?'}</div>
      <div style="font-size:13.5px;color:var(--ink2)">${isEn ? 'Tap ❤️ to help fellow international travelers discover this Lan Ha Bay guide!' : 'Hãy thả tim ❤️ để giúp những du khách tiếp theo dễ dàng tìm thấy bài viết hữu ích này nhé!'}</div>
    </div>
    <button type="button" class="like-btn" id="bottom-like-btn" onclick="toggleArticleLike()">
      <span class="heart-ic">🤍</span> <span class="like-label">${isEn ? 'Like article' : 'Thích bài viết'}</span> (<span class="like-count">${defaultLikes}</span>)
    </button>
  </div>

  <div class="cta-box">
    <div style="max-width:520px">
      <div style="color:var(--gold);font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;margin-bottom:4px">${isEn ? 'BOOK DIRECT · OFFICIAL CRUISE OPERATOR' : 'ĐẶT TRỰC TIẾP · GIÁ GỐC TỪ NHÀ TÀU'}</div>
      <div style="font-size:20px;font-weight:800;margin-bottom:4px">${isEn ? 'Experience 5★ <span class="notranslate" translate="no">Daiichi Luxury Cruise</span> &amp; VIP Limousine' : 'Trải Nghiệm Du Thuyền 5★ <span class="notranslate" translate="no">Daiichi Luxury</span> &amp; Xe Limousine Trọn Gói'}</div>
      <div style="font-size:13.5px;color:rgba(255,255,255,.78)">${isEn ? 'Book directly with the cruise owner — includes all gourmet meals, sightseeing tickets, kayaking, bamboo boat &amp; 4-season Jacuzzi. 24/7 English support via WhatsApp +84 961 004 709.' : 'Đặt trực tiếp không qua trung gian — Đã bao gồm các bữa ăn hải sản cao cấp, vé thắng cảnh, thuyền kayak &amp; bể sục Jacuzzi 4 mùa. Hỗ trợ 24/7 qua Hotline 1900 9070 &amp; Zalo 0961 004 709.'}</div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <a class="btn-gold" href="https://daiichitravel.com/?tab=cruise-tours" target="_blank" rel="noopener">${isEn ? 'Book Cruise Direct →' : 'Đặt Du Thuyền Ngay →'}</a>
      <a class="btn-outline" href="/boc-tham-trung-thuong" style="border-color:#fde047;color:#fde047">${isEn ? '🎁 Weekly Free 5★ Cruise Lucky Draw' : '🎁 Bốc Thăm Phòng 5★ Miễn Phí Hàng Tuần'}</a>
      <a class="btn-outline" href="/">${isEn ? 'Home' : 'Về Trang Chủ'}</a>
    </div>
  </div>

  ${
    post.faqs && post.faqs.length
      ? `<div class="faq-sec">
    <h2 style="font-family:'Cormorant Garamond','Be Vietnam Pro',system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--navy);font-size:24px;margin:0 0 14px">${isEn ? 'Frequently Asked Questions' : 'Câu Hỏi Thường Gặp'}</h2>
    ${post.faqs.map((f) => `<details open><summary>${f.q}</summary><p>${f.a}</p></details>`).join('\n    ')}
  </div>`
      : ''
  }

  ${
    uniqueRelated.length
      ? `<section class="related-sec" aria-label="${isEn ? 'Related Travel Guides' : 'Bài Viết Liên Quan'}">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
      <h2 style="font-family:'Cormorant Garamond','Be Vietnam Pro',system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--navy);font-size:24px;margin:0">${isEn ? 'Explore More Lan Ha Bay & Vietnam Guides' : 'Bài Viết Cẩm Nang Du Lịch Liên Quan'}</h2>
      <a href="/seo/blog" style="font-size:13.5px;font-weight:700;color:#92400E;text-decoration:none">${isEn ? 'View all guides →' : 'Xem toàn bộ bài viết →'}</a>
    </div>
    <div class="related-grid">
      ${uniqueRelated
        .map((rp) => {
          const rTitle = rp.lang === 'en' ? (rp.title.en || rp.title.vi) : rp.title.vi;
          return `<a class="related-card" href="/seo/blog/${rp.slug}"><div class="rc-meta">📍 ${rp.regionLabel || 'Lan Ha Bay'} · ${rp.date || ''}</div><div class="rc-title">${rTitle}</div></a>`;
        })
        .join('\n      ')}
    </div>
    <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;font-size:13px">
      <a class="tag" style="text-decoration:none;font-weight:700;color:var(--navy)" href="${isEn ? '/en/lan-ha-overnight-cruise' : '/vi/du-thuyen-ngu-dem-lan-ha'}">${isEn ? '⚓ 5★ Lan Ha Bay Overnight Cruise' : '⚓ Du Thuyền Ngủ Đêm Vịnh Lan Hạ 5★'}</a>
      <a class="tag" style="text-decoration:none;font-weight:700;color:var(--navy)" href="${isEn ? '/en/lan-ha-bay-day-cruise' : '/vi/du-thuyen-ngay-vinh-lan-ha'}">${isEn ? '☀️ Lan Ha Bay Day Cruise' : '☀️ Tour Du Thuyền Ngày Vịnh Lan Hạ'}</a>
      <a class="tag" style="text-decoration:none;font-weight:700;color:var(--navy)" href="${isEn ? '/en/hanoi-to-cat-ba-bus' : '/vi/xe-ha-noi-di-cat-ba'}">${isEn ? '🚌 Hanoi ⇄ Cat Ba VIP Limousine' : '🚌 Xe Limousine Hà Nội ⇄ Cát Bà'}</a>
      ${
        !isEn
          ? `<a class="tag" style="text-decoration:none;font-weight:800;color:#991B1B;border-color:#FCA5A5;background:#FEF2F2" href="/seo/blog/lich-chay-va-bang-gia-ve-pha-dong-bai-cai-vieng-2027-chinh-thuc">📢 Lịch &amp; Giá Phà Đồng Bài – Cái Viềng 2027</a>
      <a class="tag" style="text-decoration:none;font-weight:700;color:#1E3A8A;border-color:#93C5FD;background:#EFF6FF" href="/seo/blog/huong-dan-di-chuyen-ha-noi-ben-sun-world-dong-bai-di-daiichi-cruise-2026">🚢 Đường Ra Cảng Sun World Đồng Bài</a>`
          : `<a class="tag" style="text-decoration:none;font-weight:700;color:#1E3A8A;border-color:#93C5FD;background:#EFF6FF" href="/seo/blog/lich-chay-va-bang-gia-ve-pha-dong-bai-cai-vieng-2027-chinh-thuc">⛴️ 2027 Dong Bai Ferry Schedule &amp; Prices</a>`
      }
      <a class="tag" style="text-decoration:none;font-weight:700;color:#92400E;border-color:#FCD34D;background:#FFFBEB" href="/boc-tham-trung-thuong">${isEn ? '🎁 Weekly Free 5★ Cruise Lucky Draw' : '🎁 Bốc Thăm Phòng 5★ Miễn Phí'}</a>
    </div>
  </section>`
      : ''
  }

  <div class="tags">
    ${(post.keywords || []).map((k) => `<span class="tag">#${k}</span>`).join('')}
  </div>

  <footer>
    <p><b class="notranslate" translate="no">Daiichi Cruise &amp; Daiichi Travel</b> — ${isEn ? '5★ <span class="notranslate" translate="no">Lan Ha Bay</span> Overnight Cruises, Boutique Cruises &amp; VIP Limousine <span class="notranslate" translate="no">Hanoi ⇄ Hai Phong ⇄ Cat Ba ⇄ Ninh Binh</span>.' : 'Hệ sinh thái Du thuyền 5★ <span class="notranslate" translate="no">Vịnh Lan Hạ</span>, Du thuyền ngày &amp; Xe Limousine <span class="notranslate" translate="no">Hà Nội ⇄ Hải Phòng ⇄ Cát Bà ⇄ Ninh Bình</span>.'}</p>
    <p>${isEn ? '24/7 English Concierge · WhatsApp:' : 'Hotline 24/7:'} <a href="${isEn ? 'https://wa.me/84961004709' : 'tel:19009070'}" ${isEn ? 'target="_blank" rel="noopener"' : ''}>${isEn ? '+84 961 004 709' : '1900 9070'}</a> · ${isEn ? 'Hotline:' : 'Zalo / WhatsApp:'} <a href="${isEn ? 'tel:+8419009070' : 'https://zalo.me/633406871869836720'}" ${isEn ? '' : 'target="_blank" rel="noopener"'}>${isEn ? '1900 9070' : '+84 961 004 709'}</a> · Website: <a href="https://daiichitravel.com" target="_blank" rel="noopener">daiichitravel.com</a></p>
  </footer>
</main>
<script>
  (function() {
    var slug = ${JSON.stringify(post.slug)};
    var isEn = ${JSON.stringify(isEn)};
    var numLocale = ${JSON.stringify(numLocale)};
    var defaultLikes = ${defaultLikes};
    var defaultViews = ${defaultViews};
    var engMap = {};
    var likedMap = {};
    try {
      engMap = JSON.parse(localStorage.getItem('dt_blog_engagement_v1') || '{}');
      likedMap = JSON.parse(localStorage.getItem('dt_blog_liked_v1') || '{}');
    } catch (e) {}

    var cur = engMap[slug] || { views: defaultViews, likes: defaultLikes, ctaClicks: 20 };
    cur.views = (cur.views || defaultViews) + 1;
    engMap[slug] = cur;
    try { localStorage.setItem('dt_blog_engagement_v1', JSON.stringify(engMap)); } catch (e) {}

    function renderLikeUI() {
      var isLiked = !!likedMap[slug];
      var count = (engMap[slug] && engMap[slug].likes) || defaultLikes;
      var views = (engMap[slug] && engMap[slug].views) || defaultViews;
      var vc = document.getElementById('view-counter');
      if (vc) vc.textContent = '👁 ' + views.toLocaleString(numLocale) + (isEn ? ' views' : ' lượt xem');

      var btns = [document.getElementById('top-like-btn'), document.getElementById('bottom-like-btn')];
      btns.forEach(function(btn) {
        if (!btn) return;
        btn.className = 'like-btn' + (isLiked ? ' liked' : '');
        var h = btn.querySelector('.heart-ic');
        var lb = btn.querySelector('.like-label');
        var c = btn.querySelector('.like-count');
        if (h) h.textContent = isLiked ? '❤️' : '🤍';
        if (lb) lb.textContent = isLiked ? (isEn ? 'Liked' : 'Đã thích bài viết') : (isEn ? 'Like article' : 'Thích bài viết');
        if (c) c.textContent = count.toLocaleString(numLocale);
      });
    }

    window.toggleArticleLike = function() {
      var already = !!likedMap[slug];
      likedMap[slug] = !already;
      var st = engMap[slug] || { views: defaultViews, likes: defaultLikes, ctaClicks: 20 };
      st.likes = Math.max(0, (st.likes || defaultLikes) + (already ? -1 : 1));
      engMap[slug] = st;
      try {
        localStorage.setItem('dt_blog_liked_v1', JSON.stringify(likedMap));
        localStorage.setItem('dt_blog_engagement_v1', JSON.stringify(engMap));
      } catch (e) {}
      renderLikeUI();
    };

    renderLikeUI();
  })();
</script>
</body>
</html>`;
}

// Live Northern Vietnam Tourism & Event Hunter (Google News RSS + Wikimedia Commons Real Photo Downloader)
const NORTHERN_EVENT_FEEDS = [
  { query: 'du lịch miền Bắc lễ hội sự kiện', region: 'Lan Ha', regionLabel: 'Du Lịch Miền Bắc · Sự Kiện Hot', wikiQuery: 'Ha Long Bay Lan Ha Bay Vietnam landscape' },
  { query: 'du lịch Hạ Long Cát Bà vịnh Lan Hạ sự kiện', region: 'Lan Ha', regionLabel: 'Hạ Long · Vịnh Lan Hạ · Cát Bà', wikiQuery: 'Lan Ha Bay Cat Ba Island Vietnam' },
  { query: 'du lịch Ninh Bình Tràng An Tam Cốc lễ hội', region: 'Ninh Binh', regionLabel: 'Ninh Bình · Tràng An · Tam Cốc', wikiQuery: 'Trang An Tam Coc Ninh Binh Vietnam' },
  { query: 'du lịch Hà Nội lễ hội cuối tuần sự kiện', region: 'Cat Ba', regionLabel: 'Hà Nội · Cửa Ngõ Di Sản Miền Bắc', wikiQuery: 'Hanoi Hoan Kiem Lake Old Quarter Vietnam' },
  { query: 'du lịch Sa Pa Hà Giang Mộc Châu mùa hoa lễ hội', region: 'Lan Ha', regionLabel: 'Tây Bắc & Đông Bắc · Miền Bắc', wikiQuery: 'Sapa Ha Giang terraced fields Vietnam' },
  { query: 'Hải Phòng Cát Bà du lịch lễ hội ẩm thực', region: 'Cat Ba', regionLabel: 'Hải Phòng · Đảo Cát Bà', wikiQuery: 'Cat Ba Island Hai Phong Vietnam' }
];

function inferNorthernDestination(headline) {
  const h = String(headline || '').toLowerCase();
  if (h.includes('ninh bình') || h.includes('tràng an') || h.includes('tam cốc')) {
    return { region: 'Ninh Binh', regionLabel: 'Ninh Bình · Tràng An', wikiQuery: 'Ninh Binh Trang An Vietnam landscape' };
  }
  if (h.includes('sa pa') || h.includes('sapa') || h.includes('lào cai') || h.includes('fansipan')) {
    return { region: 'Lan Ha', regionLabel: 'Sa Pa · Lào Cai · Miền Bắc', wikiQuery: 'Sapa Vietnam mountains terraces' };
  }
  if (h.includes('hà giang') || h.includes('đồng văn') || h.includes('tuyên quang')) {
    return { region: 'Lan Ha', regionLabel: 'Hà Giang · Đông Bắc', wikiQuery: 'Ha Giang Dong Van karst Vietnam' };
  }
  if (h.includes('mộc châu') || h.includes('sơn la') || h.includes('yên bái') || h.includes('mù cang chải')) {
    return { region: 'Lan Ha', regionLabel: 'Mộc Châu · Tây Bắc', wikiQuery: 'Moc Chau tea hills Vietnam' };
  }
  if (h.includes('hà nội') || h.includes('hồ gươm') || h.includes('phố cổ')) {
    return { region: 'Cat Ba', regionLabel: 'Hà Nội · Sự Kiện Du Lịch', wikiQuery: 'Hanoi Vietnam architecture lake' };
  }
  if (h.includes('hạ long') || h.includes('quảng ninh') || h.includes('yên tử')) {
    return { region: 'Ha Long', regionLabel: 'Vịnh Hạ Long · Quảng Ninh', wikiQuery: 'Ha Long Bay cruise karst Vietnam' };
  }
  if (h.includes('cát bà') || h.includes('lan hạ') || h.includes('hải phòng')) {
    return { region: 'Lan Ha', regionLabel: 'Vịnh Lan Hạ · Cát Bà', wikiQuery: 'Cat Ba Lan Ha Bay Vietnam' };
  }
  return { region: 'Lan Ha', regionLabel: 'Sự Kiện Du Lịch Miền Bắc', wikiQuery: 'Northern Vietnam scenic landscape' };
}

async function fetchNorthernVietnamHotEvent(existingPosts) {
  const existingTitles = new Set(
    (existingPosts || []).map((p) => String((p.title && p.title.vi) || '').toLowerCase())
  );
  const existingSlugs = new Set((existingPosts || []).map((p) => String(p.slug || '')));

  // Rotate starting feed by day of year so every day explores a fresh Northern Vietnam angle
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  const orderedFeeds = [
    ...NORTHERN_EVENT_FEEDS.slice(dayOfYear % NORTHERN_EVENT_FEEDS.length),
    ...NORTHERN_EVENT_FEEDS.slice(0, dayOfYear % NORTHERN_EVENT_FEEDS.length)
  ];

  for (const feed of orderedFeeds) {
    try {
      const url = `https://news.google.com/rss/search?q=${encodeURIComponent(feed.query)}&hl=vi&gl=VN&ceid=VN:vi`;
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; DaiichiSEOBot/2.0)' },
        signal: AbortSignal.timeout(12000)
      });
      if (!res.ok) continue;
      const xml = await res.text();
      const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
      for (const m of items.slice(0, 12)) {
        const block = m[1];
        const rawTitle = (block.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
        const cleanTitle = rawTitle
          .replace(/<!\[CDATA\[|\]\]>/g, '')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .replace(/\s+/g, ' ')
          .trim();
        if (!cleanTitle || cleanTitle.length < 20) continue;
        const low = cleanTitle.toLowerCase();
        if (NEGATIVE_KEYWORDS.some((kw) => low.includes(kw))) continue;

        const parts = cleanTitle.split(' - ');
        const source = parts.length > 1 ? parts.pop().trim() : 'Tin Du Lịch Việt Nam';
        const headline = parts.join(' - ').trim();
        if (headline.length < 18) continue;

        // Strict Northern Vietnam geographic filter: must mention a Northern Vietnam destination and NOT be South/Central-only
        const hlLow = headline.toLowerCase();
        const NORTH_MUST = [
          'miền bắc', 'hà nội', 'hồ gươm', 'phố cổ', 'hạ long', 'quảng ninh', 'yên tử', 'vân đồn', 'cô tô',
          'cát bà', 'lan hạ', 'hải phòng', 'đồ sơn', 'ninh bình', 'tràng an', 'tam cốc', 'bái đính',
          'sa pa', 'sapa', 'lào cai', 'fansipan', 'hà giang', 'đồng văn', 'mèo vạc', 'tuyên quang',
          'mộc châu', 'sơn la', 'tây bắc', 'đông bắc', 'mù cang chải', 'yên bái', 'cao bằng', 'bản giốc',
          'bắc kạn', 'ba bể', 'điện biên', 'lai châu', 'hòa bình', 'mai châu', 'phú thọ', 'tam đảo',
          'vĩnh phúc', 'bắc ninh', 'lạng sơn', 'hưng yên', 'nam định', 'thái bình'
        ];
        const NON_NORTH = ['tphcm', 'tp.hcm', 'tp hcm', 'sài gòn', 'phú quốc', 'nha trang', 'đà lạt', 'cần thơ', 'miền tây', 'miền nam', 'vũng tàu', 'bình thuận', 'phan thiết', 'quy nhơn', 'đà nẵng', 'hội an', 'huế', 'khánh hòa', 'lâm đồng', 'kiên giang'];
        if (!NORTH_MUST.some((k) => hlLow.includes(k))) continue;
        if (NON_NORTH.some((k) => hlLow.includes(k))) continue;

        const candSlug = slugify(headline).slice(0, 68);
        if (existingSlugs.has(candSlug)) continue;
        let dup = false;
        for (const t of existingTitles) {
          if (t.includes(headline.toLowerCase().slice(0, 28))) {
            dup = true;
            break;
          }
        }
        if (dup) continue;

        const inferred = inferNorthernDestination(headline);
        return {
          headline,
          source,
          region: inferred.region || feed.region,
          regionLabel: inferred.regionLabel || feed.regionLabel,
          wikiQuery: inferred.wikiQuery || feed.wikiQuery
        };
      }
    } catch {
      // try next feed
    }
  }
  return null;
}

async function downloadFreshNorthernTravelPhoto(wikiQuery, fileSlug, existingPosts) {
  const usedImgs = new Set((existingPosts || []).map((p) => String(p.image || '')));
  try {
    const apiUrl =
      'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*' +
      '&generator=search&gsrnamespace=6&gsrlimit=15&gsrsearch=' +
      encodeURIComponent(wikiQuery) +
      '&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1280';
    const res = await fetch(apiUrl, {
      headers: { 'User-Agent': 'DaiichiCruiseTravelGuide/1.0 (https://daiichicruise.vn; marketing@daiichigroup.net)' },
      signal: AbortSignal.timeout(15000)
    });
    if (res.ok) {
      const data = await res.json();
      const pages = Object.values((data && data.query && data.query.pages) || {});
      // Shuffle deterministically by day so we don't pick the same first photo
      const offset = new Date().getDate() % Math.max(1, pages.length);
      const rotated = [...pages.slice(offset), ...pages.slice(0, offset)];
      for (const pg of rotated) {
        const info = pg && pg.imageinfo && pg.imageinfo[0];
        if (!info) continue;
        const mime = String(info.mime || '');
        if (!mime.includes('jpeg') && !mime.includes('png')) continue;
        if (!info.width || !info.height || info.width < 900 || info.width <= info.height) continue;
        const dlUrl = info.thumburl || info.url;
        if (!dlUrl) continue;

        const imgRes = await fetch(dlUrl, {
          headers: { 'User-Agent': 'DaiichiCruiseTravelGuide/1.0 (https://daiichicruise.vn)' },
          signal: AbortSignal.timeout(18000)
        });
        if (!imgRes.ok) continue;
        const ct = String(imgRes.headers.get('content-type') || '');
        if (!ct.startsWith('image/')) continue;
        const buf = Buffer.from(await imgRes.arrayBuffer());
        if (buf.length < 25000 || buf.length > 3500000) continue;

        const ext = ct.includes('png') ? 'png' : 'jpg';
        const fileName = `event-${fileSlug.slice(0, 48)}.${ext}`;
        const relPath = `assets/blog/${fileName}`;
        if (usedImgs.has(relPath)) continue;
        fs.writeFileSync(path.join(BLOG_IMG_DIR, fileName), buf);
        console.log(`Downloaded fresh web photo: ${relPath} (${Math.round(buf.length / 1024)} KB)`);
        return relPath;
      }
    }
  } catch (err) {
    console.warn('Wikimedia photo fetch fallback:', err.message);
  }
  const fallbacks = [
    'assets/blog/daiichi-luxury-cruise-lan-ha-2026.jpg',
    'assets/blog/daiichi-luxury-sailing-karst-2026.jpg',
    'assets/blog/daiichi-luxury-glass-skywalk-2026.jpg',
    'assets/blog/vinh-lan-ha-cat-ba.jpg',
    'assets/blog/ninh-binh-trang-an.jpg'
  ];
  return fallbacks[new Date().getDate() % fallbacks.length];
}

// Curated high-intent English SEO guides for international travelers (published 1/day via --daily-en)
const EN_INTERNATIONAL_TOPICS = [
  {
    slug: 'lan-ha-bay-vs-ha-long-bay-complete-traveler-guide',
    region: 'Lan Ha',
    regionLabel: 'Lan Ha Bay · International Guide',
    sourceBadge: '🌍 International Travel Guide · English',
    image: 'assets/blog/daiichi-luxury-cruise-lan-ha-2026.jpg',
    readingTime: '6 min read',
    title: {
      en: 'Lan Ha Bay vs. Ha Long Bay: Which 5-Star Overnight Cruise Should You Choose?',
      vi: 'Vịnh Lan Hạ vs Vịnh Hạ Long: Cẩm Nang Chọn Du Thuyền 5★ Cho Du Khách Quốc Tế'
    },
    excerpt: {
      en: 'Comparing Lan Ha Bay and Ha Long Bay for international travelers: fewer crowds, cleaner emerald waters, kayaking through untouched karst lagoons, and seamless 2.5-hour highway transfers from Hanoi Old Quarter.',
      vi: 'So sánh chi tiết Vịnh Lan Hạ và Vịnh Hạ Long dành cho du khách quốc tế: không gian yên tĩnh, làn nước xanh ngọc và tuyến di chuyển cao tốc 2,5 giờ từ Hà Nội.'
    },
    keywords: [
      'Lan Ha Bay vs Ha Long Bay',
      'Lan Ha Bay 5 star cruise',
      'best overnight cruise Vietnam',
      'Daiichi Luxury Cruise',
      'Cat Ba Island cruise from Hanoi'
    ],
    sections: [
      {
        h2: '1. Why International Travelers Increasingly Prefer Lan Ha Bay',
        p: 'Part of the same UNESCO World Heritage limestone karst archipelago as Ha Long Bay, Lan Ha Bay sits directly south of Ha Long and wraps around the eastern edge of Cat Ba Island. While Ha Long Bay welcomes hundreds of tourist boats daily, Lan Ha Bay maintains strict vessel limits — meaning quieter anchorage points, cleaner emerald water for swimming right off the boat, and unspoiled lagoons ideal for kayaking.'
      },
      {
        h2: '2. Faster, Smoother Transfer from Hanoi Old Quarter',
        p: 'Thanks to the modern Hanoi–Hai Phong 5B Expressway, reaching the harbor for Lan Ha Bay takes only around 2.5 hours from Hanoi Old Quarter. Daiichi Travel operates its own VIP Limousine and express coach fleet with direct door-to-door pickup from Hanoi Old Quarter hotels straight to the port — eliminating awkward transfers and third-party delays.',
        image: 'assets/blog/daiichi-limousine-vip-interior.png'
      },
      {
        h2: '3. What Makes a 5-Star Cruise on Daiichi Luxury Cruise Different',
        p: 'Designed specifically for comfort-focused international guests, Daiichi Luxury Cruise features spacious Indochine-style suites with private ocean-view balconies, a signature panoramic Glass Skywalk on the sundeck, a four-season outdoor Jacuzzi, and curated excursions to Dark & Bright Cave, Ba Trai Dao sandy coves, and Viet Hai eco-village on Cat Ba Island.',
        image: 'assets/blog/daiichi-luxury-glass-skywalk-2026.jpg'
      },
      {
        h2: '4. Quick Verdict: Which Bay Fits Your Travel Style?',
        p: '• Choose Ha Long Bay if you specifically want to tick off iconic landmarks like Sung Sot Cave or Titop Island and do not mind busier waters.\n• Choose Lan Ha Bay if you value tranquility, kayaking in hidden lagoons, swimming off quiet beaches, and waking up to peaceful karst views from your private balcony.'
      }
    ],
    faqs: [
      {
        q: 'Is Lan Ha Bay as scenic as Ha Long Bay?',
        a: 'Yes! Lan Ha Bay shares the exact same geological limestone karst formations (over 300 islands and islets) as Ha Long Bay, with the added advantage of calmer waters, cleaner coves, and far fewer boats.'
      },
      {
        q: 'How do I get from Hanoi to Lan Ha Bay for an overnight cruise?',
        a: 'Daiichi Travel provides direct daily VIP Limousine and express bus transfers from Hanoi Old Quarter hotels directly to Cat Ba / Lan Ha Bay boarding pier in approximately 2.5 hours.'
      },
      {
        q: 'Are meals and kayaking included on Daiichi Luxury Cruise?',
        a: 'Yes. All overnight cruises include full-board gourmet meals, entrance and sightseeing fees, kayaking or bamboo boat excursions, cooking demonstrations, Tai Chi morning sessions, and English-speaking onboard concierge service.'
      }
    ]
  },
  {
    slug: 'daiichi-luxury-cruise-glass-skywalk-lan-ha-bay-guide',
    region: 'Lan Ha',
    regionLabel: 'Daiichi Luxury 5★ · Ship Tour',
    sourceBadge: '🌍 Ship Spotlight · English',
    image: 'assets/blog/daiichi-luxury-glass-skywalk-2026.jpg',
    readingTime: '5 min read',
    title: {
      en: 'Inside Daiichi Luxury Cruise: Lan Ha Bay Glass Skywalk, Private Balcony Suites & Sundeck Jacuzzi',
      vi: 'Khám Phá Du Thuyền 5★ Daiichi Luxury: Cầu Kính Vô Cực & Suite Ban Công Riêng'
    },
    excerpt: {
      en: 'Step aboard Daiichi Luxury Cruise in Lan Ha Bay. Explore our Indochine balcony suites, panoramic Glass Skywalk, four-season Jacuzzi, sunset deck lounge, and personalized 5-star Vietnamese hospitality.',
      vi: 'Trải nghiệm không gian du thuyền 5 sao Daiichi Luxury trên vịnh Lan Hạ với cầu kính toàn cảnh, phòng suite ban công riêng và bể sục 4 mùa.'
    },
    keywords: [
      'Daiichi Luxury Cruise',
      'Lan Ha Bay glass skywalk cruise',
      '5 star cruise Lan Ha Bay',
      'private balcony cabin Lan Ha Bay',
      'luxury cruise Cat Ba Vietnam'
    ],
    sections: [
      {
        h2: '1. The Signature Glass Skywalk Over Emerald Waters',
        p: 'One of the most photographed features in Lan Ha Bay, the panoramic Glass Skywalk aboard Daiichi Luxury Cruise extends above the bow, giving guests unobstructed 360-degree views of towering limestone karsts and emerald waters — especially breathtaking during golden hour at sunset and misty sunrise mornings.'
      },
      {
        h2: '2. Private Balcony Suites Crafted in Warm Indochine Elegance',
        p: 'Every cabin aboard Daiichi Luxury Cruise is designed as a private sanctuary with floor-to-ceiling glass doors opening onto your own ocean-view balcony. From Junior and Senior Suites to spacious Connecting Family Suites and Honeymoon Suites with panoramic bathtubs, guests wake up directly facing the bay.',
        image: 'assets/blog/daiichi-luxury-indochine-suite-2026.jpg'
      },
      {
        h2: '3. Fine Dining, Sunset Canapés & Four-Season Jacuzzi',
        p: 'After kayaking through tranquil caves or swimming in secluded coves, unwind in the four-season sundeck Jacuzzi before enjoying sunset happy hour and a freshly prepared multi-course dinner featuring fresh local seafood alongside tailored vegetarian, vegan, or gluten-free menus upon request.'
      }
    ],
    faqs: [
      {
        q: 'Do all cabins on Daiichi Luxury Cruise have private balconies?',
        a: 'Yes, every suite category aboard Daiichi Luxury Cruise features a private ocean-view balcony and floor-to-ceiling panoramic windows.'
      },
      {
        q: 'Can dietary requirements like vegetarian, vegan, or halal-friendly meals be arranged?',
        a: 'Absolutely. Simply inform our reservation team via WhatsApp (+84 961 004 709) or when booking directly, and our onboard chefs will prepare dedicated menus for every meal.'
      }
    ]
  },
  {
    slug: 'hanoi-to-lan-ha-bay-cat-ba-transfer-guide',
    region: 'Cat Ba',
    regionLabel: 'Hanoi ⇄ Cat Ba · Transfer Guide',
    sourceBadge: '🌍 Transfer Guide · English',
    image: 'assets/blog/daiichi-limousine-solati-exterior.png',
    readingTime: '5 min read',
    title: {
      en: 'How to Get from Hanoi Old Quarter to Lan Ha Bay & Cat Ba Island in 2.5 Hours',
      vi: 'Hướng Dẫn Di Chuyển Từ Phố Cổ Hà Nội Đi Vịnh Lan Hạ & Cát Bà Trong 2,5 Giờ'
    },
    excerpt: {
      en: 'Everything international travelers need to know about traveling from Hanoi to Lan Ha Bay and Cat Ba Island: expressway route, VIP Limousine pickup, speedboat crossing, and luggage tips.',
      vi: 'Hướng dẫn chi tiết cách di chuyển từ Phố Cổ Hà Nội đi Vịnh Lan Hạ và đảo Cát Bà nhanh chóng bằng xe Limousine cao tốc.'
    },
    keywords: [
      'Hanoi to Lan Ha Bay transfer',
      'Hanoi to Cat Ba Island limousine',
      'how to get to Lan Ha Bay from Hanoi',
      'Daiichi Travel bus Hanoi Cat Ba',
      'Cat Ba port transfer'
    ],
    sections: [
      {
        h2: '1. The Fastest Route: Hanoi – Hai Phong 5B Expressway',
        p: 'Traveling from Hanoi to Lan Ha Bay used to take over 4 hours on old national roads. Today, the modern 5B Expressway cuts road travel time dramatically — bringing you from Hanoi Old Quarter to the Cat Ba ferry/speedboat terminal in roughly 2 hours, followed by a quick 15–20 minute crossing onto the island.'
      },
      {
        h2: '2. Door-to-Door VIP Limousine vs. Express Coach',
        p: 'Daiichi Travel operates both spacious Express Tourist Buses and luxury VIP Limousines with reclining leather captain seats, USB charging ports, Wi-Fi, and complimentary bottled water. Our drivers pick up directly from hotels in Hanoi Old Quarter (Hoan Kiem District) and coordinate seamlessly with cruise boarding times.',
        image: 'assets/blog/daiichi-limousine-vip-interior.png'
      },
      {
        h2: '3. Seamless Connections to Ninh Binh (Tam Coc & Trang An)',
        p: 'Planning to visit Ninh Binh right after your Lan Ha Bay cruise? You do not need to backtrack to Hanoi. Daiichi Travel runs direct daily buses and private transfers connecting Cat Ba / Lan Ha Bay straight to Tam Coc and Ninh Binh — saving half a day of travel.'
      }
    ],
    faqs: [
      {
        q: 'Does Daiichi Travel pick up directly from Hanoi Old Quarter hotels?',
        a: 'Yes! Morning cruise transfers pick up directly from hotels located in Hanoi Old Quarter (Hoan Kiem District) or at our central Hanoi office.'
      },
      {
        q: 'Can I travel directly from Lan Ha Bay to Ninh Binh after disembarking?',
        a: 'Yes. We offer daily direct coach and private car transfers from Cat Ba / Lan Ha Bay to Tam Coc and Ninh Binh right after cruise check-out.'
      }
    ]
  },
  {
    slug: 'best-time-to-visit-lan-ha-bay-cat-ba-weather-guide',
    region: 'Lan Ha',
    regionLabel: 'Lan Ha Bay · Seasonal Guide',
    sourceBadge: '🌍 Weather & Seasons · English',
    image: 'assets/blog/daiichi-luxury-sailing-karst-2026.jpg',
    readingTime: '6 min read',
    title: {
      en: 'Best Time to Visit Lan Ha Bay & Cat Ba Island: Month-by-Month Weather & Cruise Guide',
      vi: 'Thời Điểm Đẹp Nhất Đi Du Thuyền Vịnh Lan Hạ & Đảo Cát Bà Theo Từng Tháng'
    },
    excerpt: {
      en: 'Planning a Lan Ha Bay overnight cruise? Discover what each season looks like in Northern Vietnam — from crisp autumn skies and mild winter cruises to sunny summer swimming and kayaking.',
      vi: 'Cẩm nang thời tiết Vịnh Lan Hạ và Cát Bà 4 mùa giúp du khách quốc tế chọn thời điểm lý tưởng nhất để đi du thuyền.'
    },
    keywords: [
      'best time to visit Lan Ha Bay',
      'Lan Ha Bay weather by month',
      'Cat Ba Island climate guide',
      'Vietnam cruise seasons',
      'Lan Ha Bay winter cruise'
    ],
    sections: [
      {
        h2: '1. Autumn (September – November): Clear Skies & Golden Sunsets',
        p: 'Widely considered the sweet spot for Northern Vietnam, autumn brings warm daytime temperatures (24–29°C), low humidity, calm seas, and dramatic golden sunsets over the limestone karsts. Water temperatures remain ideal for swimming and kayaking.'
      },
      {
        h2: '2. Winter & Festive Season (December – February): Atmospheric & Cozy',
        p: 'Cooler temperatures (15–22°C) and occasional morning mist create a mystical ink-painting atmosphere across Lan Ha Bay. It is peak season for European, Australian, and American travelers escaping winter — perfect for relaxing in a warm Jacuzzi, enjoying hot Vietnamese cuisine, and celebrating Christmas or New Year onboard.'
      },
      {
        h2: '3. Spring (March – May): Blooming Nature & Pleasant Breeze',
        p: 'Spring delivers mild weather (20–28°C), lush green hills on Cat Ba Island, and comfortable conditions for cycling through Viet Hai Village and hiking Cat Ba National Park.'
      },
      {
        h2: '4. Summer (June – August): Bright Turquoise Water & Beach Days',
        p: 'Summer offers bright blue skies, warmest water temperatures for swimming at Ba Trai Dao beaches, and spectacular starry nights. Occasional brief tropical showers refresh the air quickly without disrupting sheltered bay itineraries.'
      }
    ],
    faqs: [
      {
        q: 'Can you still enjoy a Lan Ha Bay cruise in December or January?',
        a: 'Yes! December and January are among the most popular months for international visitors. Bring a light jacket for evenings on the sundeck, while daytime kayaking and sightseeing remain very comfortable.'
      },
      {
        q: 'What happens if there is bad weather on my cruise date?',
        a: 'Port authorities monitor marine weather closely. In the rare event of a storm warning, Daiichi Cruise communicates immediately and assists with free rescheduling or alternative arrangements.'
      }
    ]
  },
  {
    slug: 'lan-ha-bay-2d1n-vs-3d2n-cruise-itinerary-comparison',
    region: 'Lan Ha',
    regionLabel: 'Lan Ha Bay · Itinerary Guide',
    sourceBadge: '🌍 Itinerary Planner · English',
    image: 'assets/blog/vinh-lan-ha-cat-ba.jpg',
    readingTime: '5 min read',
    title: {
      en: '2 Days 1 Night vs. 3 Days 2 Nights in Lan Ha Bay: Which Cruise Itinerary Fits Your Trip?',
      vi: 'Nên Chọn Du Thuyền Vịnh Lan Hạ 2N1Đ Hay 3N2Đ? Gợi Ý Lịch Trình Cho Khách Quốc Tế'
    },
    excerpt: {
      en: 'Not sure whether to book a 1-night or 2-night cruise in Lan Ha Bay? Compare daily schedules, kayaking spots, Viet Hai Village cycling, and relaxation time to choose the right length.',
      vi: 'So sánh lịch trình du thuyền Vịnh Lan Hạ 2 ngày 1 đêm và 3 ngày 2 đêm để chọn hành trình phù hợp nhất.'
    },
    keywords: [
      'Lan Ha Bay 2 days 1 night itinerary',
      'Lan Ha Bay 3 days 2 nights cruise',
      'how many nights in Lan Ha Bay',
      'Viet Hai village cycling cruise',
      'Daiichi Cruise itinerary'
    ],
    sections: [
      {
        h2: '1. The 2 Days 1 Night Classic: Ideal for Tight Vietnam Schedules',
        p: 'If you are covering Hanoi, Ninh Binh, Hoi An, and Ho Chi Minh City in 10–14 days, the 2D1N itinerary captures every essential highlight: boarding at midday, sailing past hundreds of limestone islets, afternoon swimming and kayaking in emerald coves, sunset happy hour, a Vietnamese cooking class, overnight anchoring in a quiet bay, morning Tai Chi, and bamboo boating through Dark & Bright Cave before returning to Hanoi by mid-afternoon.'
      },
      {
        h2: '2. The 3 Days 2 Nights Deep Exploration: Unhurried Luxury',
        p: 'With a full extra day in the bay, 3D2N guests venture deeper into the Cat Ba UNESCO Biosphere Reserve — cycling or taking an electric buggy through forested trails to the peaceful Viet Hai ethnic village, swimming at secluded Ba Trai Dao sandy beaches, and enjoying unhurried afternoons reading on your private balcony without rushing to pack.',
        image: 'assets/blog/vuon-quoc-gia-cat-ba-viet-hai.jpg'
      },
      {
        h2: '3. Our Honest Recommendation',
        p: 'Choose 2D1N if this is your first fast-paced trip across Vietnam. Choose 3D2N if you are on a honeymoon, traveling with family, or want at least one full slow day immersed in nature with zero transit.'
      }
    ],
    faqs: [
      {
        q: 'What time do cruises depart and return to Hanoi?',
        a: 'Transfers depart Hanoi Old Quarter around 08:30–09:00 AM, board the cruise around 12:00 PM, disembark around 10:30–11:00 AM on the final day, and return to Hanoi around 02:30–03:00 PM.'
      },
      {
        q: 'Is Viet Hai Village included in the 3D2N itinerary?',
        a: 'Yes! Day 2 of our 3D2N itinerary is dedicated to exploring Viet Hai Village by bicycle or electric car alongside secluded kayaking and beach stops.'
      }
    ]
  },
  {
    slug: 'kayaking-dark-and-bright-cave-lan-ha-bay-guide',
    region: 'Lan Ha',
    regionLabel: 'Lan Ha Bay · Activities',
    sourceBadge: '🌍 Outdoor Activities · English',
    image: 'assets/blog/bai-tam-vinh-lan-ha-cat-ba.jpg',
    readingTime: '5 min read',
    title: {
      en: 'Kayaking & Bamboo Boating in Lan Ha Bay: Dark & Bright Cave, Ba Trai Dao & Hidden Lagoons',
      vi: 'Trải Nghiệm Chèo Kayak & Thuyền Nan Hang Sáng Tối, Bãi Tắm Ba Trái Đào Vịnh Lan Hạ'
    },
    excerpt: {
      en: 'Discover the best water activities on a Lan Ha Bay overnight cruise — from paddling through limestone archways at Dark & Bright Cave to swimming at Ba Trai Dao sandy beaches.',
      vi: 'Khám phá những điểm chèo kayak và tắm biển đẹp nhất trên Vịnh Lan Hạ dành cho du khách yêu thiên nhiên.'
    },
    keywords: [
      'kayaking Lan Ha Bay',
      'Dark and Bright Cave Lan Ha Bay',
      'Ba Trai Dao beach Cat Ba',
      'bamboo boat Lan Ha Bay',
      'Lan Ha Bay water activities'
    ],
    sections: [
      {
        h2: '1. Dark & Bright Cave (Hang Sang Toi): A Hidden Limestone Amphitheater',
        p: 'Glide beneath a natural sea-level stone archway into a tranquil circular lagoon completely encircled by vertical jungle-draped cliffs. Guests can either paddle a double kayak themselves or sit back on a traditional bamboo boat rowed by friendly local fishermen.'
      },
      {
        h2: '2. Ba Trai Dao (Three Peaches) & Secluded Sandy Coves',
        p: 'Unlike Ha Long Bay where few natural beaches allow swimming, Lan Ha Bay boasts dozens of small crescent-shaped white-sand coves tucked between limestone towers. At low tide, Ba Trai Dao reveals crystal-clear shallows ideal for swimming and floating directly from the tender.'
      },
      {
        h2: '3. Beginner-Friendly Safety & Gear Included',
        p: 'Never kayaked before? No problem. Lan Ha Bay waters are naturally sheltered by hundreds of islands, keeping currents gentle. Life jackets, dry bags, towels, and safety escort tenders are always provided by the Daiichi Cruise crew.'
      }
    ],
    faqs: [
      {
        q: 'Do I need prior kayaking experience for Lan Ha Bay?',
        a: 'Not at all. The lagoons are calm and sheltered, and you can also choose a locally rowed bamboo boat at Dark & Bright Cave if you prefer to relax and take photos.'
      },
      {
        q: 'Are kayaks and life jackets free on Daiichi Cruise?',
        a: 'Yes, kayaking, bamboo boat rides, life jackets, and fresh beach towels are all included in your overnight cruise package.'
      }
    ]
  },
  {
    slug: 'family-friendly-5-star-cruise-lan-ha-bay-with-kids',
    region: 'Lan Ha',
    regionLabel: 'Lan Ha Bay · Family Travel',
    sourceBadge: '🌍 Family Guide · English',
    image: 'assets/blog/daiichi-luxury-indochine-suite-2026.jpg',
    readingTime: '5 min read',
    title: {
      en: 'Lan Ha Bay Family Cruise Guide: Traveling with Kids & Multi-Generational Groups',
      vi: 'Kinh Nghiệm Đi Du Thuyền Vịnh Lan Hạ 5★ Cho Gia Đình Có Trẻ Nhỏ & Người Lớn Tuổi'
    },
    excerpt: {
      en: 'How to plan a stress-free Lan Ha Bay overnight cruise with children or grandparents: connecting suites, kid-friendly menus, safe kayaking, and relaxing onboard spaces.',
      vi: 'Bí quyết chọn phòng thông nhau, thực đơn và hoạt động an toàn khi đi du thuyền Vịnh Lan Hạ cùng gia đình đa thế hệ.'
    },
    keywords: [
      'Lan Ha Bay family cruise',
      'Vietnam overnight cruise with kids',
      'connecting cabins Lan Ha Bay',
      'family friendly cruise Cat Ba',
      'Daiichi Luxury Cruise family suite'
    ],
    sections: [
      {
        h2: '1. Spacious Connecting Suites & Triple Cabins',
        p: 'Traveling with children or extended family is effortless when everyone stays close together. Daiichi Luxury Cruise offers dedicated Connecting Suites with an internal door as well as generous suites accommodating extra beds or baby cots upon request.'
      },
      {
        h2: '2. Activities Every Generation Loves',
        p: 'Kids love kayaking with parents, rolling fresh Vietnamese spring rolls during the afternoon cooking class, and trying squid fishing from the deck after dinner — while grandparents can enjoy the bamboo boat ride, morning Tai Chi, and panoramic views from the shaded lounge or private balcony.'
      },
      {
        h2: '3. Flexible Kid-Friendly Dining & Safety First',
        p: 'Our onboard kitchen happily prepares non-spicy Vietnamese dishes, pasta, fries, fresh fruit, and custom child portions alongside the full gourmet menu. High railings, child-sized life jackets, and attentive English-speaking staff ensure peace of mind throughout the voyage.'
      }
    ],
    faqs: [
      {
        q: 'Are baby cots and child life jackets available onboard?',
        a: 'Yes! Please let our team know your children’s ages when booking so we can prepare baby cots, extra beds, and properly fitted child life jackets before you board.'
      },
      {
        q: 'Can we book connecting cabins for a family of 4 or 5?',
        a: 'Yes, Daiichi Luxury Cruise offers connecting balcony suites specifically designed for families traveling together.'
      }
    ]
  },
  {
    slug: 'vegetarian-vegan-halal-dining-lan-ha-bay-cruise',
    region: 'Lan Ha',
    regionLabel: 'Lan Ha Bay · Culinary Guide',
    sourceBadge: '🌍 Culinary & Dietary · English',
    image: 'assets/blog/daiichi-luxury-honeymoon-suite-2026.jpg',
    readingTime: '4 min read',
    title: {
      en: 'Vegetarian, Vegan & Halal-Friendly Fine Dining on a 5-Star Lan Ha Bay Overnight Cruise',
      vi: 'Ẩm Thực Chay, Thuần Chay & Halal Trên Du Thuyền 5★ Vịnh Lan Hạ'
    },
    excerpt: {
      en: 'Worried about special diets on a Vietnam bay cruise? Learn how Daiichi Luxury Cruise chefs craft fresh vegetarian, vegan, gluten-free, and halal-friendly multi-course meals at sea.',
      vi: 'Tìm hiểu cách đầu bếp du thuyền 5★ Daiichi Luxury chuẩn bị thực đơn chay, thuần chay và Halal tinh tế giữa vịnh Lan Hạ.'
    },
    keywords: [
      'vegan Lan Ha Bay cruise',
      'vegetarian cruise Vietnam',
      'halal friendly Lan Ha Bay cruise',
      'gluten free Ha Long Lan Ha cruise',
      'Daiichi Luxury Cruise dining'
    ],
    sections: [
      {
        h2: '1. Freshly Prepared — Never an Afterthought',
        p: 'Vietnamese cuisine naturally celebrates fresh herbs, tropical fruits, crispy tofu, mushrooms, and aromatic broths. On Daiichi Luxury Cruise, vegetarian, vegan, pescatarian, gluten-free, and pork-free/halal-friendly guests receive dedicated multi-course menus crafted fresh onboard rather than simple side salads.'
      },
      {
        h2: '2. Allergies & Custom Requests Handled Before Boarding',
        p: 'Because our ships stock fresh ingredients every morning before departure, letting us know your dietary preferences at least 24 hours in advance allows our chef to source specialty ingredients and label every dish clearly at lunch, dinner, and breakfast.'
      },
      {
        h2: '3. Inclusive Vietnamese Cooking Class for Everyone',
        p: 'Even our sunset Vietnamese spring roll cooking class on the sundeck can be tailored with 100% plant-based fillings and vegan dipping sauce so every traveler participates together.'
      }
    ],
    faqs: [
      {
        q: 'How far in advance should I request vegetarian, vegan, or halal-friendly meals?',
        a: 'Ideally at the time of booking or at least 24 hours before embarkation via email (sales@daiichicruise.vn) or WhatsApp (+84 961 004 709).'
      }
    ]
  },
  {
    slug: 'cat-ba-island-viet-hai-village-cycling-national-park',
    region: 'Cat Ba',
    regionLabel: 'Cat Ba Island · Eco Guide',
    sourceBadge: '🌍 Eco-Tourism · English',
    image: 'assets/blog/vuon-quoc-gia-cat-ba-viet-hai.jpg',
    readingTime: '5 min read',
    title: {
      en: 'Exploring Viet Hai Village & Cat Ba National Park: Eco-Cycling & UNESCO Biosphere Highlights',
      vi: 'Đạp Xe Làng Cổ Việt Hải & Vườn Quốc Gia Cát Bà: Điểm Nhấn Khu Dự Trữ Sinh Quyển UNESCO'
    },
    excerpt: {
      en: 'Step off the boat and into a hidden valley inside Cat Ba National Park. Discover why cycling to Viet Hai Village is the favorite excursion for international travelers on Lan Ha Bay cruises.',
      vi: 'Khám phá thung lũng xanh yên bình tại Làng cổ Việt Hải trong Vườn Quốc gia Cát Bà — trải nghiệm được du khách quốc tế yêu thích nhất.'
    },
    keywords: [
      'Viet Hai village Cat Ba',
      'Cat Ba National Park cycling',
      'UNESCO Biosphere Cat Ba',
      'Lan Ha Bay eco tour',
      'things to do Cat Ba Island'
    ],
    sections: [
      {
        h2: '1. A Hidden Valley Surrounded by Jungle & Karst Peaks',
        p: 'Tucked deep inside Cat Ba National Park and accessible mainly by boat across Lan Ha Bay, Viet Hai is a century-old farming village of fewer than 100 households. No noisy highways reach this valley — just birdsong, butterflies, rice paddies, and shaded mountain trails.'
      },
      {
        h2: '2. Scenic 5 km Cycling or Relaxed Electric Buggy Ride',
        p: 'From Viet Hai pier, wind along a paved rainforest path through a short mountain tunnel directly into the village. Guests can pedal at their own pace on provided bicycles or ride comfortably in an open-air electric car — making the excursion accessible for all fitness levels.'
      },
      {
        h2: '3. Local Culture, Natural Fish Foot Massage & Farm-to-Table Hospitality',
        p: 'Meet local residents, sample homemade herbal tea, and dip your feet into a cool mountain stream for a natural fish massage before cruising back into the open bay for sunset.'
      }
    ],
    faqs: [
      {
        q: 'Is an electric car available if I prefer not to cycle in Viet Hai Village?',
        a: 'Yes! Both bicycles and open-air electric buggies are available at Viet Hai pier so guests of all ages can enjoy the valley comfortably.'
      }
    ]
  },
  {
    slug: 'honeymoon-romantic-overnight-cruise-lan-ha-bay',
    region: 'Lan Ha',
    regionLabel: 'Lan Ha Bay · Romance & Honeymoon',
    sourceBadge: '🌍 Honeymoon Guide · English',
    image: 'assets/blog/daiichi-luxury-honeymoon-suite-2026.jpg',
    readingTime: '5 min read',
    title: {
      en: 'Romantic Honeymoon & Anniversary Cruise in Lan Ha Bay: Private Balconies & Sunset Views',
      vi: 'Trăng Mật & Kỷ Niệm Lãng Mạn Trên Du Thuyền 5★ Vịnh Lan Hạ'
    },
    excerpt: {
      en: 'Celebrate your honeymoon, anniversary, or proposal in Northern Vietnam. Discover complimentary cabin romance setups, private balcony dining, and sunset cocktails aboard Daiichi Luxury Cruise.',
      vi: 'Gợi ý kỳ nghỉ trăng mật và kỷ niệm ngày cưới lãng mạn trên du thuyền 5★ Vịnh Lan Hạ với phòng Honeymoon Suite và hoàng hôn tuyệt đẹp.'
    },
    keywords: [
      'Lan Ha Bay honeymoon cruise',
      'romantic cruise Vietnam',
      'anniversary cruise Ha Long Lan Ha',
      'honeymoon suite Daiichi Luxury Cruise',
      'couples getaway Northern Vietnam'
    ],
    sections: [
      {
        h2: '1. Wake Up to Misty Karsts from a Panoramic Bathtub',
        p: 'Few travel memories rival waking up in a private Honeymoon or Executive Suite surrounded by calm emerald water and dramatic limestone silhouettes. Enjoy morning coffee on your private balcony before the rest of the bay stirs.'
      },
      {
        h2: '2. Complimentary Honeymoon & Anniversary Touches',
        p: 'Celebrating a wedding, honeymoon, birthday, or anniversary? Notify our concierge when booking directly and our onboard crew will prepare romantic rose-petal cabin styling and a celebratory cake at dinner.'
      },
      {
        h2: '3. Golden Hour on the Glass Skywalk & Starlit Deck',
        p: 'Toast the sunset with craft cocktails on the sundeck, capture unforgettable couple photos on the Glass Skywalk, and soak under the stars in our warm Jacuzzi.'
      }
    ],
    faqs: [
      {
        q: 'Can Daiichi Cruise arrange a surprise birthday cake or honeymoon cabin decoration?',
        a: 'Yes! Simply share your celebration details with us via WhatsApp (+84 961 004 709) or email before departure and our crew will arrange it with pleasure.'
      }
    ]
  },
  {
    slug: 'hanoi-ninh-binh-lan-ha-bay-classic-northern-vietnam-route',
    region: 'Ninh Binh',
    regionLabel: 'Hanoi · Ninh Binh · Lan Ha Bay',
    sourceBadge: '🌍 Multi-Stop Route · English',
    image: 'assets/blog/ninh-binh-trang-an.jpg',
    readingTime: '6 min read',
    title: {
      en: 'The Classic Northern Vietnam Route: Connecting Hanoi, Ninh Binh & Lan Ha Bay Effortlessly',
      vi: 'Cung Đường Vàng Miền Bắc Cho Khách Quốc Tế: Hà Nội – Ninh Bình – Vịnh Lan Hạ'
    },
    excerpt: {
      en: 'How to link Hanoi Old Quarter, Ninh Binh (Trang An & Tam Coc), and a 5-star Lan Ha Bay overnight cruise in 5–6 days without wasting hours backtracking.',
      vi: 'Lịch trình kết nối Hà Nội – Ninh Bình (Tràng An, Tam Cốc) – Vịnh Lan Hạ liền mạch, không cần quay ngược về Hà Nội.'
    },
    keywords: [
      'Hanoi Ninh Binh Lan Ha Bay itinerary',
      'Ninh Binh to Lan Ha Bay direct transfer',
      'Northern Vietnam 5 day itinerary',
      'Tam Coc to Cat Ba Island bus',
      'Vietnam golden triangle north'
    ],
    sections: [
      {
        h2: '1. Why Pair Ninh Binh ("Ha Long Bay on Land") with Lan Ha Bay?',
        p: 'Ninh Binh’s emerald river valleys in Trang An and Tam Coc complement Lan Ha Bay’s ocean karsts like two chapters of the same masterpiece. Together with Hanoi’s historic Old Quarter, they form Northern Vietnam’s most rewarding 5-to-6-day travel loop.'
      },
      {
        h2: '2. The Smartest Order: Hanoi → Ninh Binh → Lan Ha Bay → Hanoi (or Reverse)',
        p: 'Instead of returning to Hanoi between destinations, travel directly between Ninh Binh and Cat Ba / Lan Ha Bay using Daiichi Travel’s daily express coaches or private car transfers (~3.5–4 hours door-to-door). You save half a day and avoid Hanoi rush-hour traffic twice.',
        image: 'assets/blog/ninh-binh-tam-coc-hang-mua.jpg'
      },
      {
        h2: '3. Suggested 5-Day Pacing for International Visitors',
        p: '• Days 1–2: Hanoi Old Quarter food walk, Hoan Kiem Lake & Train Street.\n• Day 3: Morning transfer to Ninh Binh — Trang An boat ride & Mua Cave viewpoint sunset.\n• Days 4–5: Direct morning transfer from Ninh Binh to Lan Ha Bay for your 2D1N 5★ Daiichi Luxury Cruise, returning smoothly to Hanoi or Noi Bai Airport.'
      }
    ],
    faqs: [
      {
        q: 'Can I go directly from Ninh Binh to board Daiichi Luxury Cruise on the same morning?',
        a: 'Yes! Our early morning direct transfer from Tam Coc / Ninh Binh arrives at Cat Ba / Lan Ha Bay in time for midday cruise embarkation.'
      }
    ]
  },
  {
    slug: 'what-to-pack-for-lan-ha-bay-overnight-cruise-checklist',
    region: 'Lan Ha',
    regionLabel: 'Lan Ha Bay · Packing Tips',
    sourceBadge: '🌍 First-Timer Tips · English',
    image: 'assets/blog/daiichi-luxury-cruise-lan-ha-2026.jpg',
    readingTime: '4 min read',
    title: {
      en: 'What to Pack for a Lan Ha Bay Overnight Cruise: Essential Checklist & First-Timer Tips',
      vi: 'Cần Chuẩn Bị Gì Khi Đi Du Thuyền Ngủ Đêm Vịnh Lan Hạ? Checklist Cho Khách Quốc Tế'
    },
    excerpt: {
      en: 'A practical packing checklist for your Lan Ha Bay overnight cruise: passport rules, footwear for caves and kayaking, swimwear, evening attire, and luggage storage tips in Hanoi.',
      vi: 'Danh sách đồ dùng cần mang khi đi du thuyền ngủ đêm vịnh Lan Hạ: hộ chiếu, trang phục, đồ bơi và mẹo gửi hành lý.'
    },
    keywords: [
      'what to pack for Lan Ha Bay cruise',
      'Vietnam overnight cruise packing list',
      'Ha Long Lan Ha cruise passport requirement',
      'cruise dress code Vietnam',
      'Lan Ha Bay first time tips'
    ],
    sections: [
      {
        h2: '1. Mandatory Document: Original Passport & Valid Visa',
        p: 'Vietnamese maritime authorities require overnight cruise registration for every passenger. Please bring your original passport (or send a clear photo of your passport & Vietnam visa/entry stamp in advance to our reservation team for smooth express check-in).'
      },
      {
        h2: '2. Clothing & Footwear for Day & Evening',
        p: '• Daytime: Lightweight breathable clothing, swimsuit, sunglasses, reef-safe sunscreen, hat, and water shoes or secure sandals for kayaking and beach stops.\n• Evening: Smart-casual resort wear for dinner and sunset cocktails, plus a light sweater or windbreaker from November through March when bay breezes cool down after dark.'
      },
      {
        h2: '3. Smart Luggage Tip for Hanoi Travelers',
        p: 'While our VIP Limousines and cruise cabins comfortably fit standard suitcases, many travelers returning to the same Hanoi hotel pack a light overnight duffel and leave large luggage safely at their hotel reception.'
      }
    ],
    faqs: [
      {
        q: 'Is there Wi-Fi and power outlets in cabins on Daiichi Luxury Cruise?',
        a: 'Yes! Cabins feature universal power outlets and Wi-Fi is available in common areas (note that mobile signal can naturally fluctuate among tall limestone islands).'
      },
      {
        q: 'Do I need cash onboard the cruise?',
        a: 'Meals and scheduled excursions are included, while drinks or spa services can be settled at check-out by card or cash (VND/USD).'
      }
    ]
  }
];

async function run() {
  const today = new Date().toISOString().split('T')[0];

  let existingPosts = [];
  if (fs.existsSync(BLOG_JS_FILE)) {
    try {
      const raw = fs.readFileSync(BLOG_JS_FILE, 'utf8');
      const match = raw.match(/window\.DT_BLOG_POSTS\s*=\s*(\[[\s\S]*?\]);/);
      if (match) existingPosts = JSON.parse(match[1]);
    } catch (e) {
      console.warn('Rebuilding blog_posts.js from TOPIC_BANK.');
    }
  }

  // Ensure all foundational TOPIC_BANK posts are up-to-date
  const baseDates = ['2026-10-22', '2026-10-23', '2026-10-24', '2026-10-25', '2026-10-26', '2026-10-27'];
  for (let i = 0; i < TOPIC_BANK.length; i++) {
    const t = TOPIC_BANK[i];
    const idx = existingPosts.findIndex((p) => p.slug === t.slug);
    if (idx === -1) {
      existingPosts.push({
        id: 'blog-' + (i + 1),
        date: baseDates[i] || today,
        ...t
      });
    } else {
      existingPosts[idx] = {
        ...existingPosts[idx],
        ...t
      };
    }
  }

  // If called with --daily flag, hunt today's hottest Northern Vietnam tourism event (Vietnamese) & download a fresh real photo from the web
  const isDailyCron = process.argv.includes('--daily');
  const isDailyEnCron = process.argv.includes('--daily-en');
  if (isDailyCron && !existingPosts.some((p) => p.date === today && p.lang !== 'en' && (p.isAutoDaily || p.isLiveNorthernEvent))) {
    const hotEvent = await fetchNorthernVietnamHotEvent(existingPosts);
    if (hotEvent) {
      const slug = `${slugify(hotEvent.headline).slice(0, 62)}-${today}`;
      const freshPhoto = await downloadFreshNorthernTravelPhoto(hotEvent.wikiQuery, slug, existingPosts);
      const likes = 310 + (existingPosts.length * 19) % 140;
      const views = 1850 + (existingPosts.length * 73) % 920;

      const newPost = {
        id: 'blog-event-' + Date.now().toString().slice(-6),
        slug,
        date: today,
        isAutoDaily: false,
        isLiveNorthernEvent: true,
        region: hotEvent.region,
        regionLabel: hotEvent.regionLabel,
        sourceBadge: `🔥 Sự Kiện Du Lịch Miền Bắc · ${hotEvent.source}`,
        image: freshPhoto,
        initialLikes: likes,
        initialViews: views,
        readingTime: '4 phút đọc',
        title: {
          vi: `🔥 Tin Nóng Du Lịch Miền Bắc (${today}): ${hotEvent.headline}`,
          en: `🔥 Northern Vietnam Travel Spotlight (${today}): ${hotEvent.headline}`,
          ja: `🔥 ベトナム北部・最新観光ニュース (${today}): ${hotEvent.headline}`,
          ko: `🔥 베트남 북부 최신 여행 소식 (${today}): ${hotEvent.headline}`,
          zh: `🔥 越南北部旅游热点速递 (${today}): ${hotEvent.headline}`,
          fr: `🔥 Actualité Tourisme Nord-Vietnam (${today}) : ${hotEvent.headline}`
        },
        excerpt: {
          vi: `✨ Cập nhật từ ${hotEvent.source}: "${hotEvent.headline}". Khám phá ngay điểm nhấn nổi bật của sự kiện du lịch miền Bắc hôm nay cùng gợi ý lịch trình kết hợp nghỉ dưỡng Du thuyền 5★ Vịnh Lan Hạ & xe Limousine Daiichi Travel thuận tiện nhất.`,
          en: `✨ Highlighted by ${hotEvent.source}: "${hotEvent.headline}". Discover today's top Northern Vietnam travel update and how to seamlessly pair it with a 5-star Lan Ha Bay overnight cruise aboard Daiichi Luxury Cruise.`,
          ja: `✨ ${hotEvent.source} 発の最新トレンド。ベトナム北部の旬の観光情報と、ハノイ発ダイイチ・ラグジュアリークルーズを組み合わせたおすすめ旅プランをご紹介。`,
          ko: `✨ ${hotEvent.source} 최신 베트남 북부 여행 소식과 5성급 란하베이 다이이치 크루즈 연계 일정을 확인해 보세요.`,
          zh: `✨ 来自 ${hotEvent.source} 的越南北部最新旅游动态，以及衔接兰哈湾五星级Daiichi豪华游轮的实用行程建议。`,
          fr: `✨ Actualité relayée par ${hotEvent.source} : découvrez le temps fort touristique du Nord-Vietnam et nos conseils pour l'associer à une croisière 5★ en baie de Lan Ha.`
        },
        keywords: [
          hotEvent.regionLabel,
          'sự kiện du lịch miền Bắc',
          'du lịch Việt Nam 2026 2027',
          'Vịnh Lan Hạ',
          'Cát Bà',
          'Daiichi Luxury Cruise'
        ],
        sections: [
          {
            h2: `1. Tiêu điểm du lịch miền Bắc hôm nay (${today})`,
            p: `Theo ghi nhận mới nhất từ ${hotEvent.source}, sự kiện "${hotEvent.headline}" đang thu hút sự quan tâm đặc biệt của cộng đồng yêu xê dịch trong nước và quốc tế. Các hoạt động văn hóa, lễ hội và tuyến điểm du lịch miền Bắc mùa cuối năm 2026 – đầu 2027 đang sôi động hơn bao giờ hết, mang đến nhiều trải nghiệm mới mẻ cho cả gia đình, nhóm bạn và du khách quốc tế.`
          },
          {
            h2: '2. Gợi ý lịch trình kết hợp cực thuận tiện từ Hà Nội',
            p: '• Từ Phố Cổ Hà Nội, bạn có thể dễ dàng kết hợp tham dự các sự kiện, lễ hội đặc sắc tại miền Bắc (Hà Nội, Ninh Bình, Hạ Long, Hải Phòng, Sa Pa, Hà Giang) cùng kỳ nghỉ dưỡng 2N1Đ hoặc 3N2Đ trên Vịnh Lan Hạ – Cát Bà.\n• Xe Limousine & Bus cao tốc 5B của Daiichi Travel đưa đón tận nơi từ Phố Cổ Hà Nội ra thẳng Bến Sun World Đồng Bài chỉ trong ~2,5 giờ, giúp hành trình liền mạch và tiết kiệm tối đa thời gian.'
          },
          {
            h2: '3. Mẹo đặt dịch vụ sớm để có giá tốt nhất mùa lễ hội',
            p: 'Vào các dịp lễ hội cuối tuần và cao điểm Giáng sinh – Năm mới, lượng phòng ban công riêng và ghế Limousine thường hết rất nhanh. Du khách nên đặt trước trực tiếp tại daiichicruise.vn hoặc liên hệ Hotline 1900 9070 / WhatsApp +84 96 100 47 09 để giữ hạng phòng đẹp nhất cùng ưu đãi giá gốc từ chủ tàu.'
          }
        ],
        faqs: [
          {
            q: 'Có thể kết hợp tham quan các điểm miền Bắc với du thuyền Vịnh Lan Hạ trong cùng 1 chuyến đi không?',
            a: 'Hoàn toàn được! Hệ thống xe kết nối Hà Nội ⇄ Ninh Bình ⇄ Hải Phòng ⇄ Cát Bà của Daiichi Travel chạy nhiều chuyến mỗi ngày giúp bạn dễ dàng ghép lịch trình liên tuyến cực kỳ linh hoạt.'
          }
        ]
      };

      existingPosts.unshift(newPost);
      console.log(`Published live Northern Vietnam event: "${hotEvent.headline}" (${hotEvent.source})`);
    }
  }

  // If called with --daily-en flag, publish 1 high-intent English SEO guide per day for international travelers
  if (isDailyEnCron && !existingPosts.some((p) => p.date === today && p.lang === 'en')) {
    const existingSlugs = new Set(existingPosts.map((p) => p.slug));
    const nextEnTopic = EN_INTERNATIONAL_TOPICS.find((t) => !existingSlugs.has(t.slug));
    if (nextEnTopic) {
      const likes = 265 + ((existingPosts.length * 23) % 130);
      const views = 1640 + ((existingPosts.length * 83) % 880);
      const newEnPost = {
        id: 'blog-en-' + Date.now().toString().slice(-6),
        date: today,
        lang: 'en',
        isAutoDaily: false,
        isInternationalEn: true,
        initialLikes: likes,
        initialViews: views,
        ...nextEnTopic
      };
      existingPosts.unshift(newEnPost);
      console.log(`Published English international SEO guide: "${nextEnTopic.title.en}" (${nextEnTopic.slug})`);
    } else {
      // After all curated EN guides are live, fetch a fresh English Vietnam travel spotlight via Google News EN RSS
      try {
        const enRssUrl = 'https://news.google.com/rss/search?q=' + encodeURIComponent('Ha Long Bay OR Lan Ha Bay OR Cat Ba OR Ninh Binh OR Hanoi travel Vietnam') + '&hl=en-US&gl=US&ceid=US:en';
        const res = await fetch(enRssUrl, {
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; DaiichiSEOBot/2.0)' },
          signal: AbortSignal.timeout(12000)
        });
        if (res.ok) {
          const xml = await res.text();
          const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
          for (const m of items.slice(0, 10)) {
            const rawTitle = (m[1].match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
            const cleanTitle = rawTitle.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
            if (!cleanTitle || cleanTitle.length < 20) continue;
            const low = cleanTitle.toLowerCase();
            if (NEGATIVE_KEYWORDS.some((kw) => low.includes(kw))) continue;
            const parts = cleanTitle.split(' - ');
            const source = parts.length > 1 ? parts.pop().trim() : 'International Travel News';
            const headline = parts.join(' - ').trim();
            const slug = `en-${slugify(headline).slice(0, 58)}-${today}`;
            if (existingSlugs.has(slug)) continue;
            const photo = await downloadFreshNorthernTravelPhoto('Lan Ha Bay Cat Ba Vietnam cruise', slug, existingPosts);
            existingPosts.unshift({
              id: 'blog-en-' + Date.now().toString().slice(-6),
              slug,
              date: today,
              lang: 'en',
              isAutoDaily: false,
              isInternationalEn: true,
              region: 'Lan Ha',
              regionLabel: 'Northern Vietnam · Global Travel News',
              sourceBadge: `🌍 International Travel Spotlight · ${source}`,
              image: photo,
              initialLikes: 240 + ((existingPosts.length * 17) % 110),
              initialViews: 1480 + ((existingPosts.length * 67) % 740),
              readingTime: '4 min read',
              title: {
                en: `Northern Vietnam Travel Update (${today}): ${headline}`,
                vi: `Tin Du Lịch Quốc Tế Miền Bắc (${today}): ${headline}`
              },
              excerpt: {
                en: `Featured by ${source}: "${headline}". Explore what international travelers are discovering across Hanoi, Ninh Binh, Cat Ba Island, and 5-star Lan Ha Bay overnight cruises.`,
                vi: `Tổng hợp từ ${source}: "${headline}". Gợi ý kết hợp du thuyền 5★ Vịnh Lan Hạ cho du khách quốc tế.`
              },
              keywords: ['Northern Vietnam travel', 'Lan Ha Bay cruise', 'Cat Ba Island', 'Daiichi Luxury Cruise', 'Vietnam 2026 travel guide'],
              sections: [
                {
                  h2: `1. Today's Northern Vietnam Travel Highlight (${today})`,
                  p: `As reported by ${source}, "${headline}" is capturing attention among travelers planning a Northern Vietnam itinerary. Combining Hanoi's heritage streets with an overnight voyage through the emerald limestone karsts of Lan Ha Bay remains one of Southeast Asia's most memorable experiences.`
                },
                {
                  h2: '2. Seamless Connection to 5-Star Lan Ha Bay Cruises',
                  p: 'Daiichi Travel operates direct daily VIP Limousines from Hanoi Old Quarter and Ninh Binh straight to Cat Ba / Lan Ha Bay boarding pier in approximately 2.5 hours. Book directly with the cruise operator for private balcony suites, kayaking at Dark & Bright Cave, and 24/7 English concierge assistance.'
                }
              ],
              faqs: [
                {
                  q: 'How can international travelers book Daiichi Luxury Cruise directly?',
                  a: 'You can reserve directly online at daiichitravel.com or message our 24/7 English concierge on WhatsApp (+84 961 004 709) for instant cabin availability and Hanoi transfer coordination.'
                }
              ]
            });
            console.log(`Published live English travel spotlight: "${headline}" (${source})`);
            break;
          }
        }
      } catch (err) {
        console.warn('EN RSS fallback skipped:', err.message);
      }
    }
  }

  // Sort newest first
  existingPosts.sort((a, b) => String(b.date).localeCompare(String(a.date)));

  // Refresh all auto-daily posts so no two adjacent cards share the same robotic [Tâm Điểm Du Lịch] prefix, identical excerpt, or identical 284 likes / 1560 views
  let autoCounter = 0;
  existingPosts = existingPosts.map((post) => {
    if (!post.isAutoDaily) return post;
    const tpl = TRENDING_TEMPLATES.find((t) => post.slug.startsWith(slugify(t.place))) || TRENDING_TEMPLATES[autoCounter % TRENDING_TEMPLATES.length];
    const style = EDITORIAL_STYLES[autoCounter % EDITORIAL_STYLES.length];
    const rawBadge = String(post.sourceBadge || '');
    const cleanSource = rawBadge.includes('·') ? rawBadge.split('·').pop().trim() : (tpl.defaultSource || 'International Travel Media');
    const quotedMatch = String((post.excerpt && post.excerpt.vi) || '').match(/"([^"]{12,140})"/);
    const headline = quotedMatch ? quotedMatch[1] : tpl.focusEn;

    const updatedExcerpt = style.buildExcerpt(tpl.place, tpl.focusVi, tpl.focusEn, cleanSource, headline);
    const likes = style.likesBase + ((autoCounter * 17) % 63);
    const views = style.viewsBase + ((autoCounter * 89) % 540);
    autoCounter++;

    return {
      ...post,
      sourceBadge: `${style.badgeIcon} ${style.badgePrefix} · ${cleanSource}`,
      initialLikes: likes,
      initialViews: views,
      readingTime: style.readTime,
      title: style.buildTitle(tpl.place),
      excerpt: updatedExcerpt,
      sections: [
        {
          h2: `1. ${style.badgeIcon} Góc nhìn thực tế & Sức hút của ${tpl.place}`,
          p: `${updatedExcerpt.vi} Khác với những lời quảng cáo chung chung, điều khiến du khách thực sự hài lòng khi đến đây là cảnh quan thiên nhiên nguyên bản, không khí biển đảo trong lành và các hoạt động trải nghiệm trực tiếp như chèo thuyền kayak, tắm biển giữa vịnh hay ngồi thuyền nan xuyên hang nước.`
        },
        ...(post.sections ? post.sections.slice(1) : [])
      ]
    };
  });

function buildBlogHubHtml(allPosts) {
  const enPosts = allPosts.filter((p) => p.lang === 'en');
  const viPosts = allPosts.filter((p) => p.lang !== 'en');
  const renderCard = (p) => {
    const isEn = p.lang === 'en';
    const title = isEn ? (p.title.en || p.title.vi) : p.title.vi;
    const excerpt = isEn ? (p.excerpt.en || p.excerpt.vi) : p.excerpt.vi;
    return `      <a class="card" href="/seo/blog/${p.slug}">
        <div class="card-meta"><span class="pill">${isEn ? 'EN' : 'VI'}</span><span>${p.regionLabel || 'Lan Ha Bay'}</span><span>📅 ${p.date || ''}</span></div>
        <h3>${title}</h3>
        <p>${String(excerpt || '').slice(0, 150)}${String(excerpt || '').length > 150 ? '…' : ''}</p>
      </a>`;
  };
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Daiichi Cruise Travel Guide & Lan Ha Bay Blog',
    url: 'https://daiichicruise.vn/seo/blog',
    publisher: { '@type': 'Organization', name: 'Daiichi Cruise & Daiichi Travel', url: 'https://daiichicruise.vn' }
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Lan Ha Bay &amp; Northern Vietnam Travel Guide (${allPosts.length} Articles) | Daiichi Cruise</title>
<meta name="description" content="Official bilingual travel guide (English &amp; Vietnamese) for 5-star Lan Ha Bay overnight cruises, Cat Ba Island, Ha Long Bay, Ninh Binh, and Hanoi VIP Limousine transfers by Daiichi Cruise." />
<link rel="canonical" href="https://daiichicruise.vn/seo/blog" />
<meta property="og:type" content="website" />
<meta property="og:title" content="Lan Ha Bay &amp; Northern Vietnam Travel Guide | Daiichi Cruise" />
<meta property="og:url" content="https://daiichicruise.vn/seo/blog" />
<meta property="og:image" content="https://daiichicruise.vn/assets/blog/daiichi-luxury-cruise-lan-ha-2026.jpg" />
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>
  :root{--navy:#0A192F;--gold:#D4A648;--ink:#1E293B;--ink2:#475569;--line:#E2E8F0;--ivory:#FAF8F4}
  *{box-sizing:border-box}
  body{margin:0;font-family:'Plus Jakarta Sans','Be Vietnam Pro',system-ui,sans-serif;color:var(--ink);background:var(--ivory);line-height:1.6}
  header{background:var(--navy);color:#fff;padding:16px 24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-bottom:1px solid rgba(212,166,72,.3)}
  header a.brand{color:var(--gold);text-decoration:none;font-weight:800;letter-spacing:.08em;font-size:16px}
  main{max-width:1120px;margin:0 auto;padding:36px 20px 72px}
  h1{color:var(--navy);font-size:clamp(26px,4vw,38px);margin:0 0 10px}
  h2{color:var(--navy);font-size:22px;margin:34px 0 14px;padding-bottom:8px;border-bottom:2px solid rgba(212,166,72,.35)}
  .sub{color:var(--ink2);font-size:15.5px;max-width:760px;margin:0 0 24px}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
  .card{display:block;background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px;text-decoration:none;color:var(--ink);transition:border-color .2s,transform .2s}
  .card:hover{border-color:var(--gold);transform:translateY(-2px)}
  .card-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;color:var(--ink2);margin-bottom:8px}
  .pill{background:rgba(212,166,72,.2);color:#92400E;font-weight:800;padding:2px 8px;border-radius:12px;font-size:11px}
  .card h3{margin:0 0 8px;font-size:16px;line-height:1.38;color:var(--navy)}
  .card p{margin:0;font-size:13.5px;color:var(--ink2)}
  .quick-nav{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 24px}
  .qbtn{display:inline-block;background:#fff;border:1px solid var(--line);padding:8px 14px;border-radius:999px;font-size:13px;font-weight:700;color:var(--navy);text-decoration:none}
  .qbtn.gold{background:var(--navy);color:var(--gold);border-color:var(--navy)}
</style>
</head>
<body>
<header>
  <a class="brand" href="/">⚓ DAIICHI CRUISE · LAN HA BAY</a>
  <div style="display:flex;gap:16px;align-items:center;font-size:13px">
    <a href="/" style="color:#fff;text-decoration:none;font-weight:600">Home</a>
    <a href="/en/lan-ha-overnight-cruise" style="color:#fff;text-decoration:none;font-weight:600">5★ Overnight Cruise</a>
    <a href="/boc-tham-trung-thuong" style="color:#fde047;text-decoration:none;font-weight:800">🎁 Weekly Lucky Draw</a>
  </div>
</header>
<main>
  <h1>Lan Ha Bay, Cat Ba &amp; Northern Vietnam Travel Guides</h1>
  <p class="sub">Complete curated collection of ${allPosts.length} bilingual travel guides, cruise reviews, transfer tips, and daily Northern Vietnam updates published directly by Daiichi Cruise &amp; Daiichi Travel.</p>
  <div class="quick-nav">
    <a class="qbtn gold" href="/seo/blog/lich-chay-va-bang-gia-ve-pha-dong-bai-cai-vieng-2027-chinh-thuc">📢 Lịch &amp; Giá Phà Đồng Bài 2027</a>
    <a class="qbtn" href="/seo/blog/huong-dan-di-chuyen-ha-noi-ben-sun-world-dong-bai-di-daiichi-cruise-2026">🚢 Đường Ra Cảng Sun World Đồng Bài</a>
    <a class="qbtn" href="#english-guides">🌍 English International Guides (${enPosts.length})</a>
    <a class="qbtn" href="#vietnamese-guides">🇻🇳 Cẩm Nang Tiếng Việt (${viPosts.length})</a>
    <a class="qbtn" href="/en/lan-ha-overnight-cruise">⚓ 5★ Lan Ha Bay Overnight Cruise</a>
    <a class="qbtn" href="/vi/du-thuyen-ngu-dem-lan-ha">🚢 Du Thuyền Ngủ Đêm Vịnh Lan Hạ</a>
    <a class="qbtn" href="/boc-tham-trung-thuong">🎁 Free 5★ Cabin Lucky Draw</a>
  </div>

  <h2 id="english-guides">🌍 English Guides for International Travelers (${enPosts.length})</h2>
  <div class="grid">
${enPosts.map(renderCard).join('\n')}
  </div>

  <h2 id="vietnamese-guides">🇻🇳 Cẩm Nang Du Lịch Miền Bắc &amp; Vịnh Lan Hạ (${viPosts.length})</h2>
  <div class="grid">
${viPosts.map(renderCard).join('\n')}
  </div>
</main>
</body>
</html>`;
}

  // Write static HTML pages for every post (with 6 related internal links per article)
  for (const post of existingPosts) {
    const htmlPath = path.join(BLOG_DIR, `${post.slug}.html`);
    fs.writeFileSync(htmlPath, buildHtmlPage(post, existingPosts), 'utf8');
  }

  // Write static crawlable Blog Hub at seo/blog/index.html (/seo/blog) so Googlebot reaches every post in 1 click
  fs.writeFileSync(path.join(BLOG_DIR, 'index.html'), buildBlogHubHtml(existingPosts), 'utf8');

  // Write shared/blog_posts.js
  const jsContent = `/* ============================================================
   DAIICHI CRUISE — AUTO-GENERATED SEO BLOG POSTS STORE
   Updated automatically by scripts/auto_daily_seo_blog.mjs
   ============================================================ */
window.DT_BLOG_POSTS = ${JSON.stringify(existingPosts, null, 2)};
`;
  fs.writeFileSync(BLOG_JS_FILE, jsContent, 'utf8');

  // Update sitemap.xml with clean blog URLs (no .html extension since Vercel cleanUrls=true)
  if (fs.existsSync(SITEMAP_FILE)) {
    let sitemap = fs.readFileSync(SITEMAP_FILE, 'utf8');
    // Normalize any legacy .html blog URLs in sitemap.xml
    sitemap = sitemap.replace(/(<loc>https:\/\/daiichicruise\.vn\/seo\/blog\/[^<]+?)\.html(<\/loc>)/g, '$1$2');
    const hubLoc = 'https://daiichicruise.vn/seo/blog';
    if (!sitemap.includes(`<loc>${hubLoc}</loc>`)) {
      sitemap = sitemap.replace(
        '</urlset>',
        `  <url>\n    <loc>${hubLoc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.9</priority>\n  </url>\n</urlset>`
      );
    }
    for (const post of existingPosts) {
      const loc = `https://daiichicruise.vn/seo/blog/${post.slug}`;
      const isDongBai = String(post.slug || '').includes('dong-bai');
      const prio = isDongBai ? '0.95' : '0.8';
      const freq = isDongBai ? 'daily' : 'weekly';
      if (!sitemap.includes(`<loc>${loc}</loc>`)) {
        const entry = `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${post.date}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n  </url>\n</urlset>`;
        sitemap = sitemap.replace('</urlset>', entry);
      } else if (isDongBai) {
        const esc = loc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        sitemap = sitemap.replace(
          new RegExp(`<loc>${esc}</loc>\\s*<lastmod>[^<]*</lastmod>\\s*<changefreq>[^<]*</changefreq>\\s*<priority>[^<]*</priority>`),
          `<loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.95</priority>`
        );
      }
    }
    fs.writeFileSync(SITEMAP_FILE, sitemap, 'utf8');
  }

  console.log(`Generated ${existingPosts.length} live-trending SEO blog posts in seo/blog/*.html and shared/blog_posts.js.`);
}

run();
