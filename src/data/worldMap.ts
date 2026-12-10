import { Building, DestructibleProp, NpcEntity, Vehicle } from '../types/game';
import { ISLAND_ORDER, ISLANDS } from './islands';
import { NATION_MISSION_ORDER, NATION_MISSIONS } from './nationMissions';
import { SHOPS } from './weaponsAndShops';

export const MAINLAND_WIDTH = 4800;
export const WORLD_WIDTH = 6050;
export const WORLD_MIN_Y = -1250;
export const WORLD_HEIGHT = 3350;
export const MAINLAND_HEIGHT = 2000;

export const NORTH_OCEAN_ZONE = {
  x: 0,
  y: -420,
  w: WORLD_WIDTH,
  h: 420,
};

export const ICELAND_ISLAND = {
  x: 520,
  y: -1160,
  w: 1760,
  h: 740,
};

export const NORTH_MAINLAND_PIER = {
  x: 1185,
  y: -45,
  w: 150,
  h: 85,
};

export const ICELAND_PIER = {
  x: 1185,
  y: -460,
  w: 150,
  h: 85,
};

export const ICELAND_PLAZA = {
  x: 1490,
  y: -790,
};

export const OCEAN_ZONE = {
  x: 0,
  y: 2000,
  w: WORLD_WIDTH,
  h: 420,
};

export const LONDON_ISLAND = {
  x: 160,
  y: 2420,
  w: 2880,
  h: 840,
};

export const MAINLAND_PIER = {
  x: 1185,
  y: 1965,
  w: 150,
  h: 85,
};

export const LONDON_PIER = {
  x: 1185,
  y: 2370,
  w: 150,
  h: 85,
};

export const BRUNEI_SEA_PIER = {
  x: 2660,
  y: 1975,
  w: 560,
  h: 95,
};

export const TIMOR_SEA_PIER = {
  x: 4270,
  y: 1975,
  w: 150,
  h: 80,
};

export const LONDON_PLAZA = {
  x: 1260,
  y: 2860,
};

export const ISLAND_PORT_NE = {
  x: 4770,
  y: 240,
  w: 95,
  h: 130,
};

export const ISLAND_PORT_SE = {
  x: 4770,
  y: 1670,
  w: 95,
  h: 130,
};

export interface RoadRect {
  x: number;
  y: number;
  w: number;
  h: number;
  dir: 'h' | 'v';
}

// Road network forming clear city blocks on Mainland, Update Đông Nam Á, Iceland Island, London Island & Update Islands
export const ROADS: RoadRect[] = [
  // Iceland Mysterious Island Roads
  { x: 700, y: -700, w: 1400, h: 100, dir: 'h' },
  { x: 1200, y: -1080, w: 110, h: 660, dir: 'v' },
  // Volcano Island Roads (Santorini)
  { x: 2800, y: -620, w: 1260, h: 90, dir: 'h' },
  { x: 3390, y: -1060, w: 100, h: 640, dir: 'v' },
  // Windmill Island Path (Hawaii)
  { x: 4960, y: -775, w: 680, h: 80, dir: 'h' },
  // Mainland & Update Đông Nam Á Roads
  { x: 2600, y: 250, w: 2200, h: 105, dir: 'h' }, // Northern Steppe -> Bangkok -> Singapore -> NE Island Port
  { x: 0, y: 740, w: 4740, h: 120, dir: 'h' }, // Central Trans-ASEAN Highway
  { x: 0, y: 1260, w: 3140, h: 120, dir: 'h' }, // Into Cambodia Border Gate
  { x: 3320, y: 1260, w: 1420, h: 120, dir: 'h' }, // East ASEAN Central Road
  { x: 0, y: 1680, w: 4800, h: 110, dir: 'h' }, // Southern Coastal Highway -> SE Island Port
  { x: 680, y: 0, w: 120, h: MAINLAND_HEIGHT, dir: 'v' },
  { x: 1200, y: 0, w: 120, h: MAINLAND_HEIGHT, dir: 'v' },
  { x: 1780, y: 0, w: 120, h: MAINLAND_HEIGHT, dir: 'v' },
  { x: 3320, y: 80, w: 110, h: 1890, dir: 'v' }, // ASEAN West Boulevard
  { x: 4020, y: 80, w: 110, h: 1890, dir: 'v' }, // ASEAN Central Boulevard
  { x: 4630, y: 80, w: 100, h: 1890, dir: 'v' }, // ASEAN East Boulevard
  // Coral Island Path (Maldives)
  { x: 5020, y: 1045, w: 640, h: 80, dir: 'h' },
  // London Island Roads
  { x: 260, y: 2660, w: 2680, h: 110, dir: 'h' },
  { x: 260, y: 3040, w: 2680, h: 110, dir: 'h' },
  { x: 760, y: 2470, w: 110, h: 740, dir: 'v' },
  { x: 1200, y: 2420, w: 120, h: 790, dir: 'v' },
  { x: 1950, y: 2470, w: 110, h: 740, dir: 'v' },
  // Pirate Island Roads (Caribbean)
  { x: 3420, y: 2690, w: 1200, h: 95, dir: 'h' },
  { x: 3980, y: 2420, w: 100, h: 720, dir: 'v' },
  // Lighthouse Island Path
  { x: 5020, y: 2370, w: 580, h: 80, dir: 'h' },
];

// Airfield Runway (Northwest quadrant)
export const AIRFIELD_RUNWAY = {
  x: 100,
  y: 160,
  w: 500,
  h: 180,
};

// Viet Nam HQ Safe Zone (Southwest)
export const VIET_HQ_ZONE = {
  x: 240,
  y: 1540,
  radius: 90,
};

// Capitalist Fortress Zone (Northeast of Old Town)
export const CAPITALIST_BASE_ZONE = {
  x: 1960,
  y: 110,
  w: 540,
  h: 490,
};

// Cambodia Pol Pot Zone (Enclosed behind the $5,000 East Border Gate)
export const CAMBODIA_BORDER_X = 2575;
export const CAMBODIA_ZONE = {
  x: 2604,
  y: 896,
  w: 536,
  h: 738,
  gateX: 2575,
  gateY: 1320,
};

// Mongolian Steppe Zone (North of Cambodia)
export const MONGOLIA_STEPPE_ZONE = {
  x: 2600,
  y: 90,
  w: 690,
  h: 620,
};

// Expanded Southeast Asia District (Far East)
export const ASEAN_PLAZA_ZONE = {
  x: 3320,
  y: 90,
  w: 1420,
  h: 1880,
};

// Christmas Plaza Tree Location
export const NOEL_PLAZA = {
  x: 1520,
  y: 1510,
  santaX: 1580,
  santaY: 1530,
};

