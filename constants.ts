
import { CategoryType, Location, Review } from './types';

export const HOC_MON_CENTER: [number, number] = [10.8844, 106.5895];

export const CATEGORY_GROUPS = {
  GROUP_1: { 
    label: 'ĂN UỐNG & HẸN HÒ', 
    icon: '🍜',
    color: '#ef4444', 
    categories: [
      CategoryType.QUAN_NHAU, 
      CategoryType.TRA_SUA_AN_VAT, 
      CategoryType.QUAN_AN_GIA_DINH, 
      CategoryType.CAFE_CHILL
    ] 
  },
  GROUP_2: { 
    label: 'DỊCH VỤ THIẾT YẾU', 
    icon: '🛠️',
    color: '#3b82f6', 
    categories: [
      CategoryType.SUA_DIEN_NUOC, 
      CategoryType.SUA_MAY_LANH, 
      CategoryType.SUA_XE_VA_XE, 
      CategoryType.SHIPPER_DIA_PHUONG, 
      CategoryType.Y_TE_NHA_THUOC, 
      CategoryType.PHOTOCOPY_IN_AN
    ] 
  },
  GROUP_3: { 
    label: 'DỊCH VỤ ĐỜI SỐNG', 
    icon: '🌿',
    color: '#10b981', 
    categories: [
      CategoryType.SPA_LAM_DEP, 
      CategoryType.GYM_YOGA_THE_THAO, 
      CategoryType.STUDIO_CHUP_ANH, 
      CategoryType.GIAT_UI_VE_SINH, 
      CategoryType.HOMESTAY_THUE_PHONG
    ] 
  },
  GROUP_4: { 
    label: 'MUA SẮM & TIỆN ÍCH', 
    icon: '🛍️',
    color: '#a855f7', 
    categories: [
      CategoryType.SIEU_THI_MINI, 
      CategoryType.SHOP_THOI_TRANG, 
      CategoryType.SHOP_PHU_KIEN, 
      CategoryType.DIEN_MAY_GIA_DUNG, 
      CategoryType.CUA_HANG_TIEN_LOI
    ] 
  },
  GROUP_5: { 
    label: 'GIẢI TRÍ & TRẢI NGHIỆM', 
    icon: '🎯',
    color: '#f59e0b', 
    categories: [
      CategoryType.KHU_VUI_CHOI, 
      CategoryType.BIDA_GAME_BOWLING, 
      CategoryType.CHECKIN_SONG_AO, 
      CategoryType.CAFE_THU_CUNG, 
      CategoryType.WORKSHOP_EVENT
    ] 
  },
};

export const CATEGORY_LABELS: Record<CategoryType, string> = {
  [CategoryType.QUAN_NHAU]: 'Quán nhậu HOT',
  [CategoryType.TRA_SUA_AN_VAT]: 'Trà sữa & Ăn vặt',
  [CategoryType.QUAN_AN_GIA_DINH]: 'Quán ăn gia đình',
  [CategoryType.CAFE_CHILL]: 'Cafe chill – check-in',
  [CategoryType.TOP_HOTTREND]: 'TOP Hottrend',
  [CategoryType.SUA_DIEN_NUOC]: 'Sửa điện – nước',
  [CategoryType.SUA_MAY_LANH]: 'Sửa máy lạnh',
  [CategoryType.SUA_XE_VA_XE]: 'Sửa xe – vá xe',
  [CategoryType.SHIPPER_DIA_PHUONG]: 'Shipper địa phương',
  [CategoryType.Y_TE_NHA_THUOC]: 'Y tế – Nhà thuốc',
  [CategoryType.PHOTOCOPY_IN_AN]: 'Photocopy – In ấn',
  [CategoryType.SPA_LAM_DEP]: 'Spa – Làm đẹp',
  [CategoryType.GYM_YOGA_THE_THAO]: 'Gym – Yoga – Thể thao',
  [CategoryType.STUDIO_CHUP_ANH]: 'Studio chụp ảnh',
  [CategoryType.GIAT_UI_VE_SINH]: 'Giặt ủi – Vệ sinh',
  [CategoryType.HOMESTAY_THUE_PHONG]: 'Homestay – Thuê phòng',
  [CategoryType.SIEU_THI_MINI]: 'Siêu thị mini',
  [CategoryType.SHOP_THOI_TRANG]: 'Shop thời trang',
  [CategoryType.SHOP_PHU_KIEN]: 'Shop phụ kiện',
  [CategoryType.DIEN_MAY_GIA_DUNG]: 'Điện máy – Gia dụng',
  [CategoryType.CUA_HANG_TIEN_LOI]: 'Cửa hàng tiện lợi',
  [CategoryType.KHU_VUI_CHOI]: 'Khu vui chơi',
  [CategoryType.BIDA_GAME_BOWLING]: 'Bida – Game – Bowling',
  [CategoryType.CHECKIN_SONG_AO]: 'Khu check-in sống ảo',
  [CategoryType.CAFE_THU_CUNG]: 'Cafe thú cưng',
  [CategoryType.WORKSHOP_EVENT]: 'Workshop – Event'
};

