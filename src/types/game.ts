export type GameScreen = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER' | 'VICTORY';

export type CountryCategory = 'current_communist' | 'former_communist' | 'top_25_gdp' | 'southeast_asia';

export type HatId =
  | 'none'
  | 'non_coi'
  | 'non_la'
  | 'pilot_helmet'
  | 'santa_hat'
  | 'ushanka'
  | 'top_hat'
  | 'chef_hat'
  | 'mongol_malgai'
  | 'songkok'
  | 'chada'
  | 'salakot'
  | 'pirate_hat'
  | 'explorer_hat'
  | 'sailor_cap'
  | 'tropical_lei';

export interface CountrySkin {
  id: string;
  name: string;
  categories: CountryCategory[];
  gdpRank?: number;
  note?: string;
}

export type WeaponId =
  | 'bamboo_stick'
  | 'makarov'
  | 'ak47'
  | 'rpk'
  | 'rpg7'
  | 'fireworks_cannon'
  | 'freedom_laser'
  | 'm4a1';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  shortName: string;
  damage: number;
  fireRateMs: number;
  range: number;
  projectileSpeed: number;
  spread: number;
  isMelee?: boolean;
  isExplosive?: boolean;
  explosionRadius?: number;
  ammoCapacity: number; // -1 for infinite
  color: string;
  description: string;
}

export type ShopId = 'china' | 'usa' | 'ussr' | 'france';
export type SportsGameType = 'soccer' | 'boxing';

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  type: 'weapon' | 'ammo' | 'armor' | 'heal' | 'buff' | 'hat';
  weaponId?: WeaponId;
  ammoAmount?: number;
  armorAmount?: number;
  healAmount?: number;
  buffType?: 'speed' | 'damage';
  hatId?: HatId;
}

export interface ShopDef {
  id: ShopId;
  name: string;
  subtitle: string;
  keeperCountryId: string;
  keeperHat: HatId;
  accentColor: string;
  roofColor: string;
  wallColor: string;
  x: number;
  y: number;
  w: number;
  h: number;
  doorX: number;
  doorY: number;
  items: ShopItem[];
}

export type LandmarkKind =
  | 'big_ben'
  | 'buckingham'
  | 'london_eye'
  | 'tower_bridge'
  | 'british_museum'
  | 'london_bunker'
  | 'iceland_hotdog'
  | 'iceland_monolith'
  | 'iceland_geyser'
  | 'iceland_lighthouse'
  | 'pirate_shipwreck'
  | 'pirate_vault'
  | 'volcano_caldera'
  | 'santorini_dome'
  | 'coral_pavilion'
  | 'storm_lighthouse'
  | 'giant_windmill';

export interface Building {
  id: string;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  height25D: number;
  roofColor: string;
  wallColor: string;
  trimColor?: string;
  type:
    | 'shop'
    | 'house'
    | 'prison'
    | 'hq'
    | 'hangar'
    | 'tower'
    | 'sports'
    | 'polpot_camp'
    | 'london_landmark'
    | 'bunker'
    | 'asean_landmark'
    | 'mongol_camp'
    | 'iceland_landmark'
    | 'hotdog_bakery'
    | 'island_landmark';
  landmarkKind?: LandmarkKind;
  shopId?: ShopId;
  sportsType?: SportsGameType;
  isNoelHouse?: boolean;
  noelDelivered?: boolean;
  doorX?: number;
  doorY?: number;
}

export interface DestructibleProp {
  id: string;
  type: 'crate' | 'barrel' | 'statue' | 'prison_gate' | 'barricade' | 'hydrant' | 'border_gate';
  x: number;
  y: number;
  w: number;
  h: number;
  hp: number;
  maxHp: number;
  explosive?: boolean;
  cashDrop: number;
  destroyed: boolean;
}

export type VehicleType =
  | 'sedan'
  | 'sports'
  | 'police_car'
  | 'fbi_suv'
  | 'mig21'
  | 'titanic'
  | 'steamship'
  | 'speedboat'
  | 'london_bus';