export function createInitialBuildings(): Building[] {
  const buildings: Building[] = [];

  // Add the 4 Shops as 2.5D buildings
  for (const s of SHOPS) {
    buildings.push({
      id: `shop_${s.id}`,
      name: s.name,
      x: s.x,
      y: s.y,
      w: s.w,
      h: s.h,
      height25D: 54,
      roofColor: s.roofColor,
      wallColor: s.wallColor,
      trimColor: s.accentColor,
      type: 'shop',
      shopId: s.id,
      doorX: s.doorX,
      doorY: s.doorY,
    });
  }

  // Viet Nam HQ (Southwest)
  buildings.push({
    id: 'viet_hq',
    name: 'Trụ Sở Việt Nam',
    x: 140,
    y: 1395,
    w: 220,
    h: 130,
    height25D: 58,
    roofColor: '#991b1b',
    wallColor: '#7f1d1d',
    trimColor: '#facc15',
    type: 'hq',
    doorX: 250,
    doorY: 1545,
  });

  // Airfield Hangar & Tower (Northwest)
  buildings.push({
    id: 'air_hangar',
    name: 'Nhà Chứa Tiêm Kích',
    x: 130,
    y: 390,
    w: 220,
    h: 130,
    height25D: 60,
    roofColor: '#334155',
    wallColor: '#1e293b',
    trimColor: '#f59e0b',
    type: 'hangar',
  });

  buildings.push({
    id: 'air_tower',
    name: 'Đài Kiểm Soát Không Lưu',
    x: 420,
    y: 410,
    w: 110,
    h: 110,
    height25D: 95,
    roofColor: '#475569',
    wallColor: '#1e293b',
    trimColor: '#38bdf8',
    type: 'tower',
  });

  // Capitalist Prison Compound (Northeast)
  buildings.push({
    id: 'capitalist_prison',
    name: 'Nhà Tù Tư Bản (Giam Lào)',
    x: 2100,
    y: 160,
    w: 290,
    h: 190,
    height25D: 74,
    roofColor: '#1e293b',
    wallColor: '#0f172a',
    trimColor: '#10b981',
    type: 'prison',
  });

  // 6 Noel Town Houses for Santa Canada's Gift Delivery Mission
  const noelHouses = [
    { id: 'noel_h1', name: 'Nhà Số 1 (Khu Tây)', x: 320, y: 900, doorX: 395, doorY: 1040 },
    { id: 'noel_h2', name: 'Nhà Số 2 (Phố Bắc)', x: 860, y: 500, doorX: 935, doorY: 640 },
    { id: 'noel_h3', name: 'Nhà Số 3 (Đại Lộ Đông)', x: 1410, y: 500, doorX: 1485, doorY: 640 },
    { id: 'noel_h4', name: 'Nhà Số 4 (Khu Dân Cư)', x: 1990, y: 920, doorX: 2065, doorY: 1060 },
    { id: 'noel_h5', name: 'Nhà Số 5 (Phố Nam)', x: 1980, y: 1420, doorX: 2055, doorY: 1560 },
    { id: 'noel_h6', name: 'Nhà Số 6 (Thị Trấn)', x: 860, y: 1810, doorX: 935, doorY: 1950 },
  ];

  for (const h of noelHouses) {
    buildings.push({
      id: h.id,
      name: h.name,
      x: h.x,
      y: h.y,
      w: 150,
      h: 120,
      height25D: 48,
      roofColor: '#b91c1c',
      wallColor: '#e2e8f0',
      trimColor: '#22c55e',
      type: 'house',
      isNoelHouse: true,
      noelDelivered: false,
      doorX: h.doorX,
      doorY: h.doorY,
    });
  }

  // Extra town buildings for dense 2.5D city feel (all enterable!)
  const extraBuildings = [
    { id: 'city_b1', name: 'Chung Cư Hòa Bình', x: 850, y: 180, w: 220, h: 160, h25: 78, roof: '#475569', wall: '#334155', doorX: 960, doorY: 358 },
    { id: 'city_b2', name: 'Ngân Hàng Đô La', x: 1380, y: 180, w: 250, h: 160, h25: 84, roof: '#065f46', wall: '#064e3b', doorX: 1505, doorY: 358 },
    { id: 'city_b3', name: 'Quán Cà Phê', x: 1410, y: 1810, w: 170, h: 120, h25: 44, roof: '#92400e', wall: '#78350f', doorX: 1495, doorY: 1948 },
    { id: 'city_b4', name: 'Xưởng Cơ Khí', x: 2020, y: 1810, w: 230, h: 130, h25: 50, roof: '#3f3f46', wall: '#27272a', doorX: 2135, doorY: 1958 },
    { id: 'city_b5', name: 'Đồn Cảnh Sát', x: 350, y: 1810, w: 210, h: 130, h25: 56, roof: '#1d4ed8', wall: '#1e3a8a', doorX: 455, doorY: 1958 },
  ];

  for (const eb of extraBuildings) {
    buildings.push({
      id: eb.id,
      name: eb.name,
      x: eb.x,
      y: eb.y,
      w: eb.w,
      h: eb.h,
      height25D: eb.h25,
      roofColor: eb.roof,
      wallColor: eb.wall,
      type: 'house',
      doorX: eb.doorX,
      doorY: eb.doorY,
    });
  }

  // 2 Sports Arenas to Earn Money
  buildings.push({
    id: 'sports_boxing_arena',
    name: 'Đấu Trường Quyền Anh (+Tiền)',
    x: 2210,
    y: 910,
    w: 230,
    h: 145,
    height25D: 56,
    roofColor: '#9f1239',
    wallColor: '#4c0519',
    trimColor: '#fbbf24',
    type: 'sports',
    sportsType: 'boxing',
    doorX: 2325,
    doorY: 1072,
  });

  buildings.push({
    id: 'sports_soccer_arena',
    name: 'Sân Bóng Đá Penalty (+Tiền)',
    x: 2210,
    y: 1420,
    w: 230,
    h: 145,
    height25D: 48,
    roofColor: '#15803d',
    wallColor: '#14532d',
    trimColor: '#4ade80',
    type: 'sports',
    sportsType: 'soccer',
    doorX: 2325,
    doorY: 1582,
  });

  // Cambodia Pol Pot Compound Perimeter Walls (Leaves y=740 and y=1680 roads open to Mongolia & East ASEAN!)
  buildings.push({
    id: 'border_wall_north',
    name: 'Hàng Rào Biên Giới Bắc',
    x: 2560,
    y: 860,
    w: 44,
    h: 395,
    height25D: 42,
    roofColor: '#52525b',
    wallColor: '#27272a',
    trimColor: '#ef4444',
    type: 'polpot_camp',
  });

  buildings.push({
    id: 'border_wall_south',
    name: 'Hàng Rào Biên Giới Nam',
    x: 2560,
    y: 1385,
    w: 44,
    h: 285,
    height25D: 42,
    roofColor: '#52525b',
    wallColor: '#27272a',
    trimColor: '#ef4444',
    type: 'polpot_camp',
  });

  buildings.push({
    id: 'cambodia_wall_top',
    name: 'Tường Trại Giam Bắc',
    x: 2560,
    y: 860,
    w: 620,
    h: 36,
    height25D: 42,
    roofColor: '#52525b',
    wallColor: '#27272a',
    trimColor: '#ef4444',
    type: 'polpot_camp',
  });

  buildings.push({
    id: 'cambodia_wall_bottom',
    name: 'Tường Trại Giam Nam',
    x: 2560,
    y: 1634,
    w: 620,
    h: 36,
    height25D: 42,
    roofColor: '#52525b',
    wallColor: '#27272a',
    trimColor: '#ef4444',
    type: 'polpot_camp',
  });

  buildings.push({
    id: 'cambodia_wall_east',
    name: 'Tường Trại Giam Đông',
    x: 3140,
    y: 860,
    w: 40,
    h: 810,
    height25D: 42,
    roofColor: '#52525b',
    wallColor: '#27272a',
    trimColor: '#ef4444',
    type: 'polpot_camp',
  });

  // Cambodia Pol Pot Prison Camp (East of Border)
  buildings.push({
    id: 'polpot_hq',
    name: 'Trại Giam Pol Pot (Campuchia)',
    x: 2770,
    y: 1040,
    w: 280,
    h: 165,
    height25D: 64,
    roofColor: '#27272a',
    wallColor: '#18181b',
    trimColor: '#dc2626',
    type: 'polpot_camp',
  });

  // --- UPDATE ĐÔNG NAM Á & THẢO NGUYÊN MÔNG CỔ LANDMARKS ---
  buildings.push({
    id: 'mongolia_ger_camp',
    name: 'Thảo Nguyên Lều Ger Mông Cổ',
    x: 2780,
    y: 400,
    w: 230,
    h: 135,
    height25D: 54,
    roofColor: '#7e22ce',
    wallColor: '#e2e8f0',
    trimColor: '#facc15',
    type: 'mongol_camp',
    doorX: 2895,
    doorY: 553,
  });

  buildings.push({
    id: 'asean_thailand',
    name: 'Cung Điện Vàng Thái Lan',
    x: 3580,
    y: 400,
    w: 240,
    h: 140,
    height25D: 74,
    roofColor: '#b45309',
    wallColor: '#fef3c7',
    trimColor: '#facc15',
    type: 'asean_landmark',
    doorX: 3700,
    doorY: 558,
  });

  buildings.push({
    id: 'asean_singapore',
    name: 'Tháp Marina Bay Singapore',
    x: 4250,
    y: 400,
    w: 230,
    h: 140,
    height25D: 96,
    roofColor: '#0284c7',
    wallColor: '#1e293b',
    trimColor: '#38bdf8',
    type: 'asean_landmark',
    doorX: 4365,
    doorY: 558,
  });

  buildings.push({
    id: 'asean_malaysia',
    name: 'Tháp Đôi Petronas Malaysia',
    x: 3580,
    y: 920,
    w: 240,
    h: 145,
    height25D: 105,
    roofColor: '#475569',
    wallColor: '#94a3b8',
    trimColor: '#facc15',
    type: 'asean_landmark',
    doorX: 3700,
    doorY: 1083,
  });

  buildings.push({
    id: 'asean_indonesia',
    name: 'Đền Borobudur Indonesia',
    x: 4250,
    y: 920,
    w: 240,
    h: 145,
    height25D: 66,
    roofColor: '#57534e',
    wallColor: '#44403c',
    trimColor: '#fb7185',
    type: 'asean_landmark',
    doorX: 4370,
    doorY: 1083,
  });

  buildings.push({
    id: 'asean_philippines',
    name: 'Pháo Đài Manila Philippines',
    x: 3580,
    y: 1410,
    w: 240,
    h: 130,
    height25D: 62,
    roofColor: '#1d4ed8',
    wallColor: '#cbd5e1',
    trimColor: '#facc15',
    type: 'asean_landmark',
    doorX: 3700,
    doorY: 1558,
  });

  buildings.push({
    id: 'asean_myanmar',
    name: 'Chùa Vàng Shwedagon Myanmar',
    x: 4250,
    y: 1410,
    w: 240,
    h: 130,
    height25D: 88,
    roofColor: '#ca8a04',
    wallColor: '#fef08a',
    trimColor: '#ef4444',
    type: 'asean_landmark',
    doorX: 4370,
    doorY: 1558,
  });

  buildings.push({
    id: 'asean_brunei',
    name: 'Thánh Đường Vàng Brunei',
    x: 2800,
    y: 1805,
    w: 240,
    h: 112,
    height25D: 68,
    roofColor: '#eab308',
    wallColor: '#f8fafc',
    trimColor: '#15803d',
    type: 'asean_landmark',
    doorX: 2920,
    doorY: 1933,
  });

  buildings.push({
    id: 'asean_timor',
    name: 'Cảng Dili Đông Timor',
    x: 4230,
    y: 1805,
    w: 230,
    h: 112,
    height25D: 54,
    roofColor: '#dc2626',
    wallColor: '#334155',
    trimColor: '#facc15',
    type: 'asean_landmark',
    doorX: 4345,
    doorY: 1933,
  });

  // --- LONDON ISLAND (ĐẢO ANH) LANDMARKS & BUNKER ---
  buildings.push({
    id: 'london_big_ben',
    name: 'Tháp Đồng Hồ Big Ben',
    x: 1005,
    y: 2790,
    w: 140,
    h: 140,
    height25D: 155,
    roofColor: '#92400e',
    wallColor: '#b45309',
    trimColor: '#facc15',
    type: 'london_landmark',
    landmarkKind: 'big_ben',
  });

  buildings.push({
    id: 'london_buckingham',
    name: 'Cung Điện Buckingham',
    x: 340,
    y: 2475,
    w: 320,
    h: 155,
    height25D: 74,
    roofColor: '#7f1d1d',
    wallColor: '#d6d3d1',
    trimColor: '#facc15',
    type: 'london_landmark',
    landmarkKind: 'buckingham',
    doorX: 500,
    doorY: 2648,
  });

  buildings.push({
    id: 'london_tower_bridge',
    name: 'Cầu Tháp Luân Đôn (Tower Bridge)',
    x: 2140,
    y: 2475,
    w: 300,
    h: 145,
    height25D: 98,
    roofColor: '#1d4ed8',
    wallColor: '#cbd5e1',
    trimColor: '#38bdf8',
    type: 'london_landmark',
    landmarkKind: 'tower_bridge',
  });

  buildings.push({
    id: 'london_eye',
    name: 'Vòng Quay London Eye',
    x: 2170,
    y: 2805,
    w: 220,
    h: 150,
    height25D: 118,
    roofColor: '#0284c7',
    wallColor: '#334155',
    trimColor: '#f8fafc',
    type: 'london_landmark',
    landmarkKind: 'london_eye',
  });

  buildings.push({
    id: 'london_museum',
    name: 'Bảo Tàng Anh Quốc',
    x: 390,
    y: 2810,
    w: 250,
    h: 145,
    height25D: 64,
    roofColor: '#64748b',
    wallColor: '#e2e8f0',
    trimColor: '#94a3b8',
    type: 'london_landmark',
    landmarkKind: 'british_museum',
    doorX: 515,
    doorY: 2973,
  });

  buildings.push({
    id: 'london_bunker',
    name: 'Tầng Hầm Trú Ẩn ($12,000)',
    x: 1420,
    y: 2800,
    w: 220,
    h: 140,
    height25D: 42,
    roofColor: '#3f3f46',
    wallColor: '#18181b',
    trimColor: '#f59e0b',
    type: 'bunker',
    landmarkKind: 'london_bunker',
    doorX: 1530,
    doorY: 2962,
  });

  // --- ĐẢO BÍ ẨN ICELAND (PHÍA BẮC) ---
  buildings.push({
    id: 'iceland_hotdog_bakery',
    name: 'Tiệm Bánh Hotdog Hoàn Hảo',
    x: 1360,
    y: -960,
    w: 260,
    h: 145,
    height25D: 64,
    roofColor: '#b91c1c',
    wallColor: '#fef3c7',
    trimColor: '#f59e0b',
    type: 'hotdog_bakery',
    landmarkKind: 'iceland_hotdog',
    doorX: 1490,
    doorY: -795,
  });

  buildings.push({
    id: 'iceland_monolith',
    name: 'Đá Cổ Bí Ẩn Aurora',
    x: 820,
    y: -960,
    w: 190,
    h: 140,
    height25D: 112,
    roofColor: '#1e1b4b',
    wallColor: '#312e81',
    trimColor: '#2dd4bf',
    type: 'iceland_landmark',
    landmarkKind: 'iceland_monolith',
  });

  buildings.push({
    id: 'iceland_geyser',
    name: 'Suối Nước Nóng Núi Lửa',
    x: 1780,
    y: -960,
    w: 240,
    h: 140,
    height25D: 32,
    roofColor: '#0e7490',
    wallColor: '#334155',
    trimColor: '#38bdf8',
    type: 'iceland_landmark',
    landmarkKind: 'iceland_geyser',
  });

  buildings.push({
    id: 'iceland_lighthouse',
    name: 'Ngọn Hải Đăng Bí Ẩn',
    x: 760,
    y: -560,
    w: 130,
    h: 115,
    height25D: 130,
    roofColor: '#dc2626',
    wallColor: '#f8fafc',
    trimColor: '#facc15',
    type: 'iceland_landmark',
    landmarkKind: 'iceland_lighthouse',
  });

  // --- UPDATE ISLANDS: 5 HÒN ĐẢO LỚN NHỎ & CÔNG TRÌNH ĐẶC TRƯNG ---
  // 1. Đảo Kho Báu Hải Tặc (Đảo Lớn)
  buildings.push({
    id: 'island_pirate_shipwreck',
    name: 'Xác Tàu Đắm Hải Tặc',
    x: 3440,
    y: 2500,
    w: 260,
    h: 135,
    height25D: 62,
    roofColor: '#78350f',
    wallColor: '#451a03',
    trimColor: '#facc15',
    type: 'island_landmark',
    landmarkKind: 'pirate_shipwreck',
  });

  buildings.push({
    id: 'island_pirate_vault',
    name: 'Hầm Kho Báu Đầu Lâu',
    x: 4380,
    y: 2820,
    w: 230,
    h: 150,
    height25D: 74,
    roofColor: '#1e293b',
    wallColor: '#0f172a',
    trimColor: '#f59e0b',
    type: 'island_landmark',
    landmarkKind: 'pirate_vault',
  });

  // 2. Đảo Núi Lửa Santorini (Đảo Lớn)
  buildings.push({
    id: 'island_volcano_caldera',
    name: 'Miệng Núi Lửa Caldera',
    x: 3320,
    y: -900,
    w: 240,
    h: 165,
    height25D: 88,
    roofColor: '#44403c',
    wallColor: '#292524',
    trimColor: '#f97316',
    type: 'island_landmark',
    landmarkKind: 'volcano_caldera',
  });

  buildings.push({
    id: 'island_santorini_dome',
    name: 'Thị Trấn Mái Vòm Santorini',
    x: 2790,
    y: -960,
    w: 230,
    h: 135,
    height25D: 66,
    roofColor: '#0284c7',
    wallColor: '#f8fafc',
    trimColor: '#38bdf8',
    type: 'island_landmark',
    landmarkKind: 'santorini_dome',
  });

  // 3. Đảo San Hô Maldives (Đảo Nhỏ)
  buildings.push({
    id: 'island_coral_pavilion',
    name: 'Trạm Bảo Tồn San Hô',
    x: 5310,
    y: 890,
    w: 220,
    h: 125,
    height25D: 48,
    roofColor: '#0d9488',
    wallColor: '#fef3c7',
    trimColor: '#2dd4bf',
    type: 'island_landmark',
    landmarkKind: 'coral_pavilion',
  });

  // 4. Đảo Hải Đăng Bão Tố (Đảo Nhỏ)
  buildings.push({
    id: 'island_storm_lighthouse',
    name: 'Hải Đăng Bão Tố (Vào Sửa [E])',
    x: 5330,
    y: 2310,
    w: 140,
    h: 140,
    height25D: 150,
    roofColor: '#dc2626',
    wallColor: '#f8fafc',
    trimColor: '#38bdf8',
    type: 'island_landmark',
    landmarkKind: 'storm_lighthouse',
    doorX: 5400,
    doorY: 2475,
  });

  // 5. Đảo Cối Xay Gió Hawaii (Đảo Nhỏ)
  buildings.push({
    id: 'island_giant_windmill',
    name: 'Cối Xay Gió Thung Lũng Gió',
    x: 5290,
    y: -860,
    w: 180,
    h: 130,
    height25D: 96,
    roofColor: '#b45309',
    wallColor: '#fef3c7',
    trimColor: '#4ade80',
    type: 'island_landmark',
    landmarkKind: 'giant_windmill',
  });

  return buildings;
}