const createLoc = (id: string, name: string, cat: CategoryType, lat: number, lng: number, addr: string, rating?: number, openingHours?: string): Location => ({
  id, name, category: cat, lat, lng, rating: rating || 5.0,
  reviewCount: 1,
  reviews: [
    {
      id: `rev_${id}`,
      userName: 'Dân Hóc Môn Chính Gốc',
      rating: rating || 5.0,
      comment: 'Địa điểm rất ok, phục vụ nhiệt tình, giá cả hợp lý cho người dân khu vực.',
      createdAt: Date.now() - Math.floor(Math.random() * 10000000)
    }
  ],
  address: addr, status: 'approved',
  images: [{ id: `img_${id}`, url: `https://picsum.photos/seed/${id}/800/600`, status: 'approved', uploadedAt: Date.now() }],
  contact: { phone: '09' + Math.floor(10000000 + Math.random() * 90000000), zalo: 'https://zalo.me', facebook: 'https://facebook.com' },
  openingHours: openingHours || '08:00 - 22:00'
});

export const INITIAL_LOCATIONS: Location[] = [
  // --- NHÓM 1: ĂN UỐNG & HẸN HÒ ---
  createLoc('qn_1', 'Quán Nhậu 18 Thôn', CategoryType.QUAN_NHAU, 10.8756, 106.5862, 'Phan Văn Hớn, Hóc Môn', 5.0, '15:00 - 23:00'),
  createLoc('qn_2', 'Quán Nhậu Đèn Dầu', CategoryType.QUAN_NHAU, 10.8870, 106.5910, 'Song Hành QL22, Hóc Môn', 4.9, '16:30 - 02:00'),
  createLoc('qn_3', 'Lẩu Dê 45 - Hóc Môn', CategoryType.QUAN_NHAU, 10.8825, 106.5885, 'Nguyễn Ảnh Thủ, Hóc Môn', 4.8, '10:00 - 22:00'),

  createLoc('ts_1', 'Trà Sữa Nhà Làm Bà Ba', CategoryType.TRA_SUA_AN_VAT, 10.8840, 106.5910, 'Lý Nam Đế, Hóc Môn', 4.7),
  createLoc('ts_2', 'Ăn Vặt Cầu Lớn', CategoryType.TRA_SUA_AN_VAT, 10.8812, 106.5935, 'Đặng Thúc Vịnh, Hóc Môn', 4.6, '14:00 - 22:00'),
  createLoc('ts_3', 'Tiệm Gà Rán & Trà Sữa Bin', CategoryType.TRA_SUA_AN_VAT, 10.8858, 106.5898, 'Lê Thị Hà, Hóc Môn', 4.5),

  createLoc('gd_1', 'Cơm Niêu Gia Đình HM', CategoryType.QUAN_AN_GIA_DINH, 10.8810, 106.5850, 'Quốc lộ 22, Hóc Môn', 4.8, '10:00 - 21:00'),
  createLoc('gd_2', 'Lẩu Cá Kèo HM', CategoryType.QUAN_AN_GIA_DINH, 10.8795, 106.5875, 'Trần Văn Mười, Hóc Môn', 4.7),
  createLoc('gd_3', 'Bò Tơ Tây Ninh HM', CategoryType.QUAN_AN_GIA_DINH, 10.8835, 106.5940, 'Tô Ký, Hóc Môn', 4.6),

  createLoc('cf_1', 'Mây Cafe Chill', CategoryType.CAFE_CHILL, 10.8890, 106.5950, 'Lê Thị Hà, Hóc Môn', 4.9, '07:00 - 22:00'),
  createLoc('cf_2', 'Xưởng Cafe Chill Out', CategoryType.CAFE_CHILL, 10.8848, 106.5822, 'Phan Văn Hớn, Hóc Môn', 4.8),
  createLoc('cf_3', 'The Coffee House HM', CategoryType.CAFE_CHILL, 10.8925, 106.5880, 'Bùi Công Trừng, Hóc Môn', 4.7),

  createLoc('ht_1', 'Bún Đậu Hottrend', CategoryType.TOP_HOTTREND, 10.8830, 106.5890, 'Nguyễn Ảnh Thủ, Hóc Môn', 5.0),
  createLoc('ht_2', 'Gà Rán Cấp Tốc', CategoryType.TOP_HOTTREND, 10.8855, 106.5915, 'Lý Thường Kiệt, Hóc Môn', 4.9),
  createLoc('ht_3', 'Mì Cay 7 Cấp Độ HM', CategoryType.TOP_HOTTREND, 10.8818, 106.5882, 'Trịnh Thị Miếng, Hóc Môn', 4.8),

  // --- NHÓM 2: DỊCH VỤ THIẾT YẾU ---
  createLoc('sdn_1', 'Sửa Điện HM Toàn Cầu', CategoryType.SUA_DIEN_NUOC, 10.8860, 106.5900, 'Trung Chánh, Hóc Môn', 4.9),
  createLoc('sdn_2', 'Điện Nước Thành Công', CategoryType.SUA_DIEN_NUOC, 10.8820, 106.5920, 'Tân Xuân, Hóc Môn', 4.8),
  createLoc('sdn_3', 'Thợ Điện 24h Hóc Môn', CategoryType.SUA_DIEN_NUOC, 10.8780, 106.5850, 'Xuân Thới Đông, Hóc Môn', 5.0),

  createLoc('sml_1', 'Điện Lạnh Gia Bảo', CategoryType.SUA_MAY_LANH, 10.8810, 106.5880, 'Thới Tam Thôn, Hóc Môn', 4.8),
  createLoc('sml_2', 'Máy Lạnh Siêu Tốc', CategoryType.SUA_MAY_LANH, 10.8890, 106.5930, 'Nhị Bình, Hóc Môn', 4.7),
  createLoc('sml_3', 'Cơ Điện Lạnh HM', CategoryType.SUA_MAY_LANH, 10.8840, 106.5860, 'Đông Thạnh, Hóc Môn', 4.9),

  createLoc('sx_1', 'Vá Xe Lưu Động HM', CategoryType.SUA_XE_VA_XE, 10.8835, 106.5810, 'Quốc Lộ 22, Hóc Môn', 5.0),
  createLoc('sx_2', 'Tiệm Sửa Xe Anh Tuấn', CategoryType.SUA_XE_VA_XE, 10.8875, 106.5955, 'Nguyễn Văn Bứa, Hóc Môn', 4.8),
  createLoc('sx_3', 'Honda Head HM', CategoryType.SUA_XE_VA_XE, 10.8850, 106.5925, 'Trung Chánh, Hóc Môn', 4.7),

  createLoc('ship_1', 'Shipper Hóc Môn 24/7', CategoryType.SHIPPER_DIA_PHUONG, 10.8844, 106.5895, 'Chợ Hóc Môn', 5.0),
  createLoc('ship_2', 'Giao Hàng Siêu Tốc HM', CategoryType.SHIPPER_DIA_PHUONG, 10.8815, 106.5945, 'Phan Văn Hớn, Hóc Môn', 4.9),
  createLoc('ship_3', 'Đội Ship Nội Thành HM', CategoryType.SHIPPER_DIA_PHUONG, 10.8880, 106.5870, 'Trần Văn Mười, Hóc Môn', 4.8),

  createLoc('yt_1', 'Nhà Thu Thuốc Long Châu HM', CategoryType.Y_TE_NHA_THUOC, 10.8850, 106.5980, 'Lý Thường Kiệt, Hóc Môn', 4.9, '24/7'),
  createLoc('yt_2', 'Pharmacity Hóc Môn', CategoryType.Y_TE_NHA_THUOC, 10.8830, 106.5905, 'Lê Thị Hà, Hóc Môn', 4.8),
  createLoc('yt_3', 'Phòng Khám Đa Khoa HM', CategoryType.Y_TE_NHA_THUOC, 10.8865, 106.5945, 'Quốc Lộ 22, Hóc Môn', 4.7),

  createLoc('photo_1', 'In Ấn Photo HM 1', CategoryType.PHOTOCOPY_IN_AN, 10.8845, 106.5915, 'Nguyễn Ảnh Thủ, Hóc Môn', 4.8),
  createLoc('photo_2', 'In Nhanh Giá Rẻ HM', CategoryType.PHOTOCOPY_IN_AN, 10.8825, 106.5888, 'Đặng Thúc Vịnh, Hóc Môn', 4.7),
  createLoc('photo_3', 'Tiệm In Học Sinh', CategoryType.PHOTOCOPY_IN_AN, 10.8870, 106.5930, 'Bùi Công Trừng, Hóc Môn', 4.9),

  // --- NHÓM 3: DỊCH VỤ ĐỜI SỐNG ---
  createLoc('spa_1', 'Sen Spa & Beauty', CategoryType.SPA_LAM_DEP, 10.8855, 106.5910, 'Tân Thới Nhì, Hóc Môn', 4.9),
  createLoc('spa_2', 'Hồng Ngọc Spa', CategoryType.SPA_LAM_DEP, 10.8828, 106.5892, 'Lý Nam Đế, Hóc Môn', 4.8),
  createLoc('spa_3', 'Spa Thảo Mộc HM', CategoryType.SPA_LAM_DEP, 10.8872, 106.5942, 'Trịnh Thị Miếng, Hóc Môn', 4.7),

  createLoc('gym_1', 'Gym Hóc Môn Fitness', CategoryType.GYM_YOGA_THE_THAO, 10.8842, 106.5872, 'Phan Văn Hớn, Hóc Môn', 4.8),
  createLoc('gym_2', 'Yoga Tâm An HM', CategoryType.GYM_YOGA_THE_THAO, 10.8818, 106.5932, 'Đặng Thúc Vịnh, Hóc Môn', 4.9),
  createLoc('gym_3', 'Sân Bóng Đá HM', CategoryType.GYM_YOGA_THE_THAO, 10.8888, 106.5918, 'Thới Tam Thôn, Hóc Môn', 4.7),

  createLoc('studio_1', 'Studio Áo Cưới HM', CategoryType.STUDIO_CHUP_ANH, 10.8858, 106.5922, 'Lê Thị Hà, Hóc Môn', 4.9),
  createLoc('studio_2', 'Smile Studio HM', CategoryType.STUDIO_CHUP_ANH, 10.8832, 106.5882, 'Lý Thường Kiệt, Hóc Môn', 4.8),
  createLoc('studio_3', 'Tiệm Ảnh Kỷ Niệm', CategoryType.STUDIO_CHUP_ANH, 10.8878, 106.5958, 'Bùi Công Trừng, Hóc Môn', 4.7),

  createLoc('giat_1', 'Giặt Ủi Sạch HM', CategoryType.GIAT_UI_VE_SINH, 10.8848, 106.5902, 'Tân Xuân, Hóc Môn', 4.8),
  createLoc('giat_2', 'Vệ Sinh Nhà Cửa Pro', CategoryType.GIAT_UI_VE_SINH, 10.8818, 106.5862, 'Trung Chánh, Hóc Môn', 4.9),
  createLoc('giat_3', 'Giặt Sấy Tự Động HM', CategoryType.GIAT_UI_VE_SINH, 10.8868, 106.5932, 'Lê Lợi, Hóc Môn', 4.7),

  createLoc('home_1', 'Homestay Cánh Đồng', CategoryType.HOMESTAY_THUE_PHONG, 10.8898, 106.5968, 'Nhị Bình, Hóc Môn', 4.9),
  createLoc('home_2', 'Nhà Nghỉ HM Xanh', CategoryType.HOMESTAY_THUE_PHONG, 10.8828, 106.5848, 'Quốc Lộ 22, Hóc Môn', 4.7),
  createLoc('home_3', 'Phòng Trọ Giá Rẻ HM', CategoryType.HOMESTAY_THUE_PHONG, 10.8858, 106.5828, 'Bà Điểm, Hóc Môn', 4.6),

  // --- NHÓM 4: MUA SẮM & TIỆN ÍCH ---
  createLoc('siêu_1', 'Bách Hóa Xanh HM', CategoryType.SIEU_THI_MINI, 10.8845, 106.5915, 'Nguyễn Ảnh Thủ, Hóc Môn', 4.8),
  createLoc('siêu_2', 'WinMart+ Hóc Môn', CategoryType.SIEU_THI_MINI, 10.8825, 106.5885, 'Đặng Thúc Vịnh, Hóc Môn', 4.7),
  createLoc('siêu_3', 'Co.op Food Hóc Môn', CategoryType.SIEU_THI_MINI, 10.8875, 106.5935, 'Tô Ký, Hóc Môn', 4.9),

  createLoc('shop_1', 'Thời Trang Nam HM', CategoryType.SHOP_THOI_TRANG, 10.8848, 106.5908, 'Lê Thị Hà, Hóc Môn', 4.8),
  createLoc('shop_2', 'Tiệm Đồ Nữ Xinh', CategoryType.SHOP_THOI_TRANG, 10.8828, 106.5888, 'Lý Thường Kiệt, Hóc Môn', 4.9),
  createLoc('shop_3', 'Shop Trẻ Em HM', CategoryType.SHOP_THOI_TRANG, 10.8868, 106.5928, 'Trần Văn Mười, Hóc Môn', 4.7),

  createLoc('pk_1', 'Phụ Kiện Điện Thoại Pro', CategoryType.SHOP_PHU_KIEN, 10.8852, 106.5912, 'Nguyễn Ảnh Thủ, Hóc Môn', 4.9),
  createLoc('pk_2', 'Thế Giới Phụ Kiện HM', CategoryType.SHOP_PHU_KIEN, 10.8832, 106.5892, 'Phan Văn Hớn, Hóc Môn', 4.8),
  createLoc('pk_3', 'Shop Linh Kiện HM', CategoryType.SHOP_PHU_KIEN, 10.8872, 106.5942, 'Tô Ký, Hóc Môn', 4.7),

  createLoc('dm_1', 'Điện Máy Xanh HM', CategoryType.DIEN_MAY_GIA_DUNG, 10.8840, 106.5930, 'Quốc Lộ 22, Hóc Môn', 4.9),
  createLoc('dm_2', 'Gia Dụng Hóc Môn', CategoryType.DIEN_MAY_GIA_DUNG, 10.8810, 106.5870, 'Trần Văn Mười, Hóc Môn', 4.8),
  createLoc('dm_3', 'Chợ Đồ Cũ HM', CategoryType.DIEN_MAY_GIA_DUNG, 10.8880, 106.5950, 'Đông Thạnh, Hóc Môn', 4.6),

  createLoc('tl_1', 'Circle K Hóc Môn', CategoryType.CUA_HANG_TIEN_LOI, 10.8845, 106.5900, 'Trung Chánh, Hóc Môn', 4.8, '24/24'),
  createLoc('tl_2', 'GS25 Hóc Môn', CategoryType.CUA_HANG_TIEN_LOI, 10.8825, 106.5925, 'Tô Ký, Hóc Môn', 4.9, '24/24'),
  createLoc('tl_3', 'FamilyMart HM', CategoryType.CUA_HANG_TIEN_LOI, 10.8865, 106.5885, 'Nguyễn Ảnh Thủ, Hóc Môn', 4.7, '24/24'),

  // --- NHÓM 5: GIẢI TRÍ & TRẢI NGHIỆM ---
  createLoc('vui_1', 'Khu Vui Chơi Thiếu Nhi', CategoryType.KHU_VUI_CHOI, 10.8855, 106.5945, 'Trung Chánh, Hóc Môn', 4.8),
  createLoc('vui_2', 'Công Viên Cá Koi HM', CategoryType.KHU_VUI_CHOI, 10.8925, 106.5985, 'Xuân Thới Thượng, Hóc Môn', 5.0),
  createLoc('vui_3', 'Hồ Bơi Hóc Môn', CategoryType.KHU_VUI_CHOI, 10.8815, 106.5865, 'Thới Tam Thôn, Hóc Môn', 4.7),

  createLoc('bida_1', 'Bida Club Hóc Môn', CategoryType.BIDA_GAME_BOWLING, 10.8835, 106.5905, 'Lê Thị Hà, Hóc Môn', 4.9),
  createLoc('bida_2', 'Tiệm Game Net Pro HM', CategoryType.BIDA_GAME_BOWLING, 10.8865, 106.5925, 'Trung Chánh, Hóc Môn', 4.8),
  createLoc('bida_3', 'Bowling Center HM', CategoryType.BIDA_GAME_BOWLING, 10.8795, 106.5885, 'Phan Văn Hớn, Hóc Môn', 4.7),

  createLoc('ci_1', 'Vườn Lan HM Checkin', CategoryType.CHECKIN_SONG_AO, 10.8915, 106.5975, 'Nhị Bình, Hóc Môn', 4.9),
  createLoc('ci_2', 'Cánh Đồng Sen HM', CategoryType.CHECKIN_SONG_AO, 10.8805, 106.5755, 'Xuân Thới Thượng, Hóc Môn', 4.8),
  createLoc('ci_3', 'Bờ Kênh Chill HM', CategoryType.CHECKIN_SONG_AO, 10.8855, 106.6055, 'Đông Thạnh, Hóc Môn', 4.7),

  createLoc('tc_1', 'Pet Cafe Hóc Môn', CategoryType.CAFE_THU_CUNG, 10.8848, 106.5928, 'Lý Thường Kiệt, Hóc Môn', 4.8),
  createLoc('tc_2', 'Tiệm Mèo Chill HM', CategoryType.CAFE_THU_CUNG, 10.8828, 106.5898, 'Trung Chánh, Hóc Môn', 4.9),
  createLoc('tc_3', 'Cafe Cún Cưng HM', CategoryType.CAFE_THU_CUNG, 10.8878, 106.5948, 'Bùi Công Trừng, Hóc Môn', 4.7),

  createLoc('ws_1', 'Workshop Vẽ Tranh HM', CategoryType.WORKSHOP_EVENT, 10.8850, 106.5910, 'Tân Xuân, Hóc Môn', 5.0),
  createLoc('ws_2', 'Event Center Hóc Môn', CategoryType.WORKSHOP_EVENT, 10.8820, 106.5880, 'Lê Lợi, Hóc Môn', 4.8),
  createLoc('ws_3', 'Tiệm Làm Gốm HM', CategoryType.WORKSHOP_EVENT, 10.8880, 106.5940, 'Đặng Thúc Vịnh, Hóc Môn', 4.9),
];