export interface Vehicle {
  id: string;
  type: VehicleType;
  name: string;
  x: number;
  y: number;
  angle: number;
  vx: number;
  vy: number;
  speed: number;
  maxSpeed: number;
  hp: number;
  maxHp: number;
  color: string;
  isAircraft?: boolean;
  isShip?: boolean;
  seaZone?: 'south' | 'north' | 'all';
  altitude: number; // 0 on ground, >0 in flight
  occupiedByPlayer?: boolean;
  destroyed?: boolean;
}

export type NpcRole =
  | 'civilian'
  | 'police'
  | 'swat'
  | 'fbi'
  | 'capitalist_guard'
  | 'capitalist_boss'
  | 'laos_brother'
  | 'santa_canada'
  | 'polpot_guard'
  | 'polpot_commander'
  | 'cambodia_brother'
  | 'london_commander'
  | 'german_raider'
  | 'iceland_chef'
  | 'nation_envoy'
  | 'nation_enemy'
  | 'island_guide'
  | 'pirate_raider'
  | 'island_mercenary';

export interface NpcEntity {
  id: string;
  countryId: string;
  role: NpcRole;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hp: number;
  maxHp: number;
  angle: number;
  hat: HatId;
  weaponId?: WeaponId;
  lastFireTime: number;
  state: 'idle' | 'patrol' | 'chase' | 'flee' | 'follow_player' | 'captured';
  patrolOriginX: number;
  patrolOriginY: number;
  patrolAngle: number;
  hurtTimer: number;
  cashDrop: number;
  dialogue?: string;
  missionCountryId?: NationMissionId;
  islandId?: IslandId;
}

export interface B52Plane {
  id: string;
  x: number;
  y: number;
  angle: number;
  speed: number;
  hp: number;
  maxHp: number;
  altitude: number;
  lastBombTime: number;
  destroyed: boolean;
}

export interface BlitzStrike {
  id: string;
  x: number;
  y: number;
  radius: number;
  timer: number;
  maxTimer: number;
  kind?: 'bomb' | 'magma';
}

export interface Projectile {
  id: string;
  owner: 'player' | 'enemy' | 'ally';
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  color: string;
  radius: number;
  lifeMs: number;
  isExplosive?: boolean;
  explosionRadius?: number;
  isAntiAir?: boolean;
}

export interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

export interface LootDrop {
  id: string;
  type: 'cash' | 'heal' | 'ammo';
  x: number;
  y: number;
  amount: number;
  lifeMs: number;
}

export interface FloatingText {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
  life: number;
  maxLife: number;
}

export type MainMissionStage =
  | 'NOT_STARTED'
  | 'INFILTRATE_BASE'
  | 'BREACH_AND_DEFEAT'
  | 'ESCORT_LAOS_HOME'
  | 'COMPLETED';

export type SideAirStage = 'AVAILABLE' | 'IN_PROGRESS' | 'COMPLETED';
export type SideNoelStage = 'AVAILABLE' | 'IN_PROGRESS' | 'COMPLETED';
export type SideCambodiaStage = 'NEED_BORDER_PASS' | 'RESCUE_PRISONER' | 'COMPLETED';
export type SideLondonBlitzStage = 'GO_TO_LONDON' | 'READY' | 'SURVIVING' | 'COMPLETED';
export type SideIcelandHotdogStage = 'GO_TO_ICELAND' | 'READY' | 'COMPLETED';

export type HouseInteriorTheme =
  | 'cozy_house'
  | 'viet_hq'
  | 'bank'
  | 'cafe'
  | 'garage'
  | 'police_station'
  | 'palace'
  | 'museum';

export interface ActiveHouseInterior {
  buildingId: string;
  buildingName: string;
  theme: HouseInteriorTheme;
  px: number; // local room X (-230..230)
  py: number; // local room Y (-135..135)
  angle: number;
  hostCountryId: string;
  hostHat: HatId;
  actionUsed: boolean;
}

