import { HatId, IslandId, IslandSize, IslandSpotKind } from '../types/game';

export interface IslandPierRect {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

export interface IslandSpotDef {
  id: string;
  kind: IslandSpotKind;
  label: string;
  x: number;
  y: number;
}

export interface IslandDef {
  id: IslandId;
  name: string;
  size: IslandSize;
  sizeLabel: string;
  countryId: string;
  guideName: string;
  guideHat: HatId;
  guideX: number;
  guideY: number;
  missionTitle: string;
  missionVerb: string;
  missionSummary: string;
  locationHint: string;
  target: number;
  rewardCash: number;
  rewardHat?: HatId;
  rewardHatName?: string;
  accentColor: string;
  terrainColor: string;
  beachColor: string;
  bounds: { x: number; y: number; w: number; h: number };
  pier: IslandPierRect;
  spots: IslandSpotDef[];
}

export const ISLAND_ORDER: IslandId[] = [
  'pirate_island',
  'volcano_island',
  'coral_island',
  'lighthouse_island',
  'windmill_island',
];

export const ISLANDS: Record<IslandId, IslandDef> = {
  pirate_island: {
    id: 'pirate_island',
    name: 'Đảo Kho Báu Hải Tặc',
    size: 'large',
    sizeLabel: 'Đảo Lớn',
    countryId: 'jamaica',
    guideName: 'Thuyền Trưởng Jamaica',
    guideHat: 'pirate_hat',
    guideX: 4030,
    guideY: 2520,
    missionTitle: 'Truy Tìm 3 Kho Báu Hải Tặc',
    missionVerb: 'Đánh bại hải tặc & đào 3 điểm X',
    missionSummary: 'Dẹp 4 tên Hải Tặc Đen và đào 3 dấu X bí mật quanh xác tàu đắm để mở Hầm Đầu Lâu.',
    locationHint: 'Biển Đông Nam (phía Đông Đảo Anh)',
    target: 3,
    rewardCash: 9000,
    rewardHat: 'pirate_hat',
    rewardHatName: 'Mũ Hải Tặc',
    accentColor: '#f59e0b',
    terrainColor: '#4d7c0f',
    beachColor: '#fde68a',
    bounds: { x: 3300, y: 2420, w: 1460, h: 820 },
    pier: { x: 3955, y: 2370, w: 150, h: 85, label: 'CẢNG HẢI TẶC' },
    spots: [
      { id: 'pirate_dig_1', kind: 'treasure_dig', label: 'Điểm X Kho Báu Tây', x: 3560, y: 2890 },
      { id: 'pirate_dig_2', kind: 'treasure_dig', label: 'Điểm X Bãi Biển Nam', x: 4030, y: 3060 },
      { id: 'pirate_dig_3', kind: 'treasure_dig', label: 'Hòm Vàng Hầm Đầu Lâu', x: 4495, y: 2610 },
    ],
  },
  volcano_island: {
    id: 'volcano_island',
    name: 'Đảo Núi Lửa Santorini',
    size: 'large',
    sizeLabel: 'Đảo Lớn',
    countryId: 'greece',
    guideName: 'Nhà Địa Chất Hy Lạp',
    guideHat: 'explorer_hat',
    guideX: 3440,
    guideY: -555,
    missionTitle: 'Hạ Nhiệt Miệng Núi Lửa',
    missionVerb: 'Né dung nham & khóa 4 van băng',
    missionSummary: 'Núi lửa Caldera đang phun trào! Né vòng dung nham rơi và khóa chặt 4 Van Băng Tuyết.',
    locationHint: 'Biển Đông Bắc (phía Đông Đảo Iceland)',
    target: 4,
    rewardCash: 10000,
    rewardHat: 'explorer_hat',
    rewardHatName: 'Mũ Thám Hiểm',
    accentColor: '#fb7185',
    terrainColor: '#44403c',
    beachColor: '#fca5a5',
    bounds: { x: 2660, y: -1160, w: 1560, h: 740 },
    pier: { x: 3365, y: -460, w: 150, h: 85, label: 'CẢNG SANTORINI' },
    spots: [
      { id: 'volcano_valve_1', kind: 'cryo_valve', label: 'Van Băng Tây', x: 3160, y: -820 },
      { id: 'volcano_valve_2', kind: 'cryo_valve', label: 'Van Băng Đông', x: 3710, y: -820 },
      { id: 'volcano_valve_3', kind: 'cryo_valve', label: 'Van Băng Bắc', x: 3440, y: -1025 },
      { id: 'volcano_valve_4', kind: 'cryo_valve', label: 'Van Băng Nam', x: 3440, y: -660 },
    ],
  },
  coral_island: {
    id: 'coral_island',
    name: 'Đảo San Hô Maldives',
    size: 'small',
    sizeLabel: 'Đảo Nhỏ',
    countryId: 'maldives',
    guideName: 'Bảo Vệ Biển Maldives',
    guideHat: 'tropical_lei',
    guideX: 5130,
    guideY: 1085,
    missionTitle: 'Cứu Hộ Rạn San Hô',
    missionVerb: 'Dọn 5 lưới ma & rác đại dương',
    missionSummary: 'Thu gom 5 điểm lưới ma và rác thải nhựa quanh bãi cát trắng để phục hồi rạn san hô.',
    locationHint: 'Biển Đông (ra từ Bến Cao Tốc Đông Nam)',
    target: 5,
    rewardCash: 4500,
    rewardHat: 'tropical_lei',
    rewardHatName: 'Vòng Hoa Nhiệt Đới',
    accentColor: '#2dd4bf',
    terrainColor: '#15803d',
    beachColor: '#fef9c3',
    bounds: { x: 5020, y: 760, w: 820, h: 660 },
    pier: { x: 4950, y: 1020, w: 95, h: 130, label: 'CẢNG SAN HÔ' },
    spots: [
      { id: 'coral_1', kind: 'coral_trash', label: 'Lưới Ma Bãi Bắc', x: 5160, y: 860 },
      { id: 'coral_2', kind: 'coral_trash', label: 'Phao Rác Đông Bắc', x: 5620, y: 870 },
      { id: 'coral_3', kind: 'coral_trash', label: 'Rác Rạn San Hô Đông', x: 5710, y: 1120 },
      { id: 'coral_4', kind: 'coral_trash', label: 'Lưới Bẫy San Hô Nam', x: 5580, y: 1320 },
      { id: 'coral_5', kind: 'coral_trash', label: 'Rác Bãi Tây Nam', x: 5210, y: 1310 },
    ],
  },
  lighthouse_island: {
    id: 'lighthouse_island',
    name: 'Đảo Hải Đăng Bão Tố',
    size: 'small',
    sizeLabel: 'Đảo Nhỏ',
    countryId: 'ireland',
    guideName: 'Thủ Hải Đăng Bão Tố',
    guideHat: 'sailor_cap',
    guideX: 5140,
    guideY: 2410,
    missionTitle: 'Thắp Sáng Hải Đăng Bão Tố',
    missionVerb: 'Cân chỉnh 3 tần số tháp đèn',
    missionSummary: 'Vào cửa Hải Đăng Bão Tố giải mạch điện và khóa 3 tần số ánh sáng dẫn đường cho tàu thuyền.',
    locationHint: 'Biển Đông Nam (xa bờ phía Đông)',
    target: 3,
    rewardCash: 5200,
    rewardHat: 'sailor_cap',
    rewardHatName: 'Mũ Thủy Thủ',
    accentColor: '#38bdf8',
    terrainColor: '#334155',
    beachColor: '#94a3b8',
    bounds: { x: 5020, y: 2120, w: 760, h: 580 },
    pier: { x: 4950, y: 2340, w: 95, h: 130, label: 'CẢNG BÃO TỐ' },
    spots: [],
  },
  windmill_island: {
    id: 'windmill_island',
    name: 'Đảo Cối Xay Gió Hawaii',
    size: 'small',
    sizeLabel: 'Đảo Nhỏ',
    countryId: 'hawaii',
    guideName: 'Trưởng Đảo Hawaii',
    guideHat: 'tropical_lei',
    guideX: 5070,
    guideY: -735,
    missionTitle: 'Thu Hồi 3 Hòm Tiếp Tế Dù',
    missionVerb: 'Diệt lính đánh thuê & thu 3 hòm dù',
    missionSummary: 'Lính đánh thuê đã cướp 3 hòm tiếp tế quanh Cối Xay Gió! Hạ chúng và thu hồi đủ 3 hòm.',
    locationHint: 'Biển Đông Bắc (xa bờ phía Đông)',
    target: 3,
    rewardCash: 6000,
    accentColor: '#4ade80',
    terrainColor: '#166534',
    beachColor: '#fde047',
    bounds: { x: 4960, y: -1040, w: 840, h: 600 },
    pier: { x: 4895, y: -800, w: 95, h: 130, label: 'CẢNG HAWAII' },
    spots: [
      { id: 'wind_drop_1', kind: 'airdrop_crate', label: 'Hòm Dù Gió Nam', x: 5160, y: -560 },
      { id: 'wind_drop_2', kind: 'airdrop_crate', label: 'Hòm Dù Đồi Bắc', x: 5620, y: -880 },
      { id: 'wind_drop_3', kind: 'airdrop_crate', label: 'Hòm Dù Mũi Đông', x: 5610, y: -560 },
    ],
  },
};