export function createInitialProps(): DestructibleProp[] {
  const props: DestructibleProp[] = [];
  let idCounter = 1;

  // Capitalist Prison destructible gate & barricades guarding Laos
  props.push({
    id: 'prison_gate_main',
    type: 'prison_gate',
    x: 2195,
    y: 410,
    w: 110,
    h: 34,
    hp: 260,
    maxHp: 260,
    cashDrop: 300,
    destroyed: false,
  });

  // Border Gate ($5,000 toll gate to cross into Cambodia Pol Pot compound)
  props.push({
    id: 'cambodia_border_gate',
    type: 'border_gate',
    x: 2560,
    y: 1260,
    w: 44,
    h: 120,
    hp: 999999,
    maxHp: 999999,
    cashDrop: 0,
    destroyed: false,
  });

  const baseBarricades = [
    { x: 2030, y: 410 },
    { x: 2370, y: 410 },
    { x: 2080, y: 540 },
    { x: 2320, y: 540 },
  ];
  for (const b of baseBarricades) {
    props.push({
      id: `prop_${idCounter++}`,
      type: 'barricade',
      x: b.x,
      y: b.y,
      w: 58,
      h: 28,
      hp: 110,
      maxHp: 110,
      cashDrop: 45,
      destroyed: false,
    });
  }

  // Explosive barrels inside Capitalist base and around town
  const barrelSpots = [
    { x: 2140, y: 450 },
    { x: 2340, y: 450 },
    { x: 2040, y: 290 },
    { x: 2420, y: 290 },
    { x: 760, y: 690 },
    { x: 1330, y: 880 },
    { x: 1730, y: 1210 },
    { x: 560, y: 1120 },
  ];
  for (const bs of barrelSpots) {
    props.push({
      id: `prop_${idCounter++}`,
      type: 'barrel',
      x: bs.x,
      y: bs.y,
      w: 28,
      h: 28,
      hp: 45,
      maxHp: 45,
      explosive: true,
      cashDrop: 35,
      destroyed: false,
    });
  }

  // Crates & Capitalist Statues to smash for cash
  const crateSpots = [
    { x: 610, y: 1410 },
    { x: 645, y: 1410 },
    { x: 830, y: 1110 },
    { x: 1120, y: 1110 },
    { x: 1620, y: 1120 },
    { x: 1655, y: 1120 },
    { x: 1120, y: 1580 },
    { x: 470, y: 680 },
    { x: 1090, y: 410 },
    { x: 1670, y: 410 },
    { x: 3480, y: 710 },
    { x: 4160, y: 710 },
  ];
  for (const cs of crateSpots) {
    props.push({
      id: `prop_${idCounter++}`,
      type: 'crate',
      x: cs.x,
      y: cs.y,
      w: 34,
      h: 34,
      hp: 50,
      maxHp: 50,
      cashDrop: 40,
      destroyed: false,
    });
  }

  // Capitalist Dollar Statues
  const statueSpots = [
    { x: 1500, y: 380 },
    { x: 2245, y: 550 },
    { x: 1940, y: 680 },
  ];
  for (const ss of statueSpots) {
    props.push({
      id: `prop_${idCounter++}`,
      type: 'statue',
      x: ss.x,
      y: ss.y,
      w: 44,
      h: 44,
      hp: 140,
      maxHp: 140,
      cashDrop: 120,
      destroyed: false,
    });
  }

  return props;
}

