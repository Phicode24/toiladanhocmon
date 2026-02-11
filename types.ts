
export enum CategoryType {
  // Nhóm 1: ĂN UỐNG & HẸN HÒ
  QUAN_NHAU = 'QUAN_NHAU',
  TRA_SUA_AN_VAT = 'TRA_SUA_AN_VAT',
  QUAN_AN_GIA_DINH = 'QUAN_AN_GIA_DINH',
  CAFE_CHILL = 'CAFE_CHILL',
  TOP_HOTTREND = 'TOP_HOTTREND',
  
  // Nhóm 2: DỊCH VỤ THIẾT YẾU
  SUA_DIEN_NUOC = 'SUA_DIEN_NUOC',
  SUA_MAY_LANH = 'SUA_MAY_LANH',
  SUA_XE_VA_XE = 'SUA_XE_VA_XE',
  SHIPPER_DIA_PHUONG = 'SHIPPER_DIA_PHUONG',
  Y_TE_NHA_THUOC = 'Y_TE_NHA_THUOC',
  PHOTOCOPY_IN_AN = 'PHOTOCOPY_IN_AN',

  // Nhóm 3: DỊCH VỤ ĐỜI SỐNG
  SPA_LAM_DEP = 'SPA_LAM_DEP',
  GYM_YOGA_THE_THAO = 'GYM_YOGA_THE_THAO',
  STUDIO_CHUP_ANH = 'STUDIO_CHUP_ANH',
  GIAT_UI_VE_SINH = 'GIAT_UI_VE_SINH',
  HOMESTAY_THUE_PHONG = 'HOMESTAY_THUE_PHONG',

  // Nhóm 4: MUA SẮM & TIỆN ÍCH
  SIEU_THI_MINI = 'SIEU_THI_MINI',
  SHOP_THOI_TRANG = 'SHOP_THOI_TRANG',
  SHOP_PHU_KIEN = 'SHOP_PHU_KIEN',
  DIEN_MAY_GIA_DUNG = 'DIEN_MAY_GIA_DUNG',
  CUA_HANG_TIEN_LOI = 'CUA_HANG_TIEN_LOI',

  // Nhóm 5: GIẢI TRÍ & TRẢI NGHIỆM
  KHU_VUI_CHOI = 'KHU_VUI_CHOI',
  BIDA_GAME_BOWLING = 'BIDA_GAME_BOWLING',
  CHECKIN_SONG_AO = 'CHECKIN_SONG_AO',
  CAFE_THU_CUNG = 'CAFE_THU_CUNG',
  WORKSHOP_EVENT = 'WORKSHOP_EVENT'
}

export interface LocationImage {
  id: string;
  url: string;
  status: 'approved' | 'pending';
  uploadedAt: number;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  createdAt: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  provider: 'google' | 'facebook';
  favorites: string[]; // List of location IDs
  role?: 'admin' | 'user';
}

export interface Location {
  id: string;
  name: string;
  category: CategoryType;
  lat: number;
  lng: number;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  address: string;
  images: LocationImage[];
  status: 'approved' | 'pending' | 'deleted' | 'pending_delete';
  contact: {
    phone?: string;
    facebook?: string;
    messenger?: string;
    zalo?: string;
  };
  openingHours?: string;
}

export interface MapState {
  center: [number, number];
  zoom: number;
}