export type NationMissionId =
  | 'thailand'
  | 'singapore'
  | 'malaysia'
  | 'indonesia'
  | 'philippines'
  | 'myanmar'
  | 'brunei'
  | 'timor_leste'
  | 'mongolia';

export type NationMissionStatus = 'AVAILABLE' | 'IN_PROGRESS' | 'COMPLETED';

export interface NationMissionProgress {
  id: NationMissionId;
  status: NationMissionStatus;
  progress: number;
  target: number;
}

export type MachineKind =
  | 'oil_rig'
  | 'kitchen'
  | 'turbine'
  | 'seismic'
  | 'radar'
  | 'temple_light'
  | 'port_crane'
  | 'wind_gen';

export interface MissionMachine {
  id: string;
  missionId: NationMissionId;
  label: string;
  kind: MachineKind;
  x: number;
  y: number;
  color: string;
  activated: boolean;
}

export type IslandId =
  | 'pirate_island'
  | 'volcano_island'
  | 'coral_island'
  | 'lighthouse_island'
  | 'windmill_island';

export type IslandSize = 'large' | 'small';

export type IslandSpotKind = 'treasure_dig' | 'cryo_valve' | 'coral_trash' | 'airdrop_crate';

export interface IslandSpot {
  id: string;
  islandId: IslandId;
  kind: IslandSpotKind;
  label: string;
  x: number;
  y: number;
  completed: boolean;
}

export interface IslandMissionProgress {
  id: IslandId;
  status: 'AVAILABLE' | 'IN_PROGRESS' | 'COMPLETED';
  progress: number;
  target: number;
}

export interface MissionProgress {
  mainStage: MainMissionStage;
  airStage: SideAirStage;
  b52Destroyed: number;
  b52Target: number;
  noelStage: SideNoelStage;
  noelDelivered: number;
  noelTotal: number;
  cambodiaStage: SideCambodiaStage;
  borderPaid: boolean;
  londonStage: SideLondonBlitzStage;
  blitzTimeLeft: number; // seconds remaining out of 120
  bunkerPaid: boolean;
  inBunker: boolean;
  icelandStage: SideIcelandHotdogStage;
  perfectHotdogs: number;
  hotdogTarget: number;
  nationMissions: Record<NationMissionId, NationMissionProgress>;
  activeNationMission: NationMissionId | null;
  islands: Record<IslandId, IslandMissionProgress>;
  activeIslandMission: IslandId | null;
}

export interface HudSnapshot {
  hp: number;
  maxHp: number;
  armor: number;
  maxArmor: number;
  cash: number;
  wantedStars: number;
  wantedTimer: number;
  countryId: string;
  hat: HatId;
  unlockedHats: HatId[];
  activeWeapon: WeaponId;
  ownedWeapons: WeaponId[];
  ammo: Record<WeaponId, number>;
  inVehicle: VehicleType | null;
  vehicleHp: number;
  vehicleMaxHp: number;
  missions: MissionProgress;
  nearbyPrompt: string | null;
  nearbyActionType:
    | 'shop'
    | 'vehicle'
    | 'santa'
    | 'laos'
    | 'noel_house'
    | 'hq'
    | 'sports'
    | 'border_gate'
    | 'cambodia'
    | 'titanic_summon'
    | 'steamship_summon'
    | 'speedboat_summon'
    | 'london_commander'
    | 'bunker'
    | 'house_enter'
    | 'house_action'
    | 'house_exit'
    | 'hotdog_bakery'
    | 'nation_envoy'
    | 'nation_machine'
    | 'island_guide'
    | 'island_spot'
    | 'lighthouse_repair'
    | null;
  nearbyTargetId: string | null;
  inHouseName: string | null;
  speedBuffSec: number;
  damageBuffSec: number;
  activeToast: string | null;
  score: number;
}