export function createInitialVehicles(): Vehicle[] {
  return [
    {
      id: 'mig21_jet',
      type: 'mig21',
      name: 'Tiêm Kích MiG-21',
      x: 300,
      y: 250,
      angle: 0,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 540,
      hp: 450,
      maxHp: 450,
      color: '#94a3b8',
      isAircraft: true,
      altitude: 0,
    },
    {
      id: 'car_hq',
      type: 'sports',
      name: 'Siêu Xe Đỏ',
      x: 420,
      y: 1590,
      angle: 0,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 390,
      hp: 220,
      maxHp: 220,
      color: '#ef4444',
      altitude: 0,
    },
    {
      id: 'car_city_1',
      type: 'sedan',
      name: 'Xe Sedan Xanh',
      x: 840,
      y: 800,
      angle: 0,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 310,
      hp: 180,
      maxHp: 180,
      color: '#3b82f6',
      altitude: 0,
    },
    {
      id: 'car_city_2',
      type: 'sports',
      name: 'Xe Thể Thao Vàng',
      x: 1380,
      y: 1320,
      angle: Math.PI,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 390,
      hp: 210,
      maxHp: 210,
      color: '#eab308',
      altitude: 0,
    },
    {
      id: 'car_asean_1',
      type: 'sports',
      name: 'Siêu Xe ASEAN',
      x: 3375,
      y: 800,
      angle: 0,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 410,
      hp: 250,
      maxHp: 250,
      color: '#10b981',
      altitude: 0,
    },
    {
      id: 'car_mongol_1',
      type: 'sedan',
      name: 'Xe Địa Hình Mông Cổ',
      x: 2740,
      y: 300,
      angle: 0,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 360,
      hp: 240,
      maxHp: 240,
      color: '#a855f7',
      altitude: 0,
    },
    {
      id: 'car_police_parked',
      type: 'police_car',
      name: 'Xe Cảnh Sát',
      x: 580,
      y: 1735,
      angle: 0,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 355,
      hp: 260,
      maxHp: 260,
      color: '#1e293b',
      altitude: 0,
    },
    {
      id: 'car_noel_sled',
      type: 'sedan',
      name: 'Xe Giao Quà Noel',
      x: 1470,
      y: 1620,
      angle: 0,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 340,
      hp: 240,
      maxHp: 240,
      color: '#dc2626',
      altitude: 0,
    },
    {
      id: 'titanic_ship',
      type: 'titanic',
      name: 'Tàu Titanic (Vượt Biển Sang Anh)',
      x: 1260,
      y: 2115,
      angle: Math.PI / 2,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 350,
      hp: 3000,
      maxHp: 3000,
      color: '#0f172a',
      isShip: true,
      seaZone: 'south',
      altitude: 0,
    },
    {
      id: 'northern_steamship',
      type: 'steamship',
      name: 'Tàu Hơi Nước (Đi Đảo Iceland)',
      x: 1260,
      y: -110,
      angle: -Math.PI / 2,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 360,
      hp: 2800,
      maxHp: 2800,
      color: '#78350f',
      isShip: true,
      seaZone: 'north',
      altitude: 0,
    },
    {
      id: 'iceland_rover',
      type: 'sedan',
      name: 'Xe Địa Hình Bắc Cực',
      x: 1090,
      y: -650,
      angle: 0,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 365,
      hp: 260,
      maxHp: 260,
      color: '#2dd4bf',
      altitude: 0,
    },
    {
      id: 'london_bus_1',
      type: 'london_bus',
      name: 'Xe Bus 2 Tầng Luân Đôn',
      x: 1260,
      y: 2560,
      angle: Math.PI / 2,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 315,
      hp: 380,
      maxHp: 380,
      color: '#dc2626',
      altitude: 0,
    },
    {
      id: 'island_speedboat_ne',
      type: 'speedboat',
      name: 'Tàu Cao Tốc Quần Đảo #1',
      x: 4925,
      y: 305,
      angle: 0,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 460,
      hp: 2400,
      maxHp: 2400,
      color: '#f59e0b',
      isShip: true,
      seaZone: 'all',
      altitude: 0,
    },
    {
      id: 'island_speedboat_se',
      type: 'speedboat',
      name: 'Tàu Cao Tốc Quần Đảo #2',
      x: 4925,
      y: 1735,
      angle: Math.PI / 2,
      vx: 0,
      vy: 0,
      speed: 0,
      maxSpeed: 460,
      hp: 2400,
      maxHp: 2400,
      color: '#38bdf8',
      isShip: true,
      seaZone: 'all',
      altitude: 0,
    },
  ];
}

