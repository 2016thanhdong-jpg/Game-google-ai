import { HatId, MachineKind, NationMissionId } from '../types/game';

export interface MachineSpotDef {
  label: string;
  x: number;
  y: number;
  kind: MachineKind;
}

export interface NationMissionDef {
  id: NationMissionId;
  countryName: string;
  envoyName: string;
  envoyHat: HatId;
  envoyX: number;
  envoyY: number;
  title: string;
  target: number;
  machineVerb: string;
  rewardCash: number;
  rewardHat?: HatId;
  rewardHatName?: string;
  accentColor: string;
  locationHint: string;
  machines: MachineSpotDef[];
}

export const NATION_MISSION_ORDER: NationMissionId[] = [
  'brunei',
  'thailand',
  'singapore',
  'malaysia',
  'indonesia',
  'philippines',
  'myanmar',
  'timor_leste',
  'mongolia',
];

export const NATION_MISSIONS: Record<NationMissionId, NationMissionDef> = {
  brunei: {
    id: 'brunei',
    countryName: 'Brunei',
    envoyName: 'Hoàng Thân Brunei',
    envoyHat: 'songkok',
    envoyX: 2920,
    envoyY: 1945,
    title: 'Ra Biển Bật Máy Tìm Dầu Mỏ',
    target: 3,
    machineVerb: 'Bật máy giàn khoan ngoài biển',
    rewardCash: 5000,
    accentColor: '#fbbf24',
    locationHint: 'Ra cầu tàu ngoài biển phía Nam (y=2025)',
    machines: [
      { label: 'Máy Giàn Khoan Biển #1', x: 2740, y: 2028, kind: 'oil_rig' },
      { label: 'Máy Dò Mỏ Dầu Ngoài Khơi #2', x: 2940, y: 2036, kind: 'oil_rig' },
      { label: 'Máy Bơm Dầu Biển Đông #3', x: 3140, y: 2028, kind: 'oil_rig' },
    ],
  },
  thailand: {
    id: 'thailand',
    countryName: 'Thái Lan',
    envoyName: 'Sứ Giả Thái Lan',
    envoyHat: 'chada',
    envoyX: 3700,
    envoyY: 590,
    title: 'Bật Dây Chuyền Bếp Bangkok',
    target: 3,
    machineVerb: 'Bật máy bếp & đèn lễ hội',
    rewardCash: 3500,
    rewardHat: 'chada',
    rewardHatName: 'Mũ Chada Thái Lan',
    accentColor: '#f59e0b',
    locationHint: 'Khu Cung Điện Vàng Bangkok',
    machines: [
      { label: 'Máy Nồi Hơi Tom Yum #1', x: 3510, y: 455, kind: 'kitchen' },
      { label: 'Máy Xay Gia Vị Hoàng Gia #2', x: 3890, y: 455, kind: 'kitchen' },
      { label: 'Máy Chiếu Đèn Lồng #3', x: 3700, y: 690, kind: 'temple_light' },
    ],
  },
  singapore: {
    id: 'singapore',
    countryName: 'Singapore',
    envoyName: 'Đại Diện Singapore',
    envoyHat: 'none',
    envoyX: 4365,
    envoyY: 590,
    title: 'Bật Hệ Thống Vịnh Marina Bay',
    target: 3,
    machineVerb: 'Bật máy thủy lực & radar vịnh',
    rewardCash: 4000,
    accentColor: '#38bdf8',
    locationHint: 'Khu Tháp Marina Bay Singapore',
    machines: [
      { label: 'Máy Bơm Sư Tử Biển #1', x: 4185, y: 455, kind: 'turbine' },
      { label: 'Máy Radar Hải Cảng #2', x: 4540, y: 455, kind: 'radar' },
      { label: 'Máy Phát Điện Vịnh Marina #3', x: 4365, y: 690, kind: 'turbine' },
    ],
  },
  malaysia: {
    id: 'malaysia',
    countryName: 'Malaysia',
    envoyName: 'Kỹ Sư Malaysia',
    envoyHat: 'songkok',
    envoyX: 3700,
    envoyY: 1118,
    title: 'Bật Trạm Điện Tháp Đôi Petronas',
    target: 3,
    machineVerb: 'Bật máy biến áp cao thế',
    rewardCash: 3200,
    accentColor: '#eab308',
    locationHint: 'Khu Tháp Đôi Petronas Malaysia',
    machines: [
      { label: 'Máy Phát Điện Tháp Tây #1', x: 3505, y: 955, kind: 'turbine' },
      { label: 'Máy Phát Điện Tháp Đông #2', x: 3895, y: 955, kind: 'turbine' },
      { label: 'Máy Điều Khiển Skybridge #3', x: 3700, y: 1210, kind: 'radar' },
    ],
  },
  indonesia: {
    id: 'indonesia',
    countryName: 'Indonesia',
    envoyName: 'Nhà Khảo Cổ Indonesia',
    envoyHat: 'songkok',
    envoyX: 4370,
    envoyY: 1118,
    title: 'Bật Máy Quét Địa Chấn Borobudur',
    target: 4,
    machineVerb: 'Bật máy dò địa tầng & núi lửa',
    rewardCash: 3600,
    rewardHat: 'songkok',
    rewardHatName: 'Mũ Songkok Mã Lai - Indo',
    accentColor: '#fb7185',
    locationHint: 'Khu Đền Borobudur Indonesia',
    machines: [
      { label: 'Máy Quét Địa Chấn #1', x: 4185, y: 955, kind: 'seismic' },
      { label: 'Máy Dò Cổ Vật Ngầm #2', x: 4545, y: 955, kind: 'seismic' },
      { label: 'Máy Đo Sóng Núi Lửa #3', x: 4215, y: 1205, kind: 'radar' },
      { label: 'Trạm Thu Tín Hiệu #4', x: 4520, y: 1205, kind: 'seismic' },
    ],
  },
  philippines: {
    id: 'philippines',
    countryName: 'Philippines',
    envoyName: 'Thuyền Trưởng Manila',
    envoyHat: 'salakot',
    envoyX: 3700,
    envoyY: 1590,
    title: 'Bật Radar & Hải Đăng Vịnh Manila',
    target: 3,
    machineVerb: 'Bật trạm radar hải quân',
    rewardCash: 3800,
    rewardHat: 'salakot',
    rewardHatName: 'Nón Salakot Philippines',
    accentColor: '#60a5fa',
    locationHint: 'Khu Pháo Đài Manila Philippines',
    machines: [
      { label: 'Máy Radar Vịnh Manila #1', x: 3505, y: 1445, kind: 'radar' },
      { label: 'Máy Đèn Hải Đăng #2', x: 3895, y: 1445, kind: 'temple_light' },
      { label: 'Máy Cảnh Báo Bão Biển #3', x: 3700, y: 1640, kind: 'radar' },
    ],
  },
  myanmar: {
    id: 'myanmar',
    countryName: 'Myanmar',
    envoyName: 'Hộ Vệ Chùa Vàng Myanmar',
    envoyHat: 'non_la',
    envoyX: 4370,
    envoyY: 1590,
    title: 'Bật Hệ Thống Chiếu Sáng Chùa Vàng',
    target: 3,
    machineVerb: 'Bật máy phát sáng bảo tháp',
    rewardCash: 3400,
    accentColor: '#facc15',
    locationHint: 'Khu Chùa Vàng Shwedagon Myanmar',
    machines: [
      { label: 'Máy Đèn Pha Bảo Tháp #1', x: 4190, y: 1445, kind: 'temple_light' },
      { label: 'Máy Khí Nén Chuông Vàng #2', x: 4545, y: 1445, kind: 'temple_light' },
      { label: 'Trạm Năng Lượng Chùa #3', x: 4370, y: 1640, kind: 'turbine' },
    ],
  },
  timor_leste: {
    id: 'timor_leste',
    countryName: 'Đông Timor',
    envoyName: 'Đại Diện Đông Timor',
    envoyHat: 'none',
    envoyX: 4510,
    envoyY: 1865,
    title: 'Ra Bờ Biển Bật Máy Cảng Dili',
    target: 3,
    machineVerb: 'Bật máy cần cẩu & lọc nước biển',
    rewardCash: 3000,
    accentColor: '#f97316',
    locationHint: 'Bờ biển Cảng Dili (Cực Đông Nam)',
    machines: [
      { label: 'Máy Cần Cẩu Cảng Biển #1', x: 4190, y: 1965, kind: 'port_crane' },
      { label: 'Máy Lọc Nước Biển #2', x: 4345, y: 2022, kind: 'oil_rig' },
      { label: 'Máy Radio Hải Cảng #3', x: 4510, y: 1965, kind: 'port_crane' },
    ],
  },
  mongolia: {
    id: 'mongolia',
    countryName: 'Mông Cổ',
    envoyName: 'Tù Trưởng Thảo Nguyên Mông Cổ',
    envoyHat: 'mongol_malgai',
    envoyX: 2895,
    envoyY: 590,
    title: 'Bật Tua-Bin Gió Thảo Nguyên',
    target: 4,
    machineVerb: 'Bật trạm gió & máy sưởi lều Ger',
    rewardCash: 4800,
    rewardHat: 'mongol_malgai',
    rewardHatName: 'Mũ Lông Mông Cổ (Malgai)',
    accentColor: '#a855f7',
    locationHint: 'Thảo Nguyên Mông Cổ',
    machines: [
      { label: 'Tua-Bin Gió Tây Bắc #1', x: 2690, y: 425, kind: 'wind_gen' },
      { label: 'Tua-Bin Gió Đông Bắc #2', x: 3105, y: 425, kind: 'wind_gen' },
      { label: 'Trạm Sưởi Thảo Nguyên #3', x: 2720, y: 665, kind: 'wind_gen' },
      { label: 'Máy Phát Sóng Lều Ger #4', x: 3070, y: 665, kind: 'radar' },
    ],
  },
};
