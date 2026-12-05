import { Destination, ExperienceItem, EventItem, ArticleStory, RangerStation, GearItem, ItineraryDay, StoreProduct } from '../types';

export const DESTINATIONS: Destination[] = [
  // Pillar 1: Di Sản Văn Hóa & Lịch Sử
  {
    id: 'co-do-hue',
    name: 'Quần Thể Cố Đô Huế',
    subtitle: 'Thừa Thiên Huế • Sông Hương',
    region: 'Trung',
    category: 'heritage',
    conservationStatus: 'Di sản Thế giới UNESCO',
    badge: 'UNESCO 1993',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuAwwiDTV47hPqr0NsnhdORDFJEnw9yMHvyOjyDr8NMs76Uv8-j4UOT30hqCYvfFXYcrdnmqj4w8X9f0JVnZ8Jwc9CpXYRAHXK-0fxMQ3r3ME-givjDjZaIMw209JsCk0aMTzLF1sCL7lYayTZJT7vtlcp_Op7hUq5AlBtzH_KBXTv0l2ex1AAg46NrO9-UpJOjiegPg_TtDK8jACpnE8qNnxC7x6GFk9lqhxle_8m6NR7YQ77G104UftjgGOjBLRUiA',
    rating: 4.97,
    reviewCount: 1420,
    description: 'Kinh đô hoàng triều phong kiến cuối cùng của Việt Nam với Hoàng Thành nguy nga, lăng tẩm các vị vua hài hòa tuyệt mỹ cùng non xanh núi Ngự và dòng sông Hương thơ mộng.',
    season: 'Th1 - Th4',
    difficulty: 'Cấp 1 / Thư thái',
    difficultyLevel: 1,
    duration: '2 - 3 Ngày',
    elevation: '15m',
    coordinates: {
      lat: 16.4698,
      lng: 107.5798,
      display: '16.4698° B, 107.5798° Đ'
    },
    features: ['Đại Nội Hoàng Cung', 'Lăng Khải Định & Tự Đức', 'Nhã Nhạc Cung Đình', 'Chùa Thiên Mụ', 'Ẩm Thực Cung Đình'],
    approximateCost: '1.850.000 ₫'
  },
  {
    id: 'pho-co-hoi-an',
    name: 'Đô Thị Cổ Hội An',
    subtitle: 'Quảng Nam • Hạ Lưu Thu Bồn',
    region: 'Trung',
    category: 'heritage',
    conservationStatus: 'Di sản Thế giới UNESCO',
    badge: 'UNESCO 1999',
    image: 'https://lh3.googleusercontent.com/aida/AEtjO1WVMugBLNplzOTIqM_c4VRO2AABZ7PidhYOLKlX-0MhAvRU6s6iKR9AieDqB5f4R8V1Sxa0hkIKxK1iLLR0TlzZiU8Zq8WFfdKUzTAGck6cK57Y3UKrdX225SH_6zJ8XNh7r5I8GKBbOOXGkEvtMFzyRdVD0AMsy0qygtQjuTL4Diguj8zLfJAlxuRrflH_LwUNqgg_dJ26-ENFqtgmfoFSpzhXefzIvORgBYIj6bFJIiLu0fBWxcQMwQ',
    rating: 4.95,
    reviewCount: 2310,
    description: 'Thương cảng quốc tế thế kỷ 16-17 được bảo tồn gần như nguyên vẹn với hơn 1.000 ngôi nhà gỗ tường vàng rêu phong, Chùa Cầu trăm tuổi và hoa đăng lung linh đêm rằm.',
    season: 'Th2 - Th7',
    difficulty: 'Cấp 1 / Đi bộ dạo',
    difficultyLevel: 1,
    duration: '2 Ngày 1 Đêm',
    elevation: '5m',
    coordinates: {
      lat: 15.8801,
      lng: 108.3380,
      display: '15.8801° B, 108.3380° Đ'
    },
    features: ['Chùa Cầu Cổ Kính', 'Hội Quán Phúc Kiến', 'Thả Hoa Đăng Sông Hoài', 'Làng Gốm Thanh Hà', 'Cao Lầu Phố Cổ'],
    approximateCost: '1.450.000 ₫'
  },
  {
    id: 'thanh-dia-my-son',
    name: 'Thánh Địa Mỹ Sơn',
    subtitle: 'Duy Xuyên • Quảng Nam',
    region: 'Trung',
    category: 'heritage',
    conservationStatus: 'Di sản Thế giới UNESCO',
    badge: 'UNESCO 1999',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlieQxk7VisJeVEp1kmWj5QS4hdV6ZddZ9Vs6dusFXKOaNAiqQFnDd3zRiHkUibdc_6UlvY-2IYDFqLoUV1RaiMFoQWtUGxpH4ifja_PEQ0-vsZIv9RX4rNNkQ8A-0sKSea0uwPk1rHhWrfud_TfdfT8TJ27n-w-pTP3E0h1ENuHKOzsXk2WkiLKZ073JmeK3LNuv8P3ZeiIlIyMdmdu6RtHML1ySzwbdEEMFszJcH7YWQFkUAMzv3jjABxkdNOSnBJQ',
    rating: 4.91,
    reviewCount: 980,
    description: 'Khu đền tháp Ấn Độ giáo cổ xưa ẩn mình trong thung lũng Hòn Đền, kiệt tác kiến trúc gạch nung kết dính không mạch vữa kéo dài từ thế kỷ 4 đến 13 của vương quốc Champa.',
    season: 'Th2 - Th8',
    difficulty: 'Cấp 1 / Khảo cứu',
    difficultyLevel: 1,
    duration: '1 Ngày Khảo cứu',
    elevation: '85m',
    coordinates: {
      lat: 15.7981,
      lng: 108.1245,
      display: '15.7981° B, 108.1245° Đ'
    },
    features: ['Tháp Chăm Gạch Nung', 'Bí Ẩn Mài Chập', 'Thung Lũng Núi Chúa', 'Điệu Múa Apsara', 'Bảo Tàng Điêu Khắc'],
    approximateCost: '750.000 ₫'
  },
  {
    id: 'hoang-thanh-thang-long',
    name: 'Hoàng Thành Thăng Long',
    subtitle: 'Ba Đình • Thủ Đô Hà Nội',
    region: 'Bắc',
    category: 'heritage',
    conservationStatus: 'Di sản Thế giới UNESCO',
    badge: 'UNESCO 2010',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAA-yXR77jLTHgakDXuFXXzBpZ_SA0y2XU-95wTY7CFEyVI2CiPl4QWToVFhIBCw7SmRsIitIDiXgE4gG_orszgRrsZz2fjF2URI4o4HP9mvyhEMhyN6cvOoiI7_ld9SwKXtYIufN0VEWOnzFJYEug2YKLAaRdVYUzYa-b3LWhGyjJylyCJaZ4ulXyLjmx6O55SXZ5sTcl-5AO0mi4AO-wdaH3q4IcAARQiXqmuZjAcujJA6SM-OoysYaVTqJ4Yr5U92A',
    rating: 4.93,
    reviewCount: 1840,
    description: 'Trung tâm quyền lực chính trị liên tục suốt 13 thế kỷ từ thời Lý - Trần - Lê - Nguyễn, chứng tích khảo cổ dưới lòng đất minh chứng nền văn minh Đại Việt rực rỡ.',
    season: 'Th9 - Th4',
    difficulty: 'Cấp 1 / Tham quan',
    difficultyLevel: 1,
    duration: '1 Ngày',
    elevation: '12m',
    coordinates: {
      lat: 21.0366,
      lng: 105.8398,
      display: '21.0366° B, 105.8398° Đ'
    },
    features: ['Cột Cờ Hà Nội', 'Cửa Đoan Môn', 'Điện Kính Thiên', 'Khu Khảo Cổ 18 Hoàng Diệu', 'Hầm Chỉ Huy Tác Chiến'],
    approximateCost: '450.000 ₫'
  },

  // Pillar 2: Đại Ngàn & Núi Non Hùng Vĩ
  {
    id: 'fansipan',
    name: 'Đại Đỉnh Fansipan',
    subtitle: 'Dãy Hoàng Liên Sơn • Sa Pa',
    region: 'Bắc',
    category: 'mountain',
    conservationStatus: 'Vườn Quốc Gia & Vườn Di Sản ASEAN',
    badge: '3.143m Nóc Nhà Đông Dương',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEFargSxD072aLssh8a1d06fF0QCe0B0tCqtCYgQxI0B7Rt7dsYY0HCA684MgeduQvMGsJUV_oY9KlAoCVZiP-iai57C39kCRDcTscLAqnwRTWFA5olgahPBOXJo8p3kf0tvHtJomo-AlwoJgMMqM56i5VjpwX0qlWISoyNHW7OqsrEFofUiB1z9w1817S0qbWtAn2IQc0rga9_DP9Veu9p-UVAFkanav0T_4EAjCxVsoKpqaaq3xX5F65vdg6omRXOQ',
    rating: 4.96,
    reviewCount: 3120,
    description: 'Đỉnh núi cao nhất ba nước Đông Dương, nơi hội tụ khí thiêng sông núi giữa biển mây cuồn cuộn, rừng đỗ quyên ngàn năm và quần thể kiến trúc tâm linh giữa tầng trời.',
    season: 'Th10 - Th4',
    difficulty: 'Cấp 4 / Trekking nâng cao',
    difficultyLevel: 4,
    duration: '2 Ngày 1 Đêm',
    elevation: '3.143m',
    coordinates: {
      lat: 22.3033,
      lng: 103.7753,
      display: '22.3033° B, 103.7753° Đ'
    },
    features: ['Cột Mốc 3.143m', 'Biển Mây Đại Ngàn', 'Rừng Đỗ Quyên Cổ', 'Tuyến Leo Trạm Tôn', 'Đại Tượng Phật Đồng'],
    approximateCost: '3.450.000 ₫'
  },
  {
    id: 'dong-van-ma-pi-leng',
    name: 'Đồng Văn & Đèo Mã Pí Lèng',
    subtitle: 'Hà Giang • Dãy Đá Vôi Bắc Bộ',
    region: 'Bắc',
    category: 'mountain',
    conservationStatus: 'Công Viên Địa Chất Toàn Cầu UNESCO',
    badge: 'Đệ Nhất Hùng Quan',
    image: 'https://lh3.googleusercontent.com/aida/AEtjO1VbwjTyjsNJ-jJPIMncuFrIeO0-u6M8TeYfZFJDr0ySzWuNVrEkNXu92UGAmrpxGsYGfP13MxRnwapAO-Kj0c1vkwKpvaPDVoAA_sZSB2cIxpGyMhrkScsdzk8FPanUC5HQB6L_Kp5apVunHk7En_U6lq4YwcWJLlji0xkG9rZU-tcv96UMvfDNe7J6YOVkgm4d1dQG2pd5uYDcTyfH24VHqfNggoByeSQrND1TL-fIWMnnR-NIKikuGts',
    rating: 4.98,
    reviewCount: 2890,
    description: 'Kỳ quan địa chất toàn cầu với rừng đá tai mèo xám xịt nghìn năm, cung đèo Mã Pí Lèng hiểm trở soi bóng xuống hẻm Tu Sản và dòng sông Nho Quế màu ngọc bích.',
    season: 'Th9 - Th12',
    difficulty: 'Cấp 3 / Vừa phải',
    difficultyLevel: 3,
    duration: '3 Ngày 2 Đêm',
    elevation: '1.600m',
    coordinates: {
      lat: 23.2386,
      lng: 105.3614,
      display: '23.2386° B, 105.3614° Đ'
    },
    features: ['Hẻm Vực Tu Sản', 'Chèo Thuyền Nho Quế', 'Cột Cờ Lũng Cú', 'Dinh Thự Vua Mèo', 'Chợ Phiên Đồng Văn'],
    approximateCost: '2.850.000 ₫'
  },
  {
    id: 'phong-nha-ke-bang',
    name: 'Rừng Phong Nha - Kẻ Bàng',
    subtitle: 'Bố Trạch • Quảng Bình',
    region: 'Trung',
    category: 'mountain',
    conservationStatus: 'Di sản Thiên Nhiên Thế Giới UNESCO',
    badge: 'Di sản Kép UNESCO',
    image: 'https://lh3.googleusercontent.com/aida/AEtjO1WTJRXy70cjMvZbrbf-4DP8wwQPb6Pqq3zeBf9brQN9CQTXwr_mlopcEP2dUQzwgDbKaPlYGKa49_KGk2ObcWfYh9kDbfvf4Iqpe3_8w07xm-byAyb7nX2RRmp311EkcZ5ZZk7VkeYKZSHtiKXNjtowGpS2TPbPOAYUYwtHUxxRsJ-ZjLhbJ3fKw8KVq1xef6GKcbIdIu5TrsRj3GvsroYsfNg4xgo1JwG2_GrLmIdOTPXmeKB1x0htCE4',
    rating: 4.99,
    reviewCount: 3450,
    description: 'Kinh đô hang động thế giới sở hữu khối đá vôi cổ nhất châu Á 400 triệu năm, thảm thực vật nguyên sinh và hệ thống sông ngầm Sơn Đoòng, Én, Tú Làn kỳ vĩ.',
    season: 'Th1 - Th8',
    difficulty: 'Cấp 5 / Thách thức',
    difficultyLevel: 5,
    duration: '3 - 4 Ngày',
    elevation: '450m',
    coordinates: {
      lat: 17.5855,
      lng: 106.2847,
      display: '17.5855° B, 106.2847° Đ'
    },
    features: ['Động Thiên Đường', 'Hệ Thống Sơn Đoòng', 'Sông Chày Hang Tối', 'Hố Sụt Nguyên Sinh', 'Bơi Hang Ngầm'],
    approximateCost: '5.890.000 ₫'
  },
  {
    id: 'bach-moc-luong-tu',
    name: 'Bạch Mộc Lương Tử (Kỳ Quan San)',
    subtitle: 'Bát Xát • Lào Cai - Lai Châu',
    region: 'Bắc',
    category: 'mountain',
    conservationStatus: 'Vùng Bảo Tồn Rừng Nguyên Sinh',
    badge: '3.046m Thiên Đường Săn Mây',
    image: 'https://lh3.googleusercontent.com/aida/AEtjO1UvEeSHcLHRgov3RqJP56OotSz4d6vNogAhoFjEWIeByPrmJHxcXjyqIfo_AGfiiq3nh2KiAtu_58gb9q_XA93lzYEcqjIx5EiQipIxLZSQ-JvJmZJflaAb2LdSYTUBdFrQY9ujdzFuBOUxF_lWWC864rUWsAvKuPxkQhUZ0usl8hkOBcdMK4VknN8vUns3Rq94021cOf81lI-f8o7MUynm5pc9ilqRHZLJgtCQ9ydOYnwjhRg4IPQAkQ',
    rating: 4.94,
    reviewCount: 1120,
    description: 'Đỉnh Kỳ Quan San huyền thoại nổi danh với bình minh Đồi Muối rực rỡ, sống núi đá sắc nhọn vươn mình qua tầng mây dày đặc quanh năm.',
    season: 'Th10 - Th4',
    difficulty: 'Cấp 4 / Nâng cao',
    difficultyLevel: 4,
    duration: '3 Ngày 2 Đêm',
    elevation: '3.046m',
    coordinates: {
      lat: 22.5058,
      lng: 103.5878,
      display: '22.5058° B, 103.5878° Đ'
    },
    features: ['Đồi Muối 2.100m', 'Cắm Trại Đêm Sao', 'Rừng Trúc Cổ Tích', 'Sống Lưng Đá', 'Bình Minh Mây Vàng'],
    approximateCost: '2.850.000 ₫'
  },

  // Pillar 3: Danh Thắng Biển Đảo Thuần Khiết
  {
    id: 'ha-long-cat-ba',
    name: 'Vịnh Hạ Long & Quần Đảo Cát Bà',
    subtitle: 'Quảng Ninh & Hải Phòng',
    region: 'Bắc',
    category: 'ocean',
    conservationStatus: 'Di sản Thiên Nhiên Thế Giới Liên Tỉnh UNESCO',
    badge: 'UNESCO Di Sản Kép',
    image: 'https://lh3.googleusercontent.com/aida/AEtjO1Un7Agcmnx7N67BcvcRCn45GaPittChY07XOiyslB0Fwv7UzQ__kujkutbfDUpss48g-CvbvLUirgHo3V87swHotvkUBi_Or-wbAnFmHPebRbMZmrLoyUfVKH6tH-P9g6DF1UY-bybDWv6uyvg5wv3BK_aMbvM1jVI9roU5iO-cTGiFi8Pjhb0hTEPm2U10qNt7AHwdNxXYSOlzUbrVXxcDRLQ0F-0Ut7nUbVAc5ysEL5MriFi1Xxk-RLw',
    rating: 4.98,
    reviewCount: 4200,
    description: 'Kỳ quan thiên nhiên thế giới liên tỉnh độc nhất vô nhị với hàng ngàn tháp đá vôi karst dựng đứng giữa làn nước xanh lục bảo, các hang luồn cổ xưa và rừng nguyên sinh Cát Bà.',
    season: 'Th3 - Th6, Th9 - Th11',
    difficulty: 'Cấp 2 / Thư thái',
    difficultyLevel: 2,
    duration: '2 - 3 Ngày',
    elevation: '0m',
    coordinates: {
      lat: 20.9101,
      lng: 107.1839,
      display: '20.9101° B, 107.1839° Đ'
    },
    features: ['Vịnh Lan Hạ Yên Bình', 'Chèo Kayak Hang Sáng Tối', 'Vườn QG Cát Bà', 'Làng Chài Cổ Cái Bèo', 'Du Thuyền Ngắm Hoàng Hôn'],
    approximateCost: '3.200.000 ₫'
  },
  {
    id: 'con-dao',
    name: 'Quần Đảo Côn Đảo Huyền Thoại',
    subtitle: 'Bà Rịa - Vũng Tàu • Biển Đông',
    region: 'Nam',
    category: 'ocean',
    conservationStatus: 'Vườn Quốc Gia Ramsar & Di Tích Quốc Gia Đặc Biệt',
    badge: 'Ramsar Biển Quốc Tế',
    image: 'https://lh3.googleusercontent.com/aida/AEtjO1WRGbVVVmee0GnnD57xfOyFDpOgDIDvHtfoiKXbc33adX3Lw0-JJtydc6lzbTKNV-H585VVD4qzpQP8FXXpJ6m-Pv1bx_iFs09sMorr9j_t_Fj9Ph8Vqu53i--bIcwbpYV4rsnFhyb8etJ_vDWwgEf5xDfccwbTxDj3_omOYKPouDeVmgj7i73YGX4tkM9wMZNByic6cmHlIAyLs09XiqbbschQ_hZA2Wy-Qb1arIUtqFvQpAUvYlnJQQ',
    rating: 4.97,
    reviewCount: 1650,
    description: 'Viên ngọc biển khơi kết hợp giữa trang sử anh hùng bất khuất và thềm lục địa bảo tồn rùa biển Vích đẻ trứng, bãi Đầm Trầu hoang sơ và rạn san hô nguyên vẹn.',
    season: 'Th3 - Th9',
    difficulty: 'Cấp 2 / Nghỉ dưỡng sinh thái',
    difficultyLevel: 2,
    duration: '3 Ngày 2 Đêm',
    elevation: '5m',
    coordinates: {
      lat: 8.6834,
      lng: 106.6074,
      display: '8.6834° B, 106.6074° Đ'
    },
    features: ['Hòn Bảy Cạnh Thả Rùa', 'Bãi Đầm Trầu', 'Nghĩa Trang Hàng Dương', 'Lặn Ngắm San Hô Cành', 'Rừng Nguyên Sinh Ông Đụng'],
    approximateCost: '4.650.000 ₫'
  },
  {
    id: 'phu-quy',
    name: 'Đảo Phú Quý - Biển Ngọc',
    subtitle: 'Bình Thuận • Tiền Tiêu Hải Đảo',
    region: 'Nam',
    category: 'ocean',
    conservationStatus: 'Khu Bảo Tồn Biển Tự Nhiên',
    badge: 'Trầm Tích Núi Lửa',
    image: 'https://lh3.googleusercontent.com/aida/AEtjO1UctDHcN29YAviziFwBNTRL-9P6pS1P8mHe_JUYrOtjY1Kqx4NgzbBlaZjPArvvNRt61uQ8bO-sOe6hg5QFVVndTpn6Kxaflfk5FffMA1MZ8DVK8XJmIfqPsgAbbz_ARiulB09eT45Xlgb1Km79HD2njKMhVQsWclbaWza2HC8LQQHdgAKFIc3rUDmVI7-49WxqqnNAWOgMya4xXwFzBKEYrSiAXepv4VifZ4B3mTUc3EAVq60D2IKvkw',
    rating: 4.92,
    reviewCount: 1240,
    description: 'Hòn đảo tiền tiêu với cột cờ chủ quyền thiêng liêng, hồ cá tự nhiên Làng Dương cùng những vách đá nham thạch đen tuyền dựng đứng đón sóng đại dương trong vắt.',
    season: 'Th3 - Th7',
    difficulty: 'Cấp 2 / Tự do khám phá',
    difficultyLevel: 2,
    duration: '3 Ngày 2 Đêm',
    elevation: '10m',
    coordinates: {
      lat: 10.5186,
      lng: 108.9486,
      display: '10.5186° B, 108.9486° Đ'
    },
    features: ['Núi Cao Cát Chùa Linh Sơn', 'Vịnh Triều Dương', 'Hồ Vô Cực Tự Nhiên', 'Dốc Phượt Ven Biển', 'Bè Hải Sản Tươi'],
    approximateCost: '2.450.000 ₫'
  },
  {
    id: 'vinh-hy-nui-chua',
    name: 'Vịnh Vĩnh Hy & Vườn QG Núi Chúa',
    subtitle: 'Ninh Hải • Ninh Thuận',
    region: 'Trung',
    category: 'ocean',
    conservationStatus: 'Khu Dự Trữ Sinh Quyển Thế Giới UNESCO',
    badge: 'Rừng Khô Hạn Ven Biển',
    image: 'https://lh3.googleusercontent.com/aida/AEtjO1U84IlHpMqtMUb12PPYnxXDfxXt_8YyD6SOq0b0daEJeRpqIxiS6PCiYPczTbulXrhEgJQCxLBtrnHpTJ12A4ER1FZyp6S6OVEt7cLeCwC_JtPBjOJ8HtYfUmZ0C1DBTOrI5p5YXAZFWI1x1H9qilZYA9gYg1VeF3qnrX68KOV3Nxinbrt2Hz9Wh1Bsi6COJYuXRM7oA7kcc0_TNyc5ezp_EBoFafKcwlw0kGGP6r3oCWmx2LYMa2P7wZg',
    rating: 4.94,
    reviewCount: 940,
    description: 'Vịnh biển êm đềm nằm nép mình bên hệ sinh thái rừng khô hạn độc đáo nhất Việt Nam, sở hữu rạn san hô cổ hàng nghìn năm và bãi Rái kỳ vĩ sóng vỗ ngập bờ.',
    season: 'Th3 - Th9',
    difficulty: 'Cấp 2 / Thư thái',
    difficultyLevel: 2,
    duration: '2 Ngày 1 Đêm',
    elevation: '20m',
    coordinates: {
      lat: 11.7202,
      lng: 109.1925,
      display: '11.7202° B, 109.1925° Đ'
    },
    features: ['Hang Rái Bãi San Hô Cổ', 'Tàu Đáy Kính Ngắm Rạn', 'Đoạn Đèo Ven Biển 702', 'Vườn Nho Thái An', 'Suối Lồ Ô'],
    approximateCost: '1.950.000 ₫'
  },

  // HIDDEN GEMS (Tọa Độ Bí Mật)
  {
    id: 'chieng-den',
    name: 'Rừng Rêu Cổ Cây Chiềng Đen',
    subtitle: 'Vùng Biên Giới Sơn La',
    region: 'Bắc',
    category: 'mountain',
    conservationStatus: 'Khu Bảo Tồn Nghiêm Ngặt Cấp 2',
    badge: 'Tối đa 10 người/tuần',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAo_nTT7sSID5HKekhmF0Yuuo0AJrlXFp6Di1iMh6SEshdFXaXUlooUhoB3N4G9IOgemsQeWJrrl1g2grNlSHAntk68UCHH0y63OYyzdC23_Do84Yj7aeXzkBNf_DNaXTAtmHfZCImPYEyia4ymq5ccAaOLq92rxJWUzupLcjMAkDBGMXWB1uYwUlgZitCtNBJb1vzQk80zxuiYHIR-txryKBQEGE8tUuT3jNw_FnQUSYGf6m__4j8V',
    rating: 4.98,
    reviewCount: 88,
    description: 'Hệ sinh thái thảm rêu ngậm nước cổ đại trên các thân sồi đá khổng lồ ở độ cao hơn 2.000m, quanh năm mờ ảo sương giăng. Giới hạn tối đa 10 người/tuần.',
    season: 'Th10 - Th4',
    difficulty: 'Cấp 4 / Cung 18km',
    difficultyLevel: 4,
    duration: '2 Ngày 1 Đêm',
    elevation: '2.050m',
    coordinates: {
      lat: 21.3541,
      lng: 103.8821,
      display: '21.3541° B, 103.8821° Đ'
    },
    features: ['Thảm Rêu Nguyên Thủy', 'Cây Sồi Cổ Thụ', 'Cắm Trại Không Dấu Vết', 'Người Dẫn Đường Bản Địa'],
    hiddenGem: true,
    permitRequired: true,
    permitNote: 'Cần giấy phép cấp 2 từ Hạt kiểm lâm biên phòng',
    approximateCost: '2.400.000 ₫'
  },
  {
    id: 'thac-ngam-tu-lan',
    name: 'Vực Thác Ngầm Hung Nhái',
    subtitle: 'Rừng Nguyên Sinh Tú Làn • Quảng Bình',
    region: 'Trung',
    category: 'mountain',
    conservationStatus: 'Vùng Bảo Vệ Tuyệt Đối',
    badge: 'Bơi hang kỹ thuật',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIivhwKF3Zcn8QI-NIrMyuX93Nosb_U6XPmzshQVPc8pfi9MI1-XCneOMx5os3G5Yveybwt8cI2YOBiE78DMGXEd7m3ua7Zuzlar0k3ad3fG61ErLXjAaWJR61pkZg5toWEmBMpg78OZ30xt8q6W1lBti-rvnw5cO_j12-MtPjKyYo0cEpvxJ2Q0SYDrkJ0kWcP-uatMXlriv2CV-lofMFr1mj7Q4dBQ6EQ5yAWIdBAQ7EK1lsrD3c',
    rating: 4.99,
    reviewCount: 65,
    description: 'Dòng thác đổ rền vang sâu 80 mét trong lòng khối núi karst cổ tích, chỉ tiếp cận bằng cách bơi ngửa ngược dòng nước ngầm lạnh 16°C và leo dây kỹ thuật.',
    season: 'Th2 - Th7',
    difficulty: 'Cấp 5 / Thách thức cao',
    difficultyLevel: 5,
    duration: '2 Ngày 1 Đêm',
    elevation: '180m',
    coordinates: {
      lat: 17.7612,
      lng: 106.0125,
      display: '17.7612° B, 106.0125° Đ'
    },
    features: ['Thác Ngầm 80m', 'Nước Lạnh 16°C', 'Bơi Hang Kỹ Thuật', 'Đu Dây Vực Karst'],
    hiddenGem: true,
    permitRequired: true,
    permitNote: 'Chỉ đi cùng đội ngũ chuyên gia chứng chỉ IRF',
    approximateCost: '4.800.000 ₫'
  },
  {
    id: 'hon-tranh-con-dao',
    name: 'Hòn Tranh & Rạn San Hô Bàn',
    subtitle: 'Vùng Ngoại Hải Côn Đảo',
    region: 'Nam',
    category: 'ocean',
    conservationStatus: 'Khu Bảo Tồn Biển Cấp 1',
    badge: 'Bảo tồn Rùa Biển',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCer-ai_aORZ9SE-RSGJ7vroWv3Jk9h7Ja1-BH-llstLiSzp9eQUAECjFm8jlesc3SVrcdeXgp7erfW1TDMIwvsaHPzFWhvBg3OuJshUbHCNxOIN0E-Vao5dBApF4dbdk2bjpK371EYi8y1qUOWW9JQ3w4MIDY282bTy8-Ps2kE103hH060BeVlSuAOJMDD-OvIY0t914E0L533Nupd85_480yYW5z_HBRL65IjScntZrq9zEaw-pSC',
    rating: 4.96,
    reviewCount: 52,
    description: 'Hòn đảo tiền tiêu của vườn quốc gia nơi rạn san hô cành khổng lồ phát triển tự nhiên hoàn toàn không chịu tác động của du lịch đại trà. Không lưu trú qua đêm.',
    season: 'Th3 - Th9',
    difficulty: 'Cấp 3 / Free-dive',
    difficultyLevel: 3,
    duration: '1 Ngày Trong Vắt',
    elevation: '0m',
    coordinates: {
      lat: 8.6521,
      lng: 106.6894,
      display: '8.6521° B, 106.6894° Đ'
    },
    features: ['San Hô Cành Cổ', 'Rùa Biển Tự Nhiên', 'Nước Trong Thấu Đáy 15m', 'Hải Trình Cano Kiểm Lâm'],
    hiddenGem: true,
    permitRequired: true,
    permitNote: 'Yêu cầu đăng ký trước với BQL VQG Côn Đảo',
    approximateCost: '1.950.000 ₫'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  // Ẩm thực vùng miền
  {
    id: 'thit-trau-gac-bep',
    title: 'Thịt trâu gác bếp khói củi nhãn',
    category: 'am-thuc',
    location: 'Bắc Yên • Tây Bắc',
    duration: 'Nửa ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7xMme7in2gkymKRwnnvQ8xqtuUUw4C-SO9cCA_jTHUqEzqDh0N4fccCZA1WKtZ2Ygf8sM8_IbVOJfS8WXVdlViCoIO53nnqUiQQwlJhKBZxW6yn0a2jCudo7v5s8calik7ie0who7GSEtUmF1xKOc2SdDVlGMUfEaRNSSd1PaCYysL9G6v_2qKL8YLTsm1C9iHkvOACnNIn2Ejcv31mNijO7UvlmU81kazm7OPFjO3ctMTJUVBR4y',
    description: 'Trực tiếp cùng nghệ nhân Thái Đen tẩm ướp thịt bắp tươi với mắc khén, hạt dổi rừng và xông khói chậm trên giàn gác bếp 48 tiếng.',
    stamina: 'Nhẹ nhàng (Cấp 1/5)',
    equipment: 'Găng tay bếp, hộp hút chân không mang về',
    price: 650000,
    currency: 'VND',
    highlightBadge: 'Gia vị hoang dã'
  },
  {
    id: 'ca-suoi-pa-pinh-top',
    title: 'Cá suối nướng Pa Pỉnh Tộp bên bờ suối',
    category: 'am-thuc',
    location: 'Bản Lìm Mông • Yên Bái',
    duration: 'Nửa ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA25-ZbKEpr8BwvoCaTbOkYlIB5_vNEAA1beK9B_-ClBQUCZirDDm1IGPK7yieKb_NaPFo_TiYd5Vg_HG_2k-Fl9EnQ3UWUhQQ89954f62mvY20CDEhm0jqd3d2VvQ4NtM1tSZdx72Rg12Kbt6Do_UgqZI-TdqqcJ9_u9yRZS82nyjnNTdhL5OoAHfUKJo-R7nIWsZQ6FFuOH5aO3iT7hX84gxnSLtg7f7mJdnXl8quWKaBjyvxXE2c',
    description: 'Đánh bắt cá suối đá tự nhiên, mổ sống lưng nhồi rau thơm rừng, gập đôi kẹp thanh tre tươi nướng giòn trên than hoa cạnh bờ suối trong vắt.',
    stamina: 'Trung bình (Cấp 2/5)',
    equipment: 'Cần câu tay, kẹp tre dã ngoại, tạp dề',
    price: 790000,
    currency: 'VND',
    highlightBadge: 'Món ngon nức tiếng'
  },
  {
    id: 'ruou-ngo-men-la',
    title: 'Rượu ngô men lá cổ truyền Na Hang',
    category: 'am-thuc',
    location: 'Đồng Văn • Hà Giang',
    duration: 'Nửa ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKjR6XM2Xrd1rlzAUZ7tmCT68FHqk8W6Do0mRiiQph2IteaiGmgj0u9Dt2JwT9DSFvg7zBzKmb3DTDQz8VYKrF4TDEToJBxulCuNvanR798itrW31-uFVdIbL2Sxa8Jgf8uAF6slvgV1N4p0zjgjHIbSJx1U5qSRVL3pHM2xD40gNVm4w6AAxiaBMR35qfl139WBTA5Oqcw54mBioFV61j_sUd13FzTfUVRjKQeaMSSDW2yr6YMEwx',
    description: 'Khám phá quy trình ủ men từ 20 loại thảo mộc rừng, ngô bung đá vôi và nếm thử từng giọt rượu nguyên chất ngay tại chõ cất truyền thống.',
    stamina: 'Nhẹ nhàng (Cấp 1/5)',
    equipment: 'Bình nếm rượu tre mini, hũ gốm lưu niệm',
    price: 550000,
    currency: 'VND'
  },
  {
    id: 'tiec-nuong-thao-nguyen',
    title: 'Tiệc nướng lửa trại dã ngoại thảo nguyên',
    category: 'am-thuc',
    location: 'Măng Đen • Kon Tum',
    duration: '2N1Đ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBV1VKC8Rz6QXvPzd5TwEedZQfliG1h31VKk6g95JHb5H3cmhHAWLHRW4nxQn1O9TshcmziwJ-JD_Q3fMdjhjzLSG3OrACsnhVJr2aywj2KCc6jTuIqY5D_bFiprM7UwgRB4bk-kEtIXwyAu5oHSE1p9BFJqxvAIKvgZBdlxmJ0WRPKTabwKIiQXOkzEpRslMtaHKzZb6ulllqZ_uVl2O8Jtha8SOgbR5v78TGjgXo1sC1pXGBNmkJV',
    description: 'Đêm dạ tiệc quanh lửa bập bùng với sườn heo đen bản, gà nướng cơm lam ống nứa, trà quế ấm nồng giữa tiết trời se lạnh cao nguyên ngút ngàn.',
    stamina: 'Vừa phải (Cấp 2/5)',
    equipment: 'Lều glamping 4 mùa, túi ngủ ấm, đèn bão vintage',
    price: 1850000,
    currency: 'VND',
    highlightBadge: 'Glamping sang trọng'
  },

  // Văn hóa & Hoạt động
  {
    id: 'nhay-lua-pa-then',
    title: 'Lễ hội nhảy lửa Pà Thẻn huyền bí',
    category: 'van-hoa',
    location: 'Quang Bình • Hà Giang',
    duration: 'Nửa ngày (Đêm linh thiêng)',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVLIHgl1AEVPSKfcI4vMhJ9YCVcHZ8i2S61mvWGNDZX836U8mFh-GyUeSa6mAj3zP69JdWq343KxKWUzJeihjIsYyywkabElbyA--0QkkfNm04_G5WB1Tz4etA581k--3sOQuRSD6nSkGKdXzmGDWL_H9_M3huY0plbSVmdMAwp16qObukK_9TmAmBJ8tMGhDFTHhkSuy7YOu7qZRKRo4Vx-eYmynsJrfoLtP-laEFBlyf_locA10g',
    description: 'Chứng kiến nghi thức xuất thần tâm linh độc nhất vô nhị khi các chàng trai Pà Thẻn nhảy múa chân trần trên đống than hoa đỏ rực trong tiếng gõ pàn dơ trầm đục.',
    stamina: 'Thư thái (Cấp 1/5)',
    equipment: 'Ghế ngồi danh dự, trang phục cúng tế mô phỏng',
    price: 880000,
    currency: 'VND',
    highlightBadge: 'Di sản phi vật thể'
  },
  {
    id: 'cho-phien-bac-ha',
    title: 'Chợ phiên vùng cao & Văn hóa ngực váy',
    category: 'van-hoa',
    location: 'Bắc Hà • Lào Cai',
    duration: 'Nguyên ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBpxMDKvRUD6oE8vcV6lrcM4_35xPM0Y3adUsvkgpulUqjGfgc7hZUFERzFPqLU_UyGF7BDGg7B2rqXHN8Xy19BRCmcpyykWmm9vnJumiSCO8x-ELiBj77BbNsMwzUNcIxijSYjdnLiclpUXZGpDdySasJl7GndAZUpjkAbfgi_cbZXyDuj2AsxBfPXGyRpdM_kTD5ersP-gMb97FIEp49NfCGYCCcsYJIRgUM4EAN7llxtR7Mvlcq',
    description: 'Lạc giữa không gian sống động của tiếng khèn gọi bạn, chảo thắng cố nghi ngút khói và những câu chuyện trao đổi hàng hóa nguyên sơ của đồng bào bản địa.',
    stamina: 'Dẻo dai (Cấp 2/5)',
    equipment: 'HDV nói tiếng H\'Mông, gùi đeo vai mây đan',
    price: 620000,
    currency: 'VND'
  },
  {
    id: 'det-lanh-lung-tam',
    title: 'Học dệt lanh & vẽ sáp ong cùng người Mông',
    category: 'van-hoa',
    location: 'Lũng Tám • Quản Bạ',
    duration: 'Nửa ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVTRYl9mgskF7t87Mx3ZhpCma4oO4if-CFwpkmPf34LCpQX2pnbzqbyymo3o4aFWlSYdOOM5utjASGszbxeTpzUs9VEfkeadVaBUxAxT5vuwksSDQtBtBc7jl-ge4mUDhttb5y9LcTuloTLtsUKO6QdxjADKxCrzNSWvy2i0eGQoS8ZkhsW2tspTOxBxhFwMB48bDaycXdMBSxnV2mR4khvZBpypo_CQb2JnGU02iZPQXTKiarPVqt',
    description: 'Tước sợi lanh tự nhiên, nhuộm chàm cổ truyền và dùng bút đồng vẽ hoa văn bằng sáp ong nóng chảy dưới sự kèm cặp tận tình của các mẹ H\'Mông Hoa.',
    stamina: 'Tỉ mỉ (Cấp 1/5)',
    equipment: 'Khung dệt mini, bút vẽ sáp đồng, khăn thổ cẩm thành phẩm',
    price: 750000,
    currency: 'VND',
    highlightBadge: 'Nghề cổ truyền'
  },
  {
    id: 'cong-chieng-tay-nguyen',
    title: 'Giao lưu Không gian Cồng Chiêng Tây Nguyên',
    category: 'van-hoa',
    location: 'Làng Đê Ktu • Gia Lai',
    duration: '2N1Đ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXF3AbKjaHjQr4ramdVf31Iko9_Cus-U7uvd1AFdiRf38s4zYh6SVgaO41JVCt-OKMZYOz4FveidQryTwRAEz1WZLxKt9zsDLbQ4NMq4u2cxTOUsNWKU-He68Xn7_qmApJoR3IttoRwviEQPtSLXxvYbclQXengmRJie46r-Meqv-FtsP40yB_WjJiQsA4oTesQd6MvGmuyOrwK_D1e9UenQ9zY0XVlmoy7aHnBWJ4cvFy76UIhLWn',
    description: 'Lưu trú tại làng cổ Bahnar, lắng nghe âm vang đại ngàn bên ché rượu cần, khiêu vũ xoang cộng đồng và chuyện trò cùng già làng dưới mái nhà rông sừng sững.',
    stamina: 'Vừa phải (Cấp 2/5)',
    equipment: 'Homestay nhà sàn mộc, ché rượu cần gia truyền, áo thổ cẩm',
    price: 1950000,
    currency: 'VND',
    highlightBadge: 'UNESCO Phi Vật Thể'
  },

  // Thiên nhiên thuần khiết
  {
    id: 'shinrin-yoku-cat-ba',
    title: 'Tắm rừng Shinrin-yoku trị liệu',
    category: 'thien-nhien',
    location: 'VQG Cát Bà • Hải Phòng',
    duration: 'Nửa ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPBqLOzc6g_0-119h2ZC2M2-0798ZPb2qgZ3u4xcVD19yUAPPPnQqNoA0z9EEA4Or0SGChcwbCxLETnQE_Yz93VowWX4abSxbirJPricTetUzjNKSR318baUiiPqPmI33bF_pMhXgHh84kioeo2Sk8gbrFV4_XDwfhaVUUVKnMWnlsGYgmzaMHmVlE-Mh2upN4TXBsGp8m2RPmw02VMVuDpTukkxqQyqF5T0yWY-tQbdDIUNUx0wLc',
    description: 'Đánh thức giác quan bằng liệu pháp hít thở phytoncide trong rừng Kim Giao nguyên chủng cùng chuyên gia hướng dẫn tâm lý học thiên nhiên.',
    stamina: 'Dễ chịu (Cấp 1/5)',
    equipment: 'Gậy leo núi, thảm thiền vỏ trấu',
    price: 850000,
    currency: 'VND',
    highlightBadge: 'Chữa lành tâm hồn'
  },
  {
    id: 'ngam-chim-nam-cat-tien',
    title: 'Ngắm chim & Thú ăn đêm bán hoang dã',
    category: 'thien-nhien',
    location: 'VQG Nam Cát Tiên • Đồng Nai',
    duration: 'Nguyên ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCntRccwL21UMq92h3XMijTi6N31Wc2s7DhbaSXYYcyhcJprpsKT1G6ewyiKl9jqS7sNM9e6JHPGh6KMLx-yqXXU3VC0GwyU2GkxScM5Olvmdi1uHKpQJEaAp6rs9W4QPF-stZH8FFioXBiExDtWeAycPMOw4SRTJr8PqM8uao8T1i2TLvYC1NDG8jRxGSvMAy0E_2MzBzQaNYnlK6BsPBMiA0lJjuQLd1HqyZSM_-ZDyUYA0lDMYYf',
    description: 'Theo dấu chân chuyên gia kiểm lâm đi sâu vào vùng sinh quyển Ramsar Bàu Sấu, quan sát hồng hoàng, vượn đen má vàng và thú đêm kiếm ăn.',
    stamina: 'Vừa phải (Cấp 2/5)',
    equipment: 'Ống nhòm Nikon 10x42, đèn pin đỏ, thuốc chống vắt',
    price: 1200000,
    currency: 'VND'
  },
  {
    id: 'tha-rua-bien-con-dao',
    title: 'Lặn ngắm san hô & Thả rùa con về biển',
    category: 'thien-nhien',
    location: 'Hòn Bảy Cạnh • Côn Đảo',
    duration: 'Nguyên ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjYbaENlmL-HOyI-T4Aq0HRwEQSKfpF47vBxS41PmE24vZezjONB1HmQSeVSZ3_9cBcSMzCDEz-5xSLUf_sebCB-Yt_K-QsccZc6BR792tPAHRHZCoFHoGajWzlE9rsyZly8dYhR-yggn-2cWXSn_L0j0VepNtFMD-gLfrIgAR9khYoOKuBjdzXnO8BycLDNu2a6iFqTHVLK4DHRCFOEmdHBYXXpgN0aYdquH_3EooZfPgesbR3oMv',
    description: 'Lặn ống thở khám phá rạn san hô nguyên vẹn tại Hòn Bảy Cạnh và đồng hành cùng trạm kiểm lâm thả các chú rùa con mới nở về đại dương.',
    stamina: 'Vừa phải (Cấp 2/5)',
    equipment: 'Mặt nạ lặn Mares, áo phao tiêu chuẩn',
    price: 1650000,
    currency: 'VND',
    highlightBadge: 'Bảo tồn động vật'
  },

  // Mạo hiểm & Phiêu lưu
  {
    id: 'song-ngam-tu-lan',
    title: 'Băng rừng thẳm & Vượt dòng sông ngầm Tú Làn',
    category: 'mao-hiem',
    location: 'Tân Hóa • Quảng Bình',
    duration: 'Nguyên ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEUrupJwhNS2q3F-vfaGzkaUG2uAPFD5th3sVsYgaPEUu4ZTFClCnPku9t2UF6ijUaltiIDA75m-r0mdDTbfHDcOQtVN3v2t4L4-rDLLUvdvPJYXmPVdhhDHjuUkXrk9P5tm52Ibemj985d5Yj8k9IExG7jt47fj_d0Ws0EY_C23wshPe8A7sQmxh5JK6mhN1yQAZoybVfUo5LxVMlDKgjF6RFPUuP-PIfGZFkpfZLa-Vb23FQtRqj',
    description: 'Hành trình 14km lội ngược các ghềnh đá cuội, bơi trong hang tối nguyên sinh bằng đèn đội đầu và đu dây vách đá thẳng đứng.',
    stamina: 'Cường độ cao (Cấp 4/5)',
    equipment: 'Mũ bảo hộ Petzl, áo phao chuyên dụng, giày lội rừng',
    price: 2450000,
    currency: 'VND',
    highlightBadge: 'Thám hiểm chuyên nghiệp'
  },
  {
    id: 'rock-climbing-lan-ha',
    title: 'Leo vách đá tự nhiên Rock Climbing Vịnh Lan Hạ',
    category: 'mao-hiem',
    location: 'Vịnh Lan Hạ • Hải Phòng',
    duration: 'Nửa ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXrZHopBvEUnbtnuiQ65pzBSJn7poVVJFqJkWtLyFF2k_jz_6Zf6wZhLFq-VMyt1Kn0O85bgqWPMAn3gwK-xLLI7Fx_-48N_2zhnZ0Rr9uMsaxhPOAmR5eTl52_sXv_ZelM_speh65tX0ONW-8oa_VGV2Y5SU3iV_ZAiTMcsSqCL5ZNUMmLkdauBdddgdPpI8Ad10UzRX34Z08kGcjlhbBA8CTmEdazoFsLh0yS4HTFsdwRfS9znaN',
    description: 'Chinh phục những vách đá vôi dựng đứng hướng thẳng ra biển xanh ngọc bích cùng đai bảo hộ và chuyên gia hướng dẫn lộ trình Top-rope.',
    stamina: 'Thử thách (Cấp 3/5)',
    equipment: 'Dây động Beal, đai an toàn Black Diamond, giày leo núi La Sportiva',
    price: 1400000,
    currency: 'VND'
  },
  {
    id: 'zipline-quang-binh',
    title: 'Zipline xuyên tán rừng già dài 1.050m',
    category: 'mao-hiem',
    location: 'Sông Chày - Hang Tối • Quảng Bình',
    duration: 'Nửa ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChYBIzQT_iCiUJoLmUkMEXhGK-2at8_pdXRpTyBp_58faCXLhMMvwATtFFgN5E_5fPc6zmwhQ9a39Xh3VKNl54Dx4ccxU9j9k51bCJLwiHYnJBylV0-BJX0uzvqwTldrANe32BZb0I6Kyr6UsRHp8DlvtOLeqgoOlwz6nfN5O_xKsa-gghSGRISTQKCFb1NkK6iR-wFqdmeB_dXA8VjfSSBRuY0Vz1QUVtE83vUlKY_-ADHMv4nAqr',
    description: 'Cảm nhận cơn lốc gió rừng khi bay lượn ở độ cao 80 mét phía trên tán rừng lim cổ thụ và đáp xuống đài quan sát sinh thái lưng chừng núi.',
    stamina: 'Nhẹ nhàng (Cấp 1/5)',
    equipment: 'Đai ròng rọc đôi, găng tay hãm tốc, camera hành trình GoPro 4K',
    price: 780000,
    currency: 'VND',
    highlightBadge: 'Kỷ lục Việt Nam'
  },

  // Sức khỏe & Wellness
  {
    id: 'thien-dinh-da-lat',
    title: 'Thiền định tĩnh tâm bên bờ suối đá',
    category: 'wellness',
    location: 'Hồ Tuyền Lâm • Đà Lạt',
    duration: 'Nửa ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSv1NybQcPPCS4bUCiZDCEhJ66l_qj5lyt3Mc95_xlQsuRo38glkbaSA2I4fmL0l_MV8SeyYDJlt-q9QgbetJ_lob_jzFv0mnBMn0elVE4G1u1pqqM8bQVQKNhhPj1Ax_7LVholZrXJj69omLNH7_yXCEBxPTuvNR7NEGR32Oko1FQMsLjnTM34IBd8wYr0yy3ayuvfyFCu1MkbKUXNy8mdGPXsR4KV8Ji3AZB9QJbpem1lSwipq_B',
    description: 'Lắng nghe thanh âm róc rách của tự nhiên, học kỹ thuật thở sâu Pranayama và giải phóng âu lo dưới bóng râm rừng thông cổ thụ.',
    stamina: 'Thư giãn tuyệt đối (Cấp 1/5)',
    equipment: 'Chuông xoay Tây Tạng, đệm ngồi cói, trà hoa cúc',
    price: 690000,
    currency: 'VND'
  },
  {
    id: 'yoga-doi-che',
    title: 'Yoga đón bình minh trên đồi chè trái tim',
    category: 'wellness',
    location: 'Đồi Chè Trái Tim • Mộc Châu',
    duration: 'Nửa ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEnbn-m8GIs-R02rX8DOnUX3uE8C6ncNXjUhZ9qgUq27ERhbMCDDOvsPGwjHrhZguqqckz_31uuVQk5slTf-axqZVEogelZuh4hffvUYE3Bh0tpc4LiEWdUVjgzhnIuT1G7me1277xPyEfrNU0pe9Ajj1hlkuC2rXYjnGo-R2khXagkzN9EEcNf0JRP5BT2FBnRy5jtFAE0vRorJaHdLLoKXDRhywTDOJFaMCjvnwL1jRvbj3zjkPO',
    description: 'Đón chào những tia nắng đầu ngày tinh khiết nhất, kéo giãn toàn bộ cơ bắp giữa những luống chè Ô Long bát ngát hương cỏ non.',
    stamina: 'Linh hoạt (Cấp 2/5)',
    equipment: 'Thảm yoga Manduka cao cấp, nước detox thảo quả',
    price: 580000,
    currency: 'VND'
  },
  {
    id: 'onsen-tram-tau',
    title: 'Tắm khoáng nóng Onsen thảo mộc bản địa',
    category: 'wellness',
    location: 'Suối Khoáng • Trạm Tấu Yên Bái',
    duration: 'Nửa ngày',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtPzvibfR0bq49CjB9qYvN9Ay0pFIDRFEw9bzMGSowBxQOvaPh1dcr31paCXQldxU30Guj9YlgFg4Di71xYYfVV82aIHLMOegHkQQjGoiXeIpYPTAeYTO_6M9hzyImpa2ru4JFc7z22YsAF8XuXzCDoVhcJAJsEo8VkLIT8C08Ls9_8yhLAyAGoGeySXtJdyH1HUBJDf-fbCn_t9DkQxhzEqZ7SIn6vSxRTn2qrh0QY7Bel_Nq6yKn',
    description: 'Ngâm mình trong dòng suối khoáng nóng tự nhiên 43°C giàu lưu huỳnh kết hợp thùng gỗ ngâm bài thuốc 32 vị của phụ nữ Dao Đỏ.',
    stamina: 'Thư giãn phục hồi (Cấp 1/5)',
    equipment: 'Khăn tắm sợi tre organic, trà gừng mật ong rừng',
    price: 890000,
    currency: 'VND',
    highlightBadge: 'Khoáng nóng tự nhiên'
  }
];

export const EVENTS: EventItem[] = [
  {
    id: 'le-hoi-tam-giac-mach',
    title: 'Lễ Hội Hoa Tam Giác Mạch Hà Giang Lần Thứ X',
    category: 'Lễ Hội Văn Hóa',
    location: 'Đồng Văn & Mèo Vạc • Hà Giang',
    date: '25/10 - 30/11/2025',
    time: 'Khai mạc 19:30',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQhQYxWsZG64w3LoqE4fyGKDKIAwV63ugC_7Qp7btb1OgGk5ufcXRRMUkr4phYhaAo2mCXnXmFzobNhVrRlJGc1wGOd0snrw3B94IGm6FqZE-jkh9HZUEHOGlpJRakooy5Qc6pyrZd9TvGOIZTQB_hFcntF5jM7tbjop0-8vsU3vjR_j7M2lyyp1Rrmr2h9ZBrVFPWZjqOifIXzoLrDD_OEFurPc-D_hfdXtdLOKTFY95k2kOsHYg8',
    description: 'Hành trình chiêm ngưỡng sắc tím hồng thắp sáng miệt đá tai mèo Đồng Văn. Trải nghiệm nghi thức rước nguồn nước cổ truyền, đêm hội nhạc khèn Mông và cung đường dù lượn trên đèo Mã Pí Lèng.',
    priceText: 'Miễn phí tham gia',
    badge: 'Tiêu điểm mùa thu',
    earlyBirdNote: 'Còn 85 suất cắm trại cao nguyên'
  },
  {
    id: 'cuc-phuong-marathon',
    title: 'Cúc Phương Jungle Marathon 2025',
    category: 'Trail Run',
    location: 'VQG Cúc Phương • Ninh Bình',
    date: '15/11/2025',
    time: '05:00 - 18:00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdwvbn5hzwSZX4_2UcEIciZyMS_J7y7WvITKykodZlNVePWOKt5bZBB4FTyYltYbNDYMd-3-6ITzUDr9eGBNmB3G6e5nCnuH1M9yWincGK0CPoYl7VMusEMm9Zv-7slkbsMrBOYQlcXqjsUwDkjE5OKGmRAbRYIgi4NFRFttnTvHQLV8SYt5okSy3TH-Jb0uoWAGChhUj_ZfHVNyJkbJIjB9NtigABmQS-4hkY53iPJhaGEQDMHHgh',
    description: 'Hành trình băng qua lòng rừng nguyên sinh ngàn năm tuổi, xuyên các thung lũng đá vôi và cây chò chỉ khổng lồ với các cự ly 25km, 42km, 70km.',
    priceText: '1.650.000 ₫',
    badge: 'Thử thách 70KM',
    earlyBirdNote: 'Giai đoạn Early Bird'
  },
  {
    id: 'khinh-khi-cau-mu-cang-chai',
    title: 'Lễ Hội Khinh Khí Cầu Quốc Tế Mù Cang Chải',
    category: 'Lễ Hội Văn Hóa',
    location: 'Đèo Khau Phạ • Yên Bái',
    date: '28/11/2025',
    time: '05:30 - 17:30',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRNjTQfBQPP5sV8xSLzi58dByJQlJb4dwgxn6MaGs9qfToBf0vKF3NzBJwgfx-gNWh_JnMa-gGyq9KEmOLQXWRv1ZVPdY_hG5EgsVr6g-Nxmsxc_5ewS7njS_eipUUuJDcNJEqt4ZzfpMOHBPiCHYnjKrQsCU5M8otyLs8kqvGBIMS2kXe_r5ote032S40DSREjtSW35VW5hRm9AUxv8VaJQzoLuLrUYmQCQtGMZujuSP3rL-oN3YH',
    description: 'Bay lơ lửng trên thung lũng lúa mâm xôi rực rỡ, chiêm ngưỡng kiệt tác ruộng bậc thang từ độ cao 500m cùng phi công chuyên nghiệp.',
    priceText: '890.000 ₫',
    badge: 'Trải nghiệm bay',
    spotsLeft: 30
  },
  {
    id: 'workshop-sinh-ton',
    title: 'Workshop Sinh Tồn & Kỹ Năng Sơ Cứu Dã Ngoại Chuyên Sâu',
    category: 'Kỹ Năng',
    location: 'Rừng Thông Ba Vì • Hà Nội',
    date: '05/12/2025',
    time: '08:30 (2N1Đ)',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8VN5okYCcISPX1xp5ituMGrDoNQKQIJ6sVfE65j_eBiRaI3p_6Fa7iWZ2ZUG1HpVIR_3hKzB6nrl9lkCzUx06j8pvwveX7dWK2MIqoVLhbWrkqn-WGObw-4vZQZQ7m4tVJ4bmrGbY8U9VXUwk-Fu8FiAMeG1bbJh7MINt61dvVZYWWdJJJ4ezgSvKvuvU4RuVjaZ7C-gkDSTLqIAzovqBpDe09AazdhZ7TI4rgbz3xIyNjUDnLSte',
    description: 'Học tạo lửa trong mưa, định vị không GPS, lọc nước khẩn cấp và xử lý chấn thương cùng chuyên gia cứu hộ WFR cấp bằng quốc tế.',
    priceText: '2.200.000 ₫',
    badge: 'Chứng chỉ WFA',
    spotsLeft: 20
  },
  {
    id: 'festival-ao-dai-hue',
    title: 'Festival Áo Dài Di Sản Huế & Đêm Hoàng Cung',
    category: 'Di Sản',
    location: 'Đại Nội & Sông Hương • Thừa Thiên Huế',
    date: '18/11 - 22/11/2025',
    time: '18:00 - 22:00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcEpQJKN05LvYFVpkQbFItOwsZXjkCYFh-k50oMNj0BlcRPP5Grg1OAmi9YmIG5nV4q5vPXd0WBAW6a40uj7RPqhhZe86RbRxj4FTXTk3cH8ILxnNYVZFuJQkVRGVB8a4l7Kn3Q9JLU4ixEJdzDFEhn1VWKKxVWgKktpaN3EBjOa7bOaaLA5cagSwWrVhVxDKfrNexCkzgCMNVZkGU-2NJtGjG0XOZAelWvPZKBU7d3kYvRSsFbvq5w8s7c3EuCm3Juw',
    description: 'Hòa mình vào không gian cổ kính kinh thành, trình diễn áo dài di sản lụa tơ tằm và tour đêm thám hiểm Hoàng thành bí ẩn.',
    priceText: '450.000 ₫',
    badge: 'Đêm Hoàng Cung',
    spotsLeft: 50
  },
  {
    id: 'dua-ghe-ngo-soc-trang',
    title: 'Lễ Hội Đua Ghe Ngo Sóc Trăng - Di Sản Ok Om Bok',
    category: 'Lễ Hội Văn Hóa',
    location: 'Sông Maspero • Sóc Trăng',
    date: '05/12/2025',
    time: '07:30 - 17:00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtwlFlyRWW3aw-Dkb3wAvx7sTG4XBAyBYAnvMYFKRo_3DbWVcdwka-j9sZybsBWRerfBgfy7GTUWbmpdGFSgpBp1Lihg1JiGez8NfX2BBG3Ni-IogLnmNWZoDnP8cXwpvrrt37HPzBJ7kp7o5x9sWyN7C-HdwCMpCN8gUdOgL27KR7y8ywuETNI6V6jxZwmOBMaVVBTzYJqteLhSA7TNftfve1I8Pu_RpU-Qrvd2Hhfo-hEwmQwcty',
    description: 'Chứng kiến nhịp chèo dũng mãnh trên dòng Maspero, lễ cúng Trăng tạ ơn và hòa mình vào hội ẩm thực Khmer truyền thống sôi động.',
    priceText: 'Miễn phí',
    badge: 'Di sản Quốc gia'
  }
];

export const FEATURED_ARTICLE: ArticleStory = {
  id: 'co-do-hue-tram-mac',
  title: 'Cố Đô Huế: Trầm Mặc Dưới Rêu Phong & Tiếng Nhã Nhạc Cung Đình',
  subtitle: 'Đi tìm khúc ru cổ tích của một triều đại đã lùi vào dĩ vãng, nơi dòng Hương Giang còn lưu giữ vẹn nguyên dáng hình của kinh thành hoa lệ.',
  chapter: 'Chương 01: Di Sản Văn Hóa & Cội Nguồn',
  author: 'Nguyễn Hoàng Long & Trần Minh Đức',
  authorRole: 'Chuyên gia Ký sự & Khảo cổ học Dân tộc (12 năm gắn bó Cố đô)',
  authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwISW9xBTi70lCPtF8U4EtgJ6sofVYHY9Ws5eOv43ZjlKMYXE5UfE-x16X5O6Xt-0U6jQ_CiQKHgsgp-N6dLgcAR61hcZ4rVK0Rvbjyyx-7Yrb53Y84TiJ0hiiek4UqM06Wo2VxbND8kDxVN6XOjgdGm0GvfbCowlLiyeL4uBebwE5ch29ZQcLe5RSCCRfr0Wd0iEkkCpJ_OtH9tHJ4oG4knqfCAtvccWfL-mbugPPFXhTx13wlqFD',
  date: 'Tháng 04/2025',
  readTime: '12 phút đọc',
  unescoTag: 'UNESCO 1993',
  coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDm8ZHTRNEGVJyVyaJJLjP86h95SoZlhGeZ7RjOdI6ItLWj1ueQtT9h1Gxod_9LSwH56nBaj0g3j3-0TOUkPsefonAp81InRg3mbj6ifwcyCAr0cxwfswSWrydxcE7AFgn1szt4Kqy5uklvvx1tdcEB6T2LUAHBGE_RY12YPt7t5j7-tFdrmGEn4qFBmuQK2Ds2YJVhDDlj9fC-yKfiTF1QUp7SRzwbMczhrKHuq-XxYL8S5-klAG0Dn6GjQ8dv-hyNJQ',
  leadParagraph: 'Huế không dành cho những bước chân vội vã. Những giọt mưa bụi lất phất phủ lên thành quách trăm năm, biến rêu phong thành màu thời gian hữu hình. Người ta đến Huế không chỉ để xem một cung điện bằng gỗ lim thếp vàng hay bờ lũy đá ong sừng sững, mà là để nghe một nhịp thở trầm lắng lắng đọng tự ngàn xưa. Dọc theo con sông Hương - dải lụa mềm vắt ngang kinh kỳ, mỗi khúc quanh đều mang trong mình một huyền thoại, mỗi bến nước đều âm vang câu ca dao ngọt ngào xao xuyến.',
  pullQuote: 'Dòng sông Hương êm đềm như một bản đàn cổ, chảy qua ký ức của những vương triều, chở nặng phù sa văn hiến và những chiều tím biếc đến nao lòng.',
  pullQuoteSource: 'Trích Nhật ký thực địa Ký giả Long & Đức, Trạm quan sát Vọng Cảnh',
  coordinates: '16.4698° N, 107.5798° E',
  sections: [
    {
      title: 'Hoàng Thành Ngọ Môn & Vết Tích Thời Gian',
      subheading: 'Phân Đoạn I',
      content: [
        'Bước qua cổng Ngọ Môn vào buổi tinh mơ khi màn sương sông Hương còn vương vấn trên từng phiến ngói thanh lưu ly, Kinh thành Huế hiện ra như một bức họa thủy mặc vĩ đại. Từng tảng đá xếp chồng tại cửa Thể Nhơn, dấu đạn bom còn hằn trên cổng thành phía Nam, và khoảng sân Đại Triều Nghi nơi hàng trăm quan văn võ từng khấu đầu, tất cả tạo nên một trường năng lượng lịch sử uy nghi và linh thiêng.',
        'Các nghệ nhân xưa đã khéo léo phối trộn phong thủy tự nhiên với quy luật trời tròn đất vuông. Núi Ngự Bình làm bình phong, cồn Dã Viên và cồn Hến làm tả thanh long hữu bạch hổ, giang sơn thu gọn trong tầm mắt của bậc thiên tử. Dưới bóng râm của rặng phượng vĩ già, những người thợ trùng tu thế hệ mới đang tỉ mỉ gõ từng mẩu gốm sứ vỡ để khảm lại hình rồng uốn lượn trên bờ nóc điện Thái Hòa - một sự tiếp nối bền bỉ qua thế kỷ.'
      ],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDm8ZHTRNEGVJyVyaJJLjP86h95SoZlhGeZ7RjOdI6ItLWj1ueQtT9h1Gxod_9LSwH56nBaj0g3j3-0TOUkPsefonAp81InRg3mbj6ifwcyCAr0cxwfswSWrydxcE7AFgn1szt4Kqy5uklvvx1tdcEB6T2LUAHBGE_RY12YPt7t5j7-tFdrmGEn4qFBmuQK2Ds2YJVhDDlj9fC-yKfiTF1QUp7SRzwbMczhrKHuq-XxYL8S5-klAG0Dn6GjQ8dv-hyNJQ',
      imageCaption: 'Cổng Ngọ Môn nhìn từ phía ngoài hào nước Kim Thủy. Vẻ đẹp đối xứng hoàn mỹ của kiến trúc triều Nguyễn.',
      cameraExif: 'f/4.0 • 1/320s • ISO 100 • 35mm'
    },
    {
      title: 'Âm Sắc Nhã Nhạc Bên Bến Thuyền Cung Đình',
      subheading: 'Phân Đoạn II',
      content: [
        'Đêm xuống, khi bóng tối choàng tấm khăn nhung huyền ảo lên cầu Trường Tiền, tiếng đàn tranh, đàn nguyệt và tiếng phách tre của Nhã Nhạc Cung Đình Huế cất lên trên con thuyền rồng lững lờ trôi giữa dòng Hương. Nhã nhạc không chỉ là âm nhạc vương quyền, đó là sự chuẩn mực tuyệt đối của triết lý âm dương ngũ hành, nơi con người gửi gắm lời nguyện cầu thái bình thịnh trị đến đất trời.',
        'Năm 2003, UNESCO vinh danh Nhã Nhạc Cung Đình Huế là Kiệt tác Di sản Phi vật thể và Truyền khẩu của Nhân loại. Mỗi tiết tấu đều giữ nguyên thang âm điệu Nam trầm buồn man mác, điệu Bắc thanh tao hào sảng, như lời nhắn nhủ của tiền nhân về lòng tự tôn và vẻ đẹp thuần khiết của tâm hồn xứ Huế.'
      ],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcEpQJKN05LvYFVpkQbFItOwsZXjkCYFh-k50oMNj0BlcRPP5Grg1OAmi9YmIG5nV4q5vPXd0WBAW6a40uj7RPqhhZe86RbRxj4FTXTk3cH8ILxnNYVZFuJQkVRGVB8a4l7Kn3Q9JLU4ixEJdzDFEhn1VWKKxVWgKktpaN3EBjOa7bOaaLA5cagSwWrVhVxDKfrNexCkzgCMNVZkGU-2NJtGjG0XOZAelWvPZKBU7d3kYvRSsFbvq5w8s7c3EuCm3Juw',
      imageCaption: 'Nghệ nhân trình diễn khúc ngâm Lưu Thủy Kim Tiền trên thuyền rồng sông Hương.',
      cameraExif: 'f/1.8 • 1/160s • ISO 800'
    },
    {
      title: 'Lăng Tẩm Trong Sương & Triết Lý Phong Thủy Hoàng Gia',
      subheading: 'Phân Đoạn III',
      content: [
        'Rời nội thành ngược dòng sông Hương về phía Tây Nam, những cánh rừng thông reo ngút ngàn mở ra thế giới của những giấc ngủ vĩnh hằng. Mỗi lăng tẩm hoàng gia tại Huế là một đồ án kiến trúc phản chiếu tính cách và nhân sinh quan sâu sắc của vị vua trị vì: nếu Khiêm Lăng (Lăng Tự Đức) là một công viên thơ mộng để vị vua thi sĩ ngâm ngợi sự hữu hạn của đời người, thì Hiếu Lăng (Lăng Minh Mạng) lại uy nghiêm, mực thước đến rợn ngợp giữa hồ Trừng Minh tĩnh lặng.',
        'Đi giữa những lăng tẩm trong làn sương sớm, tiếng gió lùa qua đồi thông xạc xào tạo nên thứ âm hưởng thiền định hiếm nơi nào có được. Ở nơi đây, ranh giới giữa cái chết và cõi vĩnh hằng dường như tan biến vào vẻ đẹp trường tồn của non nước.'
      ],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDihP8iO0v4R3LiOu5_EksI-_o7Q3hfsWDacvbcbEnQ1D4nRjUbdEZlt5xL92gEN0ibWHoJW-1BJkcQZSEKukwYakOxR6Zyi3WDkdY9-sbTVJ44c0IzQImkF-2GQg8MGvwHSmWmVMd7CIpoaXtzhfUHPHf8ifbE_lelKmwF80yE_t0crLjTfXfdkMJQ_XIE_eRvNuqNs-yGokITcSVSwb_2Sa96CDFMIAl0I0UdRbSrOFcDzwvcUs9Y',
      imageCaption: 'Ứng Lăng (Lăng Khải Định) đỉnh cao nghệ thuật khảm sành sứ và tranh bích họa Cửu Long Ẩn Vân.',
      cameraExif: 'f/5.6 • 1/500s • ISO 200 • 24mm'
    }
  ],
  itinerary: [
    {
      day: 'Ngày 01',
      title: 'Bình Minh Ngọ Môn & Hồn Trầm Kinh Thành',
      morning: 'Chụp ảnh cửa Ngọ Môn lúc 06:00, khám phá Điện Thái Hòa, Thế Miếu, Vườn Thiệu Phương.',
      afternoon: 'Viếng chùa Thiên Mụ, ngắm hoàng hôn đỏ ối từ đồi Hà Khê soi bóng nước Hương Giang.',
      evening: 'Thưởng ẩm chè hẻm 20 món tại đường Hùng Vương và nghe ca Huế trên sông.'
    },
    {
      day: 'Ngày 02',
      title: 'Triết Lý Lăng Tẩm Hoàng Gia & Đồi Vọng Cảnh',
      morning: 'Trekking nhẹ đồi thông lăng Khải Định và lăng Minh Mạng lúc chưa đông khách.',
      afternoon: 'Thưởng thức bánh bèo, nậm, lọc tại quán Bà Đỏ và picnic đón ráng tím đồi Vọng Cảnh.',
      evening: 'Dạo cầu gỗ lim sông Hương và thưởng thức trà cung đình Huế.'
    },
    {
      day: 'Ngày 03',
      title: 'Làng Cổ Thủy Biều & Trầm Hương Thủy Xuân',
      morning: 'Đạp xe khám phá làng bưởi Thanh Trà Thủy Biều, ăn bún bò Mụ Kéo cay nồng.',
      afternoon: 'Check-in và trải nghiệm làm tăm hương truyền thống tại làng hương Thủy Xuân rực rỡ.',
      evening: 'Mua mè xửng, nem tré Huế làm quà trước khi rời cố đô.'
    }
  ],
  fieldSpecs: {
    gps: '16.4698° N, 107.5798° E',
    goldenHours: '05:45 - 07:15 & 17:00 - 18:30',
    dressCode: 'Lịch sự, nghiêm cẩn (quần/váy quá gối)',
    bestMonths: 'Tháng 1 - Tháng 4 & Tháng 9 - Tháng 11'
  }
};

export const RANGER_STATIONS: RangerStation[] = [
  {
    id: 'tram-ton-hoang-lien',
    name: 'Trạm Kiểm Lâm Trạm Tôn',
    type: 'TRẠM VÙNG CAO',
    location: 'Vườn Quốc Gia Hoàng Liên, Sa Pa, Lào Cai',
    coordinates: '22.351° N, 103.774° E',
    elevation: '1.900m',
    hotline: '0214.3871.222',
    specialty: 'Cứu hộ địa hình núi dốc tuyết, hỗ trợ thiết bị định vị GPS',
    vhfChannel: 'Kênh 16 (156.8 MHz)'
  },
  {
    id: 'cuu-ho-phong-nha',
    name: 'Đội Cứu Hộ Hang Động Phong Nha',
    type: 'TRẠM HANG ĐỘNG',
    location: 'VQG Phong Nha - Kẻ Bàng, Bố Trạch, Quảng Bình',
    coordinates: '17.589° N, 106.282° E',
    elevation: '45m',
    hotline: '0232.3677.021',
    specialty: 'Cứu hộ hang ngầm, thợ lặn chuyên sâu, ca-nô chuyên dụng',
    vhfChannel: 'Kênh 09 (156.450 MHz)'
  },
  {
    id: 'kiem-lam-vinh-hai',
    name: 'Trạm Kiểm Lâm Vĩnh Hải',
    type: 'TRẠM BỜ BIỂN',
    location: 'Vườn Quốc Gia Núi Chúa, Ninh Hải, Ninh Thuận',
    coordinates: '11.721° N, 109.191° E',
    elevation: '15m',
    hotline: '0259.3874.156',
    specialty: '2 Ca-nô cao tốc tuần tra san hô, bảo vệ bãi rùa biển',
    vhfChannel: 'Kênh 16 (156.8 MHz)'
  },
  {
    id: 'hon-bay-canh-con-dao',
    name: 'Trạm Kiểm Lâm Hòn Bảy Cạnh',
    type: 'TRẠM ĐẢO TIỀN TIÊU',
    location: 'Vườn Quốc Gia Côn Đảo, Bà Rịa - Vũng Tàu',
    coordinates: '8.672° N, 106.674° E',
    elevation: '5m',
    hotline: '0254.3830.669',
    specialty: 'Trực cứu nạn biển 24/24, trạm ấp trứng rùa biển quốc gia',
    vhfChannel: 'VHF Kênh 16 & Tần số InReach 144.800 MHz'
  }
];

export const INITIAL_GEAR_LIST: GearItem[] = [
  // Trang phục
  { id: 'g1', name: 'Áo khoác gió 3 lớp chống thấm (Gore-Tex)', category: 'Trang Phục Dã Ngoại', checked: true, essential: true },
  { id: 'g2', name: 'Quần trekking mau khô co giãn 4 chiều', category: 'Trang Phục Dã Ngoại', checked: true, essential: true },
  { id: 'g3', name: 'Giày leo núi cổ lửng, đế gai Vibram bám đá', category: 'Trang Phục Dã Ngoại', checked: true, essential: true },
  { id: 'g4', name: 'Khăn rằn dã ngoại & Găng tay bảo hộ leo dốc', category: 'Trang Phục Dã Ngoại', checked: false },
  { id: 'g5', name: 'Bộ đồ lót nhiệt Merino giữ ấm ban đêm', category: 'Trang Phục Dã Ngoại', checked: true },

  // Thiết bị sinh tồn
  { id: 'g6', name: 'Lều 2 lớp chịu gió bão & đệm cách nhiệt mặt đất', category: 'Thiết Bị Sinh Tồn & Trại', checked: true, essential: true },
  { id: 'g7', name: 'Túi ngủ lông vũ chịu nhiệt độ cực hạn 5°C', category: 'Thiết Bị Sinh Tồn & Trại', checked: true, essential: true },
  { id: 'g8', name: 'Đèn pin đội đầu chống nước & còi cứu sinh khẩn cấp', category: 'Thiết Bị Sinh Tồn & Trại', checked: true, essential: true },
  { id: 'g9', name: 'Bếp dã ngoại mini, bật lửa chống gió & bình lọc nước', category: 'Thiết Bị Sinh Tồn & Trại', checked: false },
  { id: 'g10', name: 'Gậy trekking hợp kim carbon trợ lực dốc đứng', category: 'Thiết Bị Sinh Tồn & Trại', checked: true },

  // Y tế & Sơ cứu
  { id: 'g11', name: 'Túi sơ cứu chuẩn quốc tế (Băng ép, gạc, sát khuẩn)', category: 'Y Tế & Sơ Cứu', checked: true, essential: true },
  { id: 'g12', name: 'Thuốc chống sốc nhiệt, điện giải Oresol & men tiêu hóa', category: 'Y Tế & Sơ Cứu', checked: true, essential: true },
  { id: 'g13', name: 'Xịt đuổi côn trùng rừng sâu & Thuốc bôi dị ứng', category: 'Y Tế & Sơ Cứu', checked: false },
  { id: 'g14', name: 'Viên khử khuẩn nước sinh tồn Aquatabs', category: 'Y Tế & Sơ Cứu', checked: true },

  // Điện tử
  { id: 'g15', name: 'Pin sạc dự phòng 20.000mAh chuẩn quân đội', category: 'Điện Tử & Chống Nước', checked: true, essential: true },
  { id: 'g16', name: 'Túi chống nước Dry Bag 20L bảo vệ thiết bị', category: 'Điện Tử & Chống Nước', checked: false, essential: true },
  { id: 'g17', name: 'Máy định vị GPS vệ tinh Garmin InReach', category: 'Điện Tử & Chống Nước', checked: true },
  { id: 'g18', name: 'Bộ đàm cự ly xa VHF 5W tần số khẩn cấp', category: 'Điện Tử & Chống Nước', checked: false }
];

export const PRESET_ITINERARY_DAYS: ItineraryDay[] = [
  {
    id: 'day-1',
    dayNumber: 1,
    title: 'Hà Nội — Thung Lũng Mai Châu',
    route: 'Hà Nội → Hòa Bình → Dốc Cun → Mai Châu',
    distance: '140 km (~3h45m)',
    summary: 'Xuất phát hướng Hòa Bình, vượt dốc Cun, đón nắng chiều bản Lác và đạp xe ngắm thung lũng lúa nếp nương hữu cơ.',
    activities: [
      { time: '07:30', title: 'Xuất phát từ Hà Nội, thưởng thức bún chả cổ truyền', type: 'cultural' },
      { time: '11:30', title: 'Check-in ngắm toàn cảnh đèo Thung Khe mờ sương trắng', type: 'photo' },
      { time: '14:30', title: 'Đạp xe địa hình xuyên 4 bản người Thái Trắng (14km)', type: 'bike' },
      { time: '18:30', title: 'Thưởng thức mâm cơm lam gà đồi & nghỉ tại bản Pom Coọng', type: 'stay' }
    ],
    meals: '2 Bữa ăn (Trưa, Tối)',
    accommodation: 'Nhà sàn gỗ Pom Coọng'
  },
  {
    id: 'day-2',
    dayNumber: 2,
    title: 'Vượt Đèo Thung Khe — Lên Đỉnh Tà Xùa',
    route: 'Mai Châu → Mộc Châu → Phà Vạn Yên → Bắc Yên → Tà Xùa',
    distance: '165 km (~4h30m)',
    summary: 'Băng qua sương mù Đá Trắng, vượt sông Đà hùng vĩ qua phà Vạn Yên để tiến vào đại ngàn Bắc Yên, cắm trại dựng lều trên đỉnh Gió.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBn6gtFLFTmT1jA3O-7h7lt9rBMcUf9K9ayZRtzT2EVVSMAHAYYw24H6zmI1cWjkdOvxx_dxMW1FcWFs9hpYsZXrMSqsmnrHH8UfsHk01176Dcrg2XqKdj80OnfzM9UpURIzXpILrSlisihq0c8ddGxRiUV0tvM0HbF006Xhgquy5dL8UxHmkKwnmDqYg1GAfsLAZML3uIGVPCCEYWHOrG1PzQkWDCcr6HBCYFKbFHjHrSCn0wQsfAr',
    imageCaption: 'Tỉ lệ biển mây dự báo: 88% (Điều kiện gió lý tưởng)',
    activities: [
      { time: '08:00', title: 'Vượt đèo sương Đá Trắng sang đất Phù Yên', type: 'trek' },
      { time: '12:00', title: 'Ăn trưa cá nướng sông Đà tại thị trấn Bắc Yên', type: 'cultural' },
      { time: '15:30', title: 'Chinh phục dốc Tà Xùa, ghé mỏm cá heo & cây táo mèo cô đơn', type: 'photo' },
      { time: '18:00', title: 'Dựng lều cắm trại trên Đỉnh Gió & đốt lửa tiệc nướng', type: 'stay' }
    ],
    meals: '3 Bữa ăn',
    accommodation: 'Lều cắm trại Di Sản Việt hoặc Homestay Mây'
  },
  {
    id: 'day-3',
    dayNumber: 3,
    title: 'Sống Lưng Khủng Long — Thác Nước Tà Xùa',
    route: 'Tà Xùa → Háng Đồng → Sống Lưng Khủng Long → Trạm Tấu',
    distance: 'Trek 12 km (Độ cao tăng 740m)',
    summary: 'Bình minh lúc 05:15 săn biển mây vần vũ tại Háng Đồng. Chinh phục sống lưng khủng long hiểm trở và hạ trại ven suối nước rêu phong.',
    activities: [
      { time: '05:15', title: 'Đón bình minh biển mây đỉnh Háng Đồng rực rỡ', type: 'photo' },
      { time: '08:30', title: 'Trek dọc sống lưng khủng long gờ đá hẹp (Cần gậy bám)', type: 'warning' },
      { time: '13:00', title: 'Khảo sát thảm rêu cổ thụ và dòng suối ngầm nguyên sinh', type: 'trek' },
      { time: '17:30', title: 'Nghỉ dưỡng tắm khoáng nóng thư giãn tại Trạm Tấu', type: 'stay' }
    ],
    meals: '3 Bữa dã ngoại',
    accommodation: 'Ecolodge Suối Khoáng Nóng'
  },
  {
    id: 'day-4',
    dayNumber: 4,
    title: 'Chợ Phiên Vùng Cao — Hạ Sơn Về Thủ Đô',
    route: 'Trạm Tấu → Nghĩa Lộ → Suối Giàng → Hà Nội',
    distance: '210 km (~5h00m)',
    summary: 'Thưởng thức cà phê bản địa trong sương, ghé chợ phiên H\'Mông mua thảo quả, chè Shan tuyết cổ thụ và hồi quy Hà Nội trước 19:00.',
    activities: [
      { time: '07:00', title: 'Thưởng thức chè Shan Tuyết cổ thụ 300 tuổi Suối Giàng', type: 'cultural' },
      { time: '10:00', title: 'Tham quan chợ phiên vùng cao Mường Lò', type: 'photo' },
      { time: '13:00', title: 'Dùng bữa trưa thịt lợn cắp nách & nếp Tú Lệ', type: 'cultural' },
      { time: '18:30', title: 'Về tới Hà Nội an toàn, kết thúc hành trình viễn du', type: 'stay' }
    ],
    meals: '2 Bữa ăn (Sáng, Trưa)',
    accommodation: 'Hồi quy Hà Nội'
  }
];

export const PANORAMA_SHOWCASES = [
  {
    id: 'pano-hoang-lien',
    title: 'Toàn Cảnh Hoàng Liên Sơn & Thung Lũng Mường Hoa',
    subtitle: 'Ghép 9 tấm RAW • 148 Megapixels • Tỷ lệ 21:8',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMLNuqxWbryGMVFAM8jf0YQEpaXki-tryxd5pyx7c-Ommy2dq4YsO0QQv6xbzN6TSGj5n_HewmTsbw7eJDOkSNuvBTqFuiPVUsSFcfd8J88lvKY_WzmO0bGhZuqq1bt319B_9uFgiE7YHJ4bNnus4c2FP_7PMsKkTGeeF5gxLvJALmgQJHUfGtRdqaysj2h7A0Cxo50JqMWglZK_5gHbgiJ0eP7QDOf83gvGyN58c8CbYR-Cg_Gvbp',
    camera: 'Sony A7R V + FE 16-35mm F/2.8 GM II',
    exif: 'Ghép 9 frame • f/9 • 1/200s • ISO 80',
    coordinates: '22°18\' N, 103°50\' E',
    bestSeason: 'Tháng 9 - Tháng 10',
    hotspots: [
      { id: 1, title: 'Đỉnh Fansipan 3.143m', desc: 'Nóc nhà Đông Dương ngập tràn biển mây', x: '22%', y: '30%' },
      { id: 2, title: 'Rừng Nguyên Sinh Đỗ Quyên', desc: 'Thảm thực vật ôn đới độc đáo trên 2.600m', x: '56%', y: '35%' },
      { id: 3, title: 'Bản Mường Hoa & Cát Cát', desc: 'Ruộng bậc thang di sản mùa lúa chín vàng', x: '78%', y: '65%' }
    ]
  },
  {
    id: 'pano-ha-giang',
    title: 'Hẻm Vực Tu Sản & Dòng Nho Quế Màu Ngọc Bích',
    subtitle: 'Ghép 5 tấm RAW • 95 Megapixels • Tỷ lệ 2.8:1',
    image: 'https://lh3.googleusercontent.com/aida/AEtjO1VbwjTyjsNJ-jJPIMncuFrIeO0-u6M8TeYfZFJDr0ySzWuNVrEkNXu92UGAmrpxGsYGfP13MxRnwapAO-Kj0c1vkwKpvaPDVoAA_sZSB2cIxpGyMhrkScsdzk8FPanUC5HQB6L_Kp5apVunHk7En_U6lq4YwcWJLlji0xkG9rZU-tcv96UMvfDNe7J6YOVkgm4d1dQG2pd5uYDcTyfH24VHqfNggoByeSQrND1TL-fIWMnnR-NIKikuGts',
    camera: 'Carl Zeiss 15mm f/4 Distagon',
    exif: 'f/11 • 1/160s • ISO 100',
    coordinates: '23°14\' N, 105°24\' E',
    bestSeason: 'Tháng 10 - Tháng 12',
    hotspots: [
      { id: 1, title: 'Đèo Mã Pí Lèng', desc: 'Đệ nhất hùng quan hiểm trở Bắc Bộ', x: '35%', y: '40%' },
      { id: 2, title: 'Hẻm Vực Tu Sản', desc: 'Vực sâu gần 1.000m giữa vách đá', x: '60%', y: '60%' }
    ]
  },
  {
    id: 'pano-tam-giang',
    title: 'Ráng Chiều Hoàng Hôn Trên Phá Tam Giang Cố Đô',
    subtitle: 'Ghép 6 tấm RAW • 110 Megapixels • Tỷ lệ 3:1',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCd_lZCVrEeR0Lk9ajc3E00v5n8ykC-UiepgzUauyWNgU8nuGZolZEKPSwA7AJ3zRFQ1TL5Kre3Oz-d1Z0dmSGJmYh-ZM6fUaXUGhLMibpOh3AYvAbIOJbw3fcGzwh-QWN78izmhScu5Ed8r5vN2O_3D5sjOQzsmaWswzm2_fg5ifTEEcyA-GmBZ2WPW8L7n4VhFaYhL0CZiyY-dMttExqsA-PKEZQarufPdSNaQmkqYtfKjCYcIpJn',
    camera: 'Nikkor 24-70mm f/2.8S',
    exif: 'f/8 • 1/320s • ISO 64',
    coordinates: '16°35\' N, 107°31\' E',
    bestSeason: 'Tháng 4 - Tháng 8',
    hotspots: [
      { id: 1, title: 'Bến Thuyền Chài Đầm Chuồn', desc: 'Ngư dân tung lưới rực rỡ dưới ráng tím', x: '50%', y: '50%' }
    ]
  }
];

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'prod-cam-nang-bia-cung',
    name: 'Cẩm Nang Di Sản & Cung Đường Thực Địa Việt Nam (Ấn bản Bìa Cứng)',
    subtitle: '360 trang ảnh khổ lớn • Giấy mỹ thuật chống ẩm',
    category: 'handbook',
    price: 420000,
    originalPrice: 490000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDm8ZHTRNEGVJyVyaJJLjP86h95SoZlhGeZ7RjOdI6ItLWj1ueQtT9h1Gxod_9LSwH56nBaj0g3j3-0TOUkPsefonAp81InRg3mbj6ifwcyCAr0cxwfswSWrydxcE7AFgn1szt4Kqy5uklvvx1tdcEB6T2LUAHBGE_RY12YPt7t5j7-tFdrmGEn4qFBmuQK2Ds2YJVhDDlj9fC-yKfiTF1QUp7SRzwbMczhrKHuq-XxYL8S5-klAG0Dn6GjQ8dv-hyNJQ',
    origin: 'Biên tập Di Sản Việt',
    description: 'Tuyển tập ký sự, tọa độ GPS chuẩn WGS84 và 24 tuyến đi bộ di sản từ Hoàng Liên Sơn đến Côn Đảo kèm phụ lục ảnh tư liệu độc quyền.',
    specs: ['Khổ 21 × 27 cm', 'Kèm mã tải 24 file GPX', 'Bìa vải linen dập chìm'],
    inStock: 28,
    badge: 'Bán chạy nhất'
  },
  {
    id: 'prod-ban-do-tyvek',
    name: 'Bộ 6 Bản Đồ Địa Hình Chống Thấm WGS84 (Bắc Bộ & Trường Sơn)',
    subtitle: 'Chất liệu giấy Tyvek không rách • Tỷ lệ 1:50.000',
    category: 'handbook',
    price: 285000,
    image: 'https://lh3.googleusercontent.com/aida/AEtjO1VbwjTyjsNJ-jJPIMncuFrIeO0-u6M8TeYfZFJDr0ySzWuNVrEkNXu92UGAmrpxGsYGfP13MxRnwapAO-Kj0c1vkwKpvaPDVoAA_sZSB2cIxpGyMhrkScsdzk8FPanUC5HQB6L_Kp5apVunHk7En_U6lq4YwcWJLlji0xkG9rZU-tcv96UMvfDNe7J6YOVkgm4d1dQG2pd5uYDcTyfH24VHqfNggoByeSQrND1TL-fIWMnnR-NIKikuGts',
    origin: 'Trung tâm Dữ liệu Thực địa',
    description: 'Thể hiện chi tiết đường đồng mức, nguồn nước, trạm kiểm lâm và vùng sóng VHF cho các cung Fansipan, Bạch Mộc, Đồng Văn và Phong Nha.',
    specs: ['Chống nước 100%', 'Chịu gấp 10.000 lần', 'Đánh dấu 48 điểm trại'],
    inStock: 42
  },
  {
    id: 'prod-balo-karst-35l',
    name: 'Balo Thám Hiểm Karst 35L Chống Nước IPX6',
    subtitle: 'Khung hợp kim nhôm trợ lực • Đai gài gậy & túi nước',
    category: 'gear',
    price: 1890000,
    originalPrice: 2150000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEFargSxD072aLssh8a1d06fF0QCe0B0tCqtCYgQxI0B7Rt7dsYY0HCA684MgeduQvMGsJUV_oY9KlAoCVZiP-iai57C39kCRDcTscLAqnwRTWFA5olgahPBOXJo8p3kf0tvHtJomo-AlwoJgMMqM56i5VjpwX0qlWISoyNHW7OqsrEFofUiB1z9w1817S0qbWtAn2IQc0rga9_DP9Veu9p-UVAFkanav0T_4EAjCxVsoKpqaaq3xX5F65vdg6omRXOQ',
    origin: 'Thiết kế Thực Địa Việt',
    description: 'Trang bị vải Ripstop 420D phủ TPU hàn nhiệt đường may, bảo vệ máy ảnh và đồ khô an toàn khi lội suối Tú Làn hay đi dưới mưa rừng Tây Bắc.',
    specs: ['Dung tích 35L', 'Trọng lượng 1.05 kg', 'Kèm áo trùm mưa phản quang'],
    inStock: 14,
    badge: 'Chuẩn thám hiểm'
  },
  {
    id: 'prod-tui-ngu-hoang-lien',
    name: 'Túi Ngủ Lông Vũ Siêu Nhẹ Hoàng Liên (5°C)',
    subtitle: 'Vỏ nylon chống sương muối • Nén gọn 1.2L',
    category: 'gear',
    price: 1450000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBn6gtFLFTmT1jA3O-7h7lt9rBMcUf9K9ayZRtzT2EVVSMAHAYYw24H6zmI1cWjkdOvxx_dxMW1FcWFs9hpYsZXrMSqsmnrHH8UfsHk01176Dcrg2XqKdj80OnfzM9UpURIzXpILrSlisihq0c8ddGxRiUV0tvM0HbF006Xhgquy5dL8UxHmkKwnmDqYg1GAfsLAZML3uIGVPCCEYWHOrG1PzQkWDCcr6HBCYFKbFHjHrSCn0wQsfAr',
    origin: 'Trang Bị Vùng Cao',
    description: 'Giữ ấm tối ưu cho các đêm cắm trại săn mây ở Tà Xùa, Bạch Mộc Lương Tử và đỉnh Fansipan với trọng lượng chỉ 780 gram.',
    specs: ['Ngưỡng thoải mái 5°C', 'Lông vũ tự nhiên 800FP', 'Khóa kéo 2 chiều YKK'],
    inStock: 19
  },
  {
    id: 'prod-bo-so-cuu-wfa',
    name: 'Bộ Sơ Cứu & Sinh Tồn Dã Ngoại Chuẩn WFA (28 Món)',
    subtitle: 'Hộp chống va đập • Viên lọc nước & chăn nhiệt khẩn cấp',
    category: 'gear',
    price: 590000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8VN5okYCcISPX1xp5ituMGrDoNQKQIJ6sVfE65j_eBiRaI3p_6Fa7iWZ2ZUG1HpVIR_3hKzB6nrl9lkCzUx06j8pvwveX7dWK2MIqoVLhbWrkqn-WGObw-4vZQZQ7m4tVJ4bmrGbY8U9VXUwk-Fu8FiAMeG1bbJh7MINt61dvVZYWWdJJJ4ezgSvKvuvU4RuVjaZ7C-gkDSTLqIAzovqBpDe09AazdhZ7TI4rgbz3xIyNjUDnLSte',
    origin: 'Y Tế Thực Địa',
    description: 'Đầy đủ băng ép cầm máu, thuốc sát khuẩn, chăn giữ nhiệt Mylar, còi tần số cao 120dB và vỉ viên lọc nước Aquatabs.',
    specs: ['28 vật tư thiết yếu', 'Trọng lượng 420g', 'Kèm thẻ hướng dẫn sơ cứu'],
    inStock: 35
  },
  {
    id: 'prod-khan-lanh-lung-tam',
    name: 'Khăn Thổ Cẩm Lanh Nhuộm Chàm Lũng Tám Thủ Công',
    subtitle: 'Dệt tay 100% sợi lanh bản địa • Vẽ hoa văn sáp ong',
    category: 'craft',
    price: 480000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVTRYl9mgskF7t87Mx3ZhpCma4oO4if-CFwpkmPf34LCpQX2pnbzqbyymo3o4aFWlSYdOOM5utjASGszbxeTpzUs9VEfkeadVaBUxAxT5vuwksSDQtBtBc7jl-ge4mUDhttb5y9LcTuloTLtsUKO6QdxjADKxCrzNSWvy2i0eGQoS8ZkhsW2tspTOxBxhFwMB48bDaycXdMBSxnV2mR4khvZBpypo_CQb2JnGU02iZPQXTKiarPVqt',
    origin: 'Hợp tác xã Lũng Tám • Hà Giang',
    description: 'Mỗi chiếc khăn được dệt và nhuộm chàm tự nhiên qua hơn 30 công đoạn trong 3 tuần, đóng góp trực tiếp 70% doanh thu cho nghệ nhân H’Mông.',
    specs: ['Kích thước 45 × 180 cm', '100% lanh nhuộm chàm', 'Kèm thẻ tên nghệ nhân'],
    inStock: 16,
    badge: 'Thủ công bản địa'
  },
  {
    id: 'prod-tra-shan-tuyet',
    name: 'Trà Shan Tuyết Cổ Thụ Suối Giàng 300 Năm (Hộp Thiếc 200g)',
    subtitle: 'Thu hái thủ công ở độ cao 1.400m • Vụ Xuân 2025',
    category: 'craft',
    price: 640000,
    originalPrice: 720000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEnbn-m8GIs-R02rX8DOnUX3uE8C6ncNXjUhZ9qgUq27ERhbMCDDOvsPGwjHrhZguqqckz_31uuVQk5slTf-axqZVEogelZuh4hffvUYE3Bh0tpc4LiEWdUVjgzhnIuT1G7me1277xPyEfrNU0pe9Ajj1hlkuC2rXYjnGo-R2khXagkzN9EEcNf0JRP5BT2FBnRy5jtFAE0vRorJaHdLLoKXDRhywTDOJFaMCjvnwL1jRvbj3zjkPO',
    origin: 'Suối Giàng • Yên Bái',
    description: 'Búp trà một tôm hai lá phủ lớp tuyết trắng mịn từ những gốc chè cổ thụ trên núi cao, vị ngọt hậu sâu và hương cốm non thanh tao.',
    specs: ['Khối lượng tịnh 200g', 'Hộp thiếc 2 lớp kín khí', 'Thu hái hữu cơ tự nhiên'],
    inStock: 24
  },
  {
    id: 'prod-the-qua-tang-di-san',
    name: 'Thẻ Quà Tặng Trải Nghiệm Di Sản & Cắm Trại Bền Vững',
    subtitle: 'Áp dụng cho mọi tour trải nghiệm & workshop thực địa',
    category: 'voucher',
    price: 1000000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBV1VKC8Rz6QXvPzd5TwEedZQfliG1h31VKk6g95JHb5H3cmhHAWLHRW4nxQn1O9TshcmziwJ-JD_Q3fMdjhjzLSG3OrACsnhVJr2aywj2KCc6jTuIqY5D_bFiprM7UwgRB4bk-kEtIXwyAu5oHSE1p9BFJqxvAIKvgZBdlxmJ0WRPKTabwKIiQXOkzEpRslMtaHKzZb6ulllqZ_uVl2O8Jtha8SOgbR5v78TGjgXo1sC1pXGBNmkJV',
    origin: 'Hệ thống Di Sản Việt',
    description: 'Món quà ý nghĩa dành tặng bạn bè yêu thiên nhiên. Có hiệu lực 12 tháng cho toàn bộ hành trình cắm trại, workshop sinh tồn và du lịch cộng đồng.',
    specs: ['Gửi mã điện tử & thẻ giấy', 'Hạn dùng 12 tháng', 'Đổi lịch miễn phí 1 lần'],
    inStock: 50,
    badge: 'Quà tặng linh hoạt'
  }
];