export function createInitialNpcs(): NpcEntity[] {
  const npcs: NpcEntity[] = [];

  // Laos Brother (Captured inside Capitalist Prison!)
  npcs.push({
    id: 'laos_brother',
    countryId: 'laos',
    role: 'laos_brother',
    name: 'Lào (Anh Em Chí Cốt)',
    x: 2245,
    y: 375,
    vx: 0,
    vy: 0,
    radius: 21,
    hp: 350,
    maxHp: 350,
    angle: Math.PI / 2,
    hat: 'none',
    weaponId: 'ak47',
    lastFireTime: 0,
    state: 'captured',
    patrolOriginX: 2245,
    patrolOriginY: 375,
    patrolAngle: 0,
    hurtTimer: 0,
    cashDrop: 0,
    dialogue: 'Anh em Việt Nam ơi! Cứu tôi khỏi bọn Tư bản này với!',
  });

  // Santa Canada (at Noel Plaza)
  npcs.push({
    id: 'santa_canada',
    countryId: 'canada',
    role: 'santa_canada',
    name: 'Ông Già Noel Canada',
    x: NOEL_PLAZA.santaX,
    y: NOEL_PLAZA.santaY,
    vx: 0,
    vy: 0,
    radius: 22,
    hp: 9999,
    maxHp: 9999,
    angle: Math.PI / 2,
    hat: 'santa_hat',
    lastFireTime: 0,
    state: 'idle',
    patrolOriginX: NOEL_PLAZA.santaX,
    patrolOriginY: NOEL_PLAZA.santaY,
    patrolAngle: 0,
    hurtTimer: 0,
    cashDrop: 0,
    dialogue: 'Ho ho ho! Giúp ta phát quà cho 6 căn nhà thị trấn, ta thưởng 4.500 đô!',
  });

  // Capitalist Guards & Boss inside Capitalist Fortress
  const guardPositions = [
    { x: 2050, y: 470, country: 'capitalist_corp' },
    { x: 2420, y: 470, country: 'capitalist_corp' },
    { x: 2150, y: 495, country: 'usa' },
    { x: 2330, y: 495, country: 'usa' },
    { x: 2060, y: 330, country: 'capitalist_corp' },
    { x: 2420, y: 330, country: 'capitalist_corp' },
  ];
  guardPositions.forEach((gp, idx) => {
    npcs.push({
      id: `cap_guard_${idx}`,
      countryId: gp.country,
      role: 'capitalist_guard',
      name: 'Lính Gác Tư Bản',
      x: gp.x,
      y: gp.y,
      vx: 0,
      vy: 0,
      radius: 19,
      hp: 115,
      maxHp: 115,
      angle: Math.PI / 2,
      hat: 'none',
      weaponId: 'm4a1',
      lastFireTime: 0,
      state: 'patrol',
      patrolOriginX: gp.x,
      patrolOriginY: gp.y,
      patrolAngle: idx,
      hurtTimer: 0,
      cashDrop: 85,
    });
  });

  // Capitalist Boss guarding the prison gate
  npcs.push({
    id: 'cap_boss',
    countryId: 'capitalist_corp',
    role: 'capitalist_boss',
    name: 'Trùm Tư Bản Tài Phiệt',
    x: 2245,
    y: 475,
    vx: 0,
    vy: 0,
    radius: 26,
    hp: 420,
    maxHp: 420,
    angle: Math.PI / 2,
    hat: 'none',
    weaponId: 'rpk',
    lastFireTime: 0,
    state: 'patrol',
    patrolOriginX: 2245,
    patrolOriginY: 475,
    patrolAngle: 0,
    hurtTimer: 0,
    cashDrop: 600,
  });

  // 9 Nation Envoys for Update Đông Nam Á & Thảo Nguyên Mông Cổ
  for (const mId of NATION_MISSION_ORDER) {
    const def = NATION_MISSIONS[mId];
    npcs.push({
      id: `envoy_${mId}`,
      countryId: mId,
      role: 'nation_envoy',
      name: def.envoyName,
      x: def.envoyX,
      y: def.envoyY,
      vx: 0,
      vy: 0,
      radius: 22,
      hp: 9999,
      maxHp: 9999,
      angle: Math.PI / 2,
      hat: def.envoyHat,
      lastFireTime: 0,
      state: 'idle',
      patrolOriginX: def.envoyX,
      patrolOriginY: def.envoyY,
      patrolAngle: 0,
      hurtTimer: 0,
      cashDrop: 0,
      missionCountryId: mId,
      dialogue: `${def.title} (+$${def.rewardCash.toLocaleString()})`,
    });
  }

  // Roaming Civilian Countryballs across Old Town + Đông Nam Á + Mông Cổ
  const civilianSpots: { x: number; y: number; countryId: string; hat?: NpcEntity['hat'] }[] = [
    { x: 740, y: 920, countryId: 'japan' },
    { x: 1260, y: 950, countryId: 'south_korea' },
    { x: 1050, y: 780, countryId: 'france' },
    { x: 1620, y: 790, countryId: 'germany' },
    { x: 960, y: 1290, countryId: 'uk' },
    { x: 1520, y: 1290, countryId: 'brazil' },
    { x: 1840, y: 1020, countryId: 'india' },
    { x: 640, y: 1600, countryId: 'cuba' },
    { x: 1250, y: 1710, countryId: 'italy' },
    { x: 1750, y: 1620, countryId: 'australia' },
    { x: 750, y: 520, countryId: 'mexico' },
    { x: 1280, y: 480, countryId: 'poland' },
    { x: 1850, y: 760, countryId: 'sweden' },
    { x: 520, y: 920, countryId: 'vietnam', hat: 'non_la' },
    // Đông Nam Á & Mông Cổ roaming citizens
    { x: 2740, y: 650, countryId: 'mongolia', hat: 'mongol_malgai' },
    { x: 3060, y: 660, countryId: 'mongolia', hat: 'mongol_malgai' },
    { x: 3550, y: 660, countryId: 'thailand', hat: 'chada' },
    { x: 4220, y: 660, countryId: 'singapore' },
    { x: 3560, y: 1180, countryId: 'malaysia', hat: 'songkok' },
    { x: 4220, y: 1180, countryId: 'indonesia', hat: 'songkok' },
    { x: 3560, y: 1620, countryId: 'philippines', hat: 'salakot' },
    { x: 4220, y: 1620, countryId: 'myanmar', hat: 'non_la' },
    { x: 3160, y: 1920, countryId: 'brunei', hat: 'songkok' },
    { x: 4210, y: 1930, countryId: 'timor_leste' },
    { x: 3760, y: 1850, countryId: 'cambodia', hat: 'non_la' },
  ];

  civilianSpots.forEach((spot, i) => {
    npcs.push({
      id: `civ_${i}`,
      countryId: spot.countryId,
      role: 'civilian',
      name: spot.countryId.toUpperCase(),
      x: spot.x,
      y: spot.y,
      vx: 0,
      vy: 0,
      radius: 17,
      hp: 65,
      maxHp: 65,
      angle: Math.random() * Math.PI * 2,
      hat: spot.hat ?? 'none',
      lastFireTime: 0,
      state: 'patrol',
      patrolOriginX: spot.x,
      patrolOriginY: spot.y,
      patrolAngle: Math.random() * Math.PI * 2,
      hurtTimer: 0,
      cashDrop: 30,
    });
  });

  // Cambodia Brother imprisoned by Pol Pot (East of Border)
  npcs.push({
    id: 'cambodia_brother',
    countryId: 'cambodia_prk',
    role: 'cambodia_brother',
    name: 'Campuchia (Bị Pol Pot giam)',
    x: 2910,
    y: 1275,
    vx: 0,
    vy: 0,
    radius: 21,
    hp: 400,
    maxHp: 400,
    angle: Math.PI,
    hat: 'none',
    weaponId: 'ak47',
    lastFireTime: 0,
    state: 'captured',
    patrolOriginX: 2910,
    patrolOriginY: 1275,
    patrolAngle: 0,
    hurtTimer: 0,
    cashDrop: 0,
    dialogue: 'Cứu Campuchia khỏi ách tàn bạo của Pol Pot!',
  });

  // Pol Pot Guards & Commander guarding Cambodia
  const polpotSpots = [
    { x: 2740, y: 1240 },
    { x: 2740, y: 1410 },
    { x: 2880, y: 1440 },
    { x: 3020, y: 1260 },
    { x: 3020, y: 1420 },
  ];
  polpotSpots.forEach((ps, idx) => {
    npcs.push({
      id: `polpot_guard_${idx}`,
      countryId: 'polpot_troop',
      role: 'polpot_guard',
      name: 'Lính Pol Pot',
      x: ps.x,
      y: ps.y,
      vx: 0,
      vy: 0,
      radius: 19,
      hp: 130,
      maxHp: 130,
      angle: Math.PI,
      hat: 'none',
      weaponId: 'ak47',
      lastFireTime: 0,
      state: 'patrol',
      patrolOriginX: ps.x,
      patrolOriginY: ps.y,
      patrolAngle: idx,
      hurtTimer: 0,
      cashDrop: 120,
    });
  });

  npcs.push({
    id: 'polpot_commander',
    countryId: 'polpot_troop',
    role: 'polpot_commander',
    name: 'Chỉ Huy Pol Pot',
    x: 2860,
    y: 1330,
    vx: 0,
    vy: 0,
    radius: 25,
    hp: 460,
    maxHp: 460,
    angle: Math.PI,
    hat: 'none',
    weaponId: 'rpk',
    lastFireTime: 0,
    state: 'patrol',
    patrolOriginX: 2860,
    patrolOriginY: 1330,
    patrolAngle: 0,
    hurtTimer: 0,
    cashDrop: 800,
  });

  // London Island (Đảo Anh): London Commander + Full British Population!
  npcs.push({
    id: 'london_commander',
    countryId: 'uk',
    role: 'london_commander',
    name: 'Chỉ Huy Luân Đôn (Anh)',
    x: 1350,
    y: 2890,
    vx: 0,
    vy: 0,
    radius: 22,
    hp: 9999,
    maxHp: 9999,
    angle: -Math.PI / 2,
    hat: 'top_hat',
    lastFireTime: 0,
    state: 'idle',
    patrolOriginX: 1350,
    patrolOriginY: 2890,
    patrolAngle: 0,
    hurtTimer: 0,
    cashDrop: 0,
    dialogue: 'Không quân Đức sắp oanh tạc Luân Đôn! Hãy sống sót 2 phút hoặc trả $12,000 xuống Tầng Hầm!',
  });

  const britishSpots = [
    { x: 960, y: 2700, name: 'Quý Ông Big Ben', hat: 'top_hat' as const },
    { x: 1120, y: 2980, name: 'Người Anh (Westminster)', hat: 'none' as const },
    { x: 700, y: 2680, name: 'Cư Dân Luân Đôn', hat: 'top_hat' as const },
    { x: 460, y: 2710, name: 'Lính Gác Buckingham', hat: 'top_hat' as const },
    { x: 560, y: 2720, name: 'Người Anh (Hoàng Gia)', hat: 'none' as const },
    { x: 890, y: 3080, name: 'Người Anh (Soho)', hat: 'top_hat' as const },
    { x: 1450, y: 3080, name: 'Người Anh (Thames)', hat: 'none' as const },
    { x: 1750, y: 2920, name: 'Quý Cô Luân Đôn', hat: 'none' as const },
    { x: 1740, y: 2690, name: 'Người Anh (Trafalgar)', hat: 'top_hat' as const },
    { x: 2050, y: 2690, name: 'Người Anh (Tower Bridge)', hat: 'none' as const },
    { x: 2380, y: 2700, name: 'Người Anh (Đông Luân Đôn)', hat: 'top_hat' as const },
    { x: 2450, y: 3050, name: 'Du Khách Anh', hat: 'none' as const },
    { x: 2080, y: 3070, name: 'Người Anh (London Eye)', hat: 'top_hat' as const },
    { x: 640, y: 3060, name: 'Người Anh (Bảo Tàng)', hat: 'none' as const },
    { x: 1260, y: 2510, name: 'Thủy Thủ Cảng Anh', hat: 'top_hat' as const },
    { x: 1620, y: 2580, name: 'Người Anh (Piccadilly)', hat: 'none' as const },
  ];

  britishSpots.forEach((bs, idx) => {
    npcs.push({
      id: `uk_civ_${idx}`,
      countryId: 'uk',
      role: 'civilian',
      name: bs.name,
      x: bs.x,
      y: bs.y,
      vx: 0,
      vy: 0,
      radius: 17,
      hp: 70,
      maxHp: 70,
      angle: Math.random() * Math.PI * 2,
      hat: bs.hat,
      lastFireTime: 0,
      state: 'patrol',
      patrolOriginX: bs.x,
      patrolOriginY: bs.y,
      patrolAngle: Math.random() * Math.PI * 2,
      hurtTimer: 0,
      cashDrop: 35,
    });
  });

  // Mysterious Northern Island (Đảo Iceland): Chef + Friendly Icelanders
  npcs.push({
    id: 'iceland_chef',
    countryId: 'iceland',
    role: 'iceland_chef',
    name: 'Đầu Bếp Hotdog Iceland',
    x: 1560,
    y: -790,
    vx: 0,
    vy: 0,
    radius: 22,
    hp: 9999,
    maxHp: 9999,
    angle: Math.PI / 2,
    hat: 'chef_hat',
    lastFireTime: 0,
    state: 'idle',
    patrolOriginX: 1560,
    patrolOriginY: -790,
    patrolAngle: 0,
    hurtTimer: 0,
    cashDrop: 0,
    dialogue: 'Chào mừng tới Đảo Bí Ẩn Iceland! Hãy vào Tiệm Bánh làm 5 chiếc Hotdog Hoàn Hảo nhất!',
  });

  const icelandSpots = [
    { x: 1060, y: -820, name: 'Cư Dân Đảo Iceland', hat: 'none' as const },
    { x: 1690, y: -760, name: 'Thực Khách Hotdog', hat: 'none' as const },
    { x: 950, y: -640, name: 'Nhà Thám Hiểm Bắc Cực', hat: 'ushanka' as const },
    { x: 1890, y: -640, name: 'Người Iceland (Geyser)', hat: 'none' as const },
    { x: 1450, y: -520, name: 'Thủy Thủ Tàu Hơi Nước', hat: 'none' as const },
    { x: 1100, y: -510, name: 'Người Gác Hải Đăng', hat: 'ushanka' as const },
  ];

  icelandSpots.forEach((ispot, idx) => {
    npcs.push({
      id: `ice_civ_${idx}`,
      countryId: 'iceland',
      role: 'civilian',
      name: ispot.name,
      x: ispot.x,
      y: ispot.y,
      vx: 0,
      vy: 0,
      radius: 17,
      hp: 75,
      maxHp: 75,
      angle: Math.random() * Math.PI * 2,
      hat: ispot.hat,
      lastFireTime: 0,
      state: 'patrol',
      patrolOriginX: ispot.x,
      patrolOriginY: ispot.y,
      patrolAngle: Math.random() * Math.PI * 2,
      hurtTimer: 0,
      cashDrop: 40,
    });
  });

  // --- UPDATE ISLANDS: 5 ISLAND GUIDES, PIRATES, MERCENARIES & ISLANDERS ---
  for (const islId of ISLAND_ORDER) {
    const def = ISLANDS[islId];
    npcs.push({
      id: `guide_${islId}`,
      countryId: def.countryId,
      role: 'island_guide',
      name: def.guideName,
      x: def.guideX,
      y: def.guideY,
      vx: 0,
      vy: 0,
      radius: 22,
      hp: 9999,
      maxHp: 9999,
      angle: Math.PI / 2,
      hat: def.guideHat,
      lastFireTime: 0,
      state: 'idle',
      patrolOriginX: def.guideX,
      patrolOriginY: def.guideY,
      patrolAngle: 0,
      hurtTimer: 0,
      cashDrop: 0,
      islandId: islId,
      dialogue: `${def.name}: ${def.missionTitle} (+$${def.rewardCash.toLocaleString()})`,
    });
  }

  // Pirate Raiders guarding Pirate Island treasure & skull vault
  const pirateSpots = [
    { x: 3580, y: 2800 },
    { x: 3980, y: 2980 },
    { x: 4330, y: 2710 },
    { x: 4510, y: 2740 },
  ];
  pirateSpots.forEach((ps, idx) => {
    npcs.push({
      id: `pirate_${idx}`,
      countryId: 'pirate_clan',
      role: 'pirate_raider',
      name: 'Hải Tặc Đen',
      x: ps.x,
      y: ps.y,
      vx: 0,
      vy: 0,
      radius: 19,
      hp: 135,
      maxHp: 135,
      angle: Math.PI,
      hat: 'pirate_hat',
      weaponId: idx % 2 === 0 ? 'ak47' : 'makarov',
      lastFireTime: 0,
      state: 'patrol',
      patrolOriginX: ps.x,
      patrolOriginY: ps.y,
      patrolAngle: idx * 1.4,
      hurtTimer: 0,
      cashDrop: 140,
      islandId: 'pirate_island',
    });
  });

  // Island Mercenaries guarding Air-Drop crates on Windmill Island
  const mercSpots = [
    { x: 5210, y: -610 },
    { x: 5560, y: -840 },
    { x: 5550, y: -600 },
    { x: 5380, y: -690 },
  ];
  mercSpots.forEach((ms, idx) => {
    npcs.push({
      id: `merc_${idx}`,
      countryId: 'capitalist_corp',
      role: 'island_mercenary',
      name: 'Lính Đánh Thuê Đảo Gió',
      x: ms.x,
      y: ms.y,
      vx: 0,
      vy: 0,
      radius: 19,
      hp: 125,
      maxHp: 125,
      angle: Math.PI,
      hat: 'none',
      weaponId: 'm4a1',
      lastFireTime: 0,
      state: 'patrol',
      patrolOriginX: ms.x,
      patrolOriginY: ms.y,
      patrolAngle: idx,
      hurtTimer: 0,
      cashDrop: 130,
      islandId: 'windmill_island',
    });
  });

  // Friendly Island Civilians across all 5 islands
  const islandCivilians = [
    { x: 3780, y: 2630, countryId: 'jamaica', name: 'Dân Đảo Jamaica', hat: 'none' as const },
    { x: 4230, y: 2630, countryId: 'jamaica', name: 'Thủy Thủ Caribe', hat: 'sailor_cap' as const },
    { x: 3020, y: -690, countryId: 'greece', name: 'Cư Dân Santorini', hat: 'none' as const },
    { x: 3920, y: -690, countryId: 'greece', name: 'Nhà Khoa Học Hy Lạp', hat: 'explorer_hat' as const },
    { x: 5390, y: 1240, countryId: 'maldives', name: 'Cư Dân Đảo San Hô', hat: 'tropical_lei' as const },
    { x: 5620, y: 1120, countryId: 'maldives', name: 'Thợ Lặn Maldives', hat: 'none' as const },
    { x: 5250, y: 2560, countryId: 'ireland', name: 'Kỹ Sư Đảo Hải Đăng', hat: 'sailor_cap' as const },
    { x: 5240, y: -790, countryId: 'hawaii', name: 'Cư Dân Hawaii', hat: 'tropical_lei' as const },
  ];

  islandCivilians.forEach((ic, idx) => {
    npcs.push({
      id: `isl_civ_${idx}`,
      countryId: ic.countryId,
      role: 'civilian',
      name: ic.name,
      x: ic.x,
      y: ic.y,
      vx: 0,
      vy: 0,
      radius: 17,
      hp: 75,
      maxHp: 75,
      angle: Math.random() * Math.PI * 2,
      hat: ic.hat,
      lastFireTime: 0,
      state: 'patrol',
      patrolOriginX: ic.x,
      patrolOriginY: ic.y,
      patrolAngle: Math.random() * Math.PI * 2,
      hurtTimer: 0,
      cashDrop: 40,
    });
  });

  return npcs;
}

