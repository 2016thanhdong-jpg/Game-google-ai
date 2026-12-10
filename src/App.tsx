import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Anchor,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Crosshair,
  Flag,
  Gamepad2,
  Gift,
  Globe2,
  HelpCircle,
  Plane,
  RotateCcw,
  Shield,
  ShieldAlert,
  Star,
  Swords,
  Trophy,
  UtensilsCrossed,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CountrySelectorModal } from './components/CountrySelectorModal';
import { CountryballPreview } from './components/CountryballPreview';
import { GameCanvas, GameController } from './components/GameCanvas';
import { HotdogBakeryModal } from './components/HotdogBakeryModal';
import { IslandsModal } from './components/IslandsModal';
import { LighthouseRepairModal } from './components/LighthouseRepairModal';
import { MobileControls } from './components/MobileControls';
import { ShopModal } from './components/ShopModal';
import { SportsModal } from './components/SportsModal';
import { getCountryName } from './data/countries';
import { ISLAND_ORDER, ISLANDS } from './data/islands';
import { NATION_MISSION_ORDER, NATION_MISSIONS } from './data/nationMissions';
import { WEAPON_ORDER, WEAPONS } from './data/weaponsAndShops';
import {
  GameScreen,
  HatId,
  HudSnapshot,
  IslandId,
  IslandMissionProgress,
  NationMissionId,
  NationMissionProgress,
  ShopId,
  ShopItem,
  SportsGameType,
  WeaponId,
} from './types/game';
import { soundFX } from './utils/sound';

const INITIAL_NATION_MISSIONS = NATION_MISSION_ORDER.reduce((acc, id) => {
  acc[id] = { id, status: 'AVAILABLE', progress: 0, target: NATION_MISSIONS[id].target };
  return acc;
}, {} as Record<NationMissionId, NationMissionProgress>);

const INITIAL_ISLAND_MISSIONS = ISLAND_ORDER.reduce((acc, id) => {
  acc[id] = { id, status: 'AVAILABLE', progress: 0, target: ISLANDS[id].target };
  return acc;
}, {} as Record<IslandId, IslandMissionProgress>);

const INITIAL_HUD: HudSnapshot = {
  hp: 100,
  maxHp: 100,
  armor: 25,
  maxArmor: 100,
  cash: 350,
  wantedStars: 0,
  wantedTimer: 0,
  countryId: 'vietnam',
  hat: 'non_coi',
  unlockedHats: ['none', 'non_coi', 'non_la'],
  activeWeapon: 'makarov',
  ownedWeapons: ['bamboo_stick', 'makarov'],
  ammo: {
    bamboo_stick: -1,
    makarov: 90,
    ak47: 0,
    m4a1: 0,
    rpk: 0,
    fireworks_cannon: 0,
    rpg7: 0,
    freedom_laser: 0,
  },
  inVehicle: null,
  vehicleHp: 0,
  vehicleMaxHp: 0,
  missions: {
    mainStage: 'INFILTRATE_BASE',
    airStage: 'AVAILABLE',
    b52Destroyed: 0,
    b52Target: 3,
    noelStage: 'AVAILABLE',
    noelDelivered: 0,
    noelTotal: 6,
    cambodiaStage: 'NEED_BORDER_PASS',
    borderPaid: false,
    londonStage: 'GO_TO_LONDON',
    blitzTimeLeft: 120,
    bunkerPaid: false,
    inBunker: false,
    icelandStage: 'GO_TO_ICELAND',
    perfectHotdogs: 0,
    hotdogTarget: 5,
    nationMissions: INITIAL_NATION_MISSIONS,
    activeNationMission: null,
    islands: INITIAL_ISLAND_MISSIONS,
    activeIslandMission: null,
  },
  nearbyPrompt: null,
  nearbyActionType: null,
  nearbyTargetId: null,
  inHouseName: null,
  speedBuffSec: 0,
  damageBuffSec: 0,
  activeToast: null,
  score: 0,
};

function getWantedDescription(stars: number): string {
  switch (stars) {
    case 1:
      return '1 sao · 1 Cảnh sát (Phạt $5)';
    case 2:
      return '2 sao · Gấp 3 lực lượng (Phạt $15)';
    case 3:
      return '3 sao · Thêm Xe Cảnh sát (Phạt $50)';
    case 4:
      return '4 sao · Đặc nhiệm SWAT can thiệp (Phạt $150)';
    case 5:
      return '5 sao · FBI truy lùng toàn thành phố (Phạt $350)';
    default:
      return 'An toàn · Không bị truy nã';
  }
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE_MENU');
  const [hud, setHud] = useState<HudSnapshot>(INITIAL_HUD);
  const [activeShop, setActiveShop] = useState<ShopId | null>(null);
  const [activeSport, setActiveSport] = useState<SportsGameType | null>(null);
  const [showCountryModal, setShowCountryModal] = useState(false);
  const [showAseanMissions, setShowAseanMissions] = useState(false);
  const [showIslandsModal, setShowIslandsModal] = useState(false);
  const [showHotdogModal, setShowHotdogModal] = useState(false);
  const [showLighthouseModal, setShowLighthouseModal] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [muted, setMuted] = useState(false);
  const [bustedInfo, setBustedInfo] = useState<{ stars: number; fine: number } | null>(null);
  const [showTouchControls, setShowTouchControls] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(pointer: coarse)').matches ||
      /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)
    );
  });
  const [missionsCollapsed, setMissionsCollapsed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  useEffect(() => {
    const onFirstTouch = () => setShowTouchControls(true);
    window.addEventListener('touchstart', onFirstTouch, { once: true, passive: true });
    return () => window.removeEventListener('touchstart', onFirstTouch);
  }, []);

  const controllerRef = useRef<GameController | null>(null);
  const minimapCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleHudUpdate = useCallback((next: HudSnapshot) => {
    setHud(next);
  }, []);

  const handleOpenShop = useCallback((shopId: ShopId) => {
    setActiveShop(shopId);
  }, []);

  const handleOpenSports = useCallback((sport: SportsGameType) => {
    setActiveSport(sport);
  }, []);

  const handleOpenHotdogBakery = useCallback(() => {
    setShowHotdogModal(true);
  }, []);

  const handleOpenLighthouseRepair = useCallback(() => {
    setShowLighthouseModal(true);
  }, []);

  const handleCraftPerfectHotdog = useCallback(() => {
    controllerRef.current?.craftPerfectHotdog();
  }, []);

  const handleCompleteLighthouse = useCallback(() => {
    controllerRef.current?.completeLighthouseMission();
  }, []);

  const handleTrackIsland = useCallback((id: IslandId) => {
    controllerRef.current?.setActiveIslandMission(id);
  }, []);

  const handleBusted = useCallback((stars: number, fine: number) => {
    setBustedInfo({ stars, fine });
    setScreen('GAME_OVER');
  }, []);

  const handleMainVictory = useCallback(() => {
    setScreen('VICTORY');
  }, []);

  const handleBuy = (shopId: ShopId, item: ShopItem) => {
    controllerRef.current?.buyItem(shopId, item);
  };

  const handleEarnSportsCash = (amount: number, reason: string) => {
    controllerRef.current?.addCash(amount, reason);
  };

  const handleSelectCountry = (id: string) => {
    controllerRef.current?.setCountrySkin(id);
  };

  const handleSelectHat = (hat: HatId) => {
    controllerRef.current?.setHat(hat);
  };

  const handleSelectWeapon = (wId: WeaponId) => {
    controllerRef.current?.selectWeapon(wId);
  };

  const toggleMute = () => {
    soundFX.muted = !muted;
    setMuted(!muted);
  };

  const isModalOpen =
    activeShop !== null ||
    activeSport !== null ||
    showCountryModal ||
    showAseanMissions ||
    showIslandsModal ||
    showHotdogModal ||
    showLighthouseModal ||
    showGuide;
  const completedNationCount = NATION_MISSION_ORDER.filter(
    (id) => hud.missions.nationMissions[id]?.status === 'COMPLETED'
  ).length;
  const completedIslandCount = ISLAND_ORDER.filter(
    (id) => hud.missions.islands[id]?.status === 'COMPLETED'
  ).length;
  const activeNatDef = hud.missions.activeNationMission
    ? NATION_MISSIONS[hud.missions.activeNationMission]
    : null;
  const activeNatState = hud.missions.activeNationMission
    ? hud.missions.nationMissions[hud.missions.activeNationMission]
    : null;
  const activeIslDef = hud.missions.activeIslandMission
    ? ISLANDS[hud.missions.activeIslandMission]
    : null;
  const activeIslState = hud.missions.activeIslandMission
    ? hud.missions.islands[hud.missions.activeIslandMission]
    : null;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* 2.5D Game World Canvas */}
      <GameCanvas
        screen={screen}
        isModalOpen={isModalOpen}
        minimapCanvasRef={minimapCanvasRef}
        controllerRef={controllerRef}
        onHudUpdate={handleHudUpdate}
        onOpenShop={handleOpenShop}
        onOpenSports={handleOpenSports}
        onOpenHotdogBakery={handleOpenHotdogBakery}
        onOpenLighthouseRepair={handleOpenLighthouseRepair}
        onBusted={handleBusted}
        onMainVictory={handleMainVictory}
      />

      {/* TITLE MENU */}
      {screen === 'TITLE_MENU' && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/82 backdrop-blur-md p-6">
          <div className="w-full max-w-3xl bg-slate-900/95 border border-slate-700/80 rounded-2xl shadow-2xl p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex items-center gap-2 shrink-0 bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                <CountryballPreview countryId={hud.countryId} hat={hud.hat} size={92} />
                <CountryballPreview countryId="laos" hat="none" size={76} />
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="text-xs font-bold text-sky-300 tracking-wide">
                  UPDATE ISLANDS · 5 ĐẢO LỚN NHỎ &amp; TÀU CAO TỐC + ĐẢO ICELAND + ĐÔNG NAM Á
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1 tracking-tight">
                  Countryballs Theft Combat
                </h1>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  Vào vai <strong className="text-red-400">Việt Nam</strong> giải cứu anh em{' '}
                  <strong className="text-sky-300">Lào</strong> &amp; <strong className="text-rose-300">Campuchia</strong>,
                  lái <strong>Tàu Cao Tốc</strong> vượt Biển Đông khám phá{' '}
                  <strong>5 Hòn Đảo Lớn Nhỏ</strong> (Kho Báu Hải Tặc, Núi Lửa Santorini, San Hô Maldives, Hải Đăng Bão Tố, Cối Xay Gió Hawaii),
                  lên <strong>Đảo Iceland</strong> làm Hotdog và bật dàn máy <strong>9 Quốc Gia</strong>!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 text-xs text-slate-300">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                <div className="font-bold text-slate-100 mb-1">Điều khiển</div>
                <div>WASD / Mũi tên: Di chuyển & Lái xe</div>
                <div>Chuột trái / Space: Bắn & Đập phá</div>
                <div>E: Vào cửa hàng / Phát quà / Cứu Lào</div>
                <div>F: Lên hoặc Xuống xe & Tiêm kích</div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                <div className="font-bold text-slate-100 mb-1">4 Cửa hàng đặc biệt</div>
                <div>• Cửa hàng Súng Liên Xô (AK-47, RPG-7)</div>
                <div>• Cửa hàng Dân Chủ Mỹ (M4A1, Laser)</div>
                <div>• Cửa hàng Trung Quốc (Pháo hoa, Giáp)</div>
                <div>• Cửa hàng Thực Phẩm Pháp (Bánh mì, Vang)</div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                <div className="font-bold text-slate-100 mb-1">Truy nã 1–5 Sao</div>
                <div>1 sao: 1 Cảnh sát (Phạt $5)</div>
                <div>2 sao: Gấp 3 lực lượng (Phạt $15)</div>
                <div>3 sao: Xe Cảnh sát · 4 sao: SWAT</div>
                <div>5 sao: FBI truy lùng gắt gao</div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => setShowCountryModal(true)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm font-semibold text-slate-200 transition-colors flex items-center gap-2"
              >
                <Flag className="w-4 h-4 text-amber-400" />
                Đổi Quốc Gia ({getCountryName(hud.countryId)})
              </button>

              <button
                onClick={() => setScreen('PLAYING')}
                className="px-7 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-base shadow-lg shadow-red-900/40 transition-colors cursor-pointer"
              >
                Bắt Đầu Chiến Đấu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* IN-GAME HUD */}
      {screen === 'PLAYING' && (
        <>
          {/* TOP-LEFT: Player Status & Cash */}
          <div className="fixed top-4 left-4 z-20 flex items-center gap-3 bg-slate-900/88 backdrop-blur-md border border-slate-700/80 rounded-xl px-4 py-2.5 shadow-xl">
            <button
              onClick={() => setShowCountryModal(true)}
              className="group relative rounded-lg hover:bg-slate-800 p-1 transition-colors"
              title="Bấm để đổi Quốc Gia hoặc Mũ"
            >
              <CountryballPreview countryId={hud.countryId} hat={hud.hat} size={50} />
            </button>

            <div className="min-w-[175px]">
              <div className="flex items-center justify-between gap-3">
                <span className="font-bold text-sm text-white truncate max-w-[130px]">
                  {getCountryName(hud.countryId)}
                </span>
                <span className="font-mono-num text-sm font-bold text-emerald-400">
                  ${hud.cash.toLocaleString()}
                </span>
              </div>

              {/* HP Bar */}
              <div className="mt-1.5 flex items-center gap-2">
                <div className="flex-1 h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 transition-all duration-150"
                    style={{ width: `${Math.max(0, (hud.hp / hud.maxHp) * 100)}%` }}
                  />
                </div>
                <span className="font-mono-num text-[11px] text-slate-300 w-16 text-right">
                  HP {hud.hp}/{hud.maxHp}
                </span>
              </div>

              {/* Armor Bar */}
              <div className="mt-1 flex items-center gap-2">
                <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-400 transition-all duration-150"
                    style={{ width: `${Math.max(0, (hud.armor / hud.maxArmor) * 100)}%` }}
                  />
                </div>
                <span className="font-mono-num text-[11px] text-sky-300 w-16 text-right">
                  Giáp {hud.armor}
                </span>
              </div>

              {(hud.speedBuffSec > 0 || hud.damageBuffSec > 0) && (
                <div className="mt-1 flex items-center gap-2 text-[11px] text-amber-300 font-mono-num">
                  {hud.speedBuffSec > 0 && <span>Chạy nhanh {hud.speedBuffSec}s</span>}
                  {hud.damageBuffSec > 0 && <span>+50% DMG {hud.damageBuffSec}s</span>}
                </div>
              )}
            </div>
          </div>

          {/* LEFT-MIDDLE: Mission Tracker (Collapsible on Android/Mobile) */}
          <div className="fixed top-28 sm:top-32 left-3 sm:left-4 z-20 w-60 sm:w-72 bg-slate-900/85 backdrop-blur-md border border-slate-700/75 rounded-xl p-3 shadow-xl space-y-2">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setMissionsCollapsed((v) => !v)}
                className="flex items-center gap-1.5 text-xs font-bold text-amber-400"
              >
                <span>Nhiệm Vụ Chiến Dịch</span>
                {missionsCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => setShowTouchControls((v) => !v)}
                className={`px-2 py-1 rounded-md text-[10px] font-semibold border flex items-center gap-1 transition-colors ${
                  showTouchControls
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
                title="Bật/Tắt nút di chuyển cảm ứng cho Android"
              >
                <Gamepad2 className="w-3 h-3" />
                <span>Nút Android</span>
              </button>
            </div>

            {!missionsCollapsed && (
              <>
                {/* Main Mission */}
                <div className="text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-slate-100">
                    <Shield className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span>Chính: Cứu người anh em Lào</span>
                  </div>
                  <div className="text-slate-400 mt-0.5 pl-5">
                    {hud.missions.mainStage === 'INFILTRATE_BASE' && 'Đi tới Căn cứ Tư bản (Đông Bắc)'}
                    {hud.missions.mainStage === 'BREACH_AND_DEFEAT' && 'Phá cổng sắt, diệt lính gác & nhấn [E] cứu Lào'}
                    {hud.missions.mainStage === 'ESCORT_LAOS_HOME' && 'Đưa Lào về Trụ sở Việt Nam (Tây Nam)'}
                    {hud.missions.mainStage === 'COMPLETED' && 'Đã giải cứu Lào thành công!'}
                  </div>
                </div>

                {/* Side Mission 1: Air Combat B-52 */}
                <div className="text-xs border-t border-slate-800 pt-2">
                  <div className="flex items-center justify-between font-semibold text-slate-100">
                    <span className="flex items-center gap-1.5">
                      <Plane className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      Bắn hạ B-52 Mỹ
                    </span>
                    <span className="font-mono-num text-amber-300">
                      {hud.missions.b52Destroyed}/{hud.missions.b52Target}
                    </span>
                  </div>
                  <div className="text-slate-400 mt-0.5 pl-5">
                    {hud.missions.airStage === 'COMPLETED'
                      ? 'Đã nhận Mũ Phi Công & $2,500'
                      : 'Lấy MiG-21 ở Sân bay (Tây Bắc) bắn hạ 3 B-52'}
                  </div>
                </div>

                {/* Side Mission 2: Noel Santa Canada */}
                <div className="text-xs border-t border-slate-800 pt-2">
                  <div className="flex items-center justify-between font-semibold text-slate-100">
                    <span className="flex items-center gap-1.5">
                      <Gift className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      Noel Ông Già Canada
                    </span>
                    <span className="font-mono-num text-emerald-300">
                      {hud.missions.noelDelivered}/{hud.missions.noelTotal}
                    </span>
                  </div>
                  <div className="text-slate-400 mt-0.5 pl-5">
                    {hud.missions.noelStage === 'AVAILABLE' && 'Gặp Ông già Noel Canada ở Quảng trường (Đông Nam)'}
                    {hud.missions.noelStage === 'IN_PROGRESS' && 'Phát quà cho 6 căn nhà đánh dấu đỏ ($4,500)'}
                    {hud.missions.noelStage === 'COMPLETED' && 'Hoàn thành! Đã nhận $4,500'}
                  </div>
                </div>

                {/* Side Mission 3: Cambodia Pol Pot */}
                <div className="text-xs border-t border-slate-800 pt-2">
                  <div className="flex items-center justify-between font-semibold text-slate-100">
                    <span className="flex items-center gap-1.5">
                      <Swords className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      Cứu Campuchia (Pol Pot)
                    </span>
                    <span className="font-mono-num text-amber-300">
                      {hud.missions.borderPaid ? 'Đã qua' : '$5,000'}
                    </span>
                  </div>
                  <div className="text-slate-400 mt-0.5 pl-5">
                    {hud.missions.cambodiaStage === 'NEED_BORDER_PASS' &&
                      'Kiếm đủ $5,000 tới Cửa Khẩu Biên Giới (Đông)'}
                    {hud.missions.cambodiaStage === 'RESCUE_PRISONER' &&
                      'Hạ quân Pol Pot và nhấn [E] cứu Campuchia (+$8,000)'}
                    {hud.missions.cambodiaStage === 'COMPLETED' && 'Đã giải cứu Campuchia thành công!'}
                  </div>
                </div>

                {/* Side Mission 4: London Titanic & German Blitz (2 min) */}
                <div className="text-xs border-t border-slate-800 pt-2">
                  <div className="flex items-center justify-between font-semibold text-slate-100">
                    <span className="flex items-center gap-1.5">
                      <Anchor className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      Đảo Anh & Pháo kích Đức
                    </span>
                    <span className="font-mono-num text-amber-300">
                      {hud.missions.londonStage === 'COMPLETED'
                        ? 'Xong'
                        : `${Math.floor(hud.missions.blitzTimeLeft / 60)}:${String(
                            Math.ceil(hud.missions.blitzTimeLeft) % 60
                          ).padStart(2, '0')}`}
                    </span>
                  </div>
                  <div className="text-slate-400 mt-0.5 pl-5">
                    {hud.missions.londonStage === 'GO_TO_LONDON' &&
                      'Đi Tàu Titanic (Bến Nam) qua Đại Tây Dương tới Luân Đôn'}
                    {hud.missions.londonStage === 'READY' &&
                      'Gặp Chỉ Huy Anh gần Big Ben để bắt đầu (Tầng hầm $12,000)'}
                    {hud.missions.londonStage === 'SURVIVING' &&
                      'Sống sót Pháo kích Đức 2 phút (Né bom / Tầng hầm $12k)!'}
                    {hud.missions.londonStage === 'COMPLETED' && 'Hoàn thành! Đã nhận $15,000 & Mũ Phớt Anh'}
                  </div>
                </div>
                {/* Side Mission 5: Update Đông Nam Á & Mông Cổ (9 Nation Machine Missions) */}
                <div className="text-xs border-t border-slate-800 pt-2">
                  <div className="flex items-center justify-between font-semibold text-slate-100">
                    <span className="flex items-center gap-1.5">
                      <Globe2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      Bật Máy 9 Quốc Gia (ĐNA &amp; Mông Cổ)
                    </span>
                    <span className="font-mono-num text-emerald-300">{completedNationCount}/9</span>
                  </div>
                  <div className="text-slate-400 mt-0.5 pl-5">
                    {activeNatDef && activeNatState
                      ? `${activeNatDef.countryName}: Đã bật ${activeNatState.progress}/${activeNatState.target} máy`
                      : 'Tới Brunei ngoài biển & 8 quốc gia Đông bản đồ để bật máy'}
                  </div>
                </div>

                {/* Side Mission 6: Đảo Bí Ẩn Iceland & 5 Hotdog Hoàn Hảo */}
                <div className="text-xs border-t border-slate-800 pt-2">
                  <div className="flex items-center justify-between font-semibold text-slate-100">
                    <span className="flex items-center gap-1.5">
                      <UtensilsCrossed className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                      Đảo Iceland &amp; 5 Hotdog
                    </span>
                    <span className="font-mono-num text-amber-300">
                      {hud.missions.perfectHotdogs}/{hud.missions.hotdogTarget}
                    </span>
                  </div>
                  <div className="text-slate-400 mt-0.5 pl-5">
                    {hud.missions.icelandStage === 'GO_TO_ICELAND' &&
                      'Đi Tàu Hơi Nước (Bến Bắc) lên hướng Bắc tới Đảo Iceland'}
                    {hud.missions.icelandStage === 'READY' &&
                      'Vào Tiệm Bánh Hotdog làm 5 chiếc hoàn hảo nhất (+$12k)'}
                    {hud.missions.icelandStage === 'COMPLETED' &&
                      'Hoàn thành! Đã nhận $12,000 & Mũ Đầu Bếp'}
                  </div>
                </div>
                {/* Side Mission 7: Update Islands (5 Large & Small Islands) */}
                <div className="text-xs border-t border-slate-800 pt-2">
                  <div className="flex items-center justify-between font-semibold text-slate-100">
                    <span className="flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      Update Islands (5 Đảo Lớn Nhỏ)
                    </span>
                    <span className="font-mono-num text-sky-300">{completedIslandCount}/{ISLAND_ORDER.length}</span>
                  </div>
                  <div className="text-slate-400 mt-0.5 pl-5">
                    {activeIslDef && activeIslState
                      ? `${activeIslDef.name}: ${activeIslState.progress}/${activeIslState.target}`
                      : 'Lấy Tàu Cao Tốc tại Bến Đông Bắc / Đông Nam ra 5 đảo'}
                  </div>
                </div>
              </>
            )}

            {/* Quick Action Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => setShowCountryModal(true)}
                className="flex-1 px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-semibold text-slate-200 transition-colors whitespace-nowrap"
              >
                Đổi Quốc Gia
              </button>
              <button
                onClick={() => setShowIslandsModal(true)}
                className="px-2.5 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-600 border border-sky-500/60 text-[11px] font-bold text-white transition-colors flex items-center gap-1 whitespace-nowrap"
                title="Xem 5 Hòn Đảo Lớn Nhỏ trong Update Islands"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Quần Đảo ({completedIslandCount}/5)</span>
              </button>
              <button
                onClick={() => setShowAseanMissions(true)}
                className="px-2.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-600 border border-teal-500/60 text-[11px] font-bold text-white transition-colors flex items-center gap-1 whitespace-nowrap"
                title="Xem 9 nhiệm vụ Update Đông Nam Á & Mông Cổ"
              >
                <Globe2 className="w-3.5 h-3.5" />
                <span>ĐNA ({completedNationCount}/9)</span>
              </button>
              <button
                onClick={() => setActiveSport('soccer')}
                className="px-2.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 border border-emerald-500/60 text-[11px] font-bold text-white transition-colors flex items-center gap-1 whitespace-nowrap"
                title="Chơi Bóng Đá & Quyền Anh kiếm tiền"
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Thể Thao ($)</span>
              </button>
              <button
                onClick={() => setShowGuide(true)}
                className="px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-semibold text-slate-200 transition-colors"
                title="Hướng dẫn & Bản đồ cửa hàng"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={toggleMute}
                className="px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-semibold text-slate-200 transition-colors"
                title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              >
                {muted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* TOP-RIGHT: Wanted Level & Minimap */}
          <div className="fixed top-4 right-4 z-20 flex flex-col items-end gap-2">
            {/* Wanted Stars Box */}
            <div className="bg-slate-900/88 backdrop-blur-md border border-slate-700/80 rounded-xl px-4 py-2.5 shadow-xl text-right">
              <div className="flex items-center justify-end gap-1">
                {[1, 2, 3, 4, 5].map((starIdx) => (
                  <Star
                    key={starIdx}
                    className={`w-5 h-5 transition-transform ${
                      starIdx <= hud.wantedStars
                        ? 'fill-amber-400 text-amber-400 scale-110'
                        : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>
              <div className="text-[11px] font-medium text-slate-300 mt-1">
                {getWantedDescription(hud.wantedStars)}
              </div>
            </div>

            {/* Minimap */}
            <div className="bg-slate-900/90 border border-slate-700/80 rounded-xl p-1.5 shadow-xl">
              <canvas ref={minimapCanvasRef} width={156} height={120} className="rounded-lg block" />
              <div className="mt-1 px-1 flex items-center justify-between text-[10px] text-slate-400">
                <span>Vàng: Cửa hàng</span>
                <span>Đỏ: Nhà Noel</span>
              </div>
            </div>
          </div>

          {/* TOP-CENTER: Live German Blitz Survival Countdown OR Toast Notification */}
          {hud.missions.londonStage === 'SURVIVING' && (
            <div className="fixed top-4 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-xl bg-red-950/95 border-2 border-red-500 shadow-2xl text-center">
              <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold text-red-200">
                <ShieldAlert className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>
                  PHÁO KÍCH ĐỨC: {Math.floor(hud.missions.blitzTimeLeft / 60)}:
                  {String(Math.ceil(hud.missions.blitzTimeLeft) % 60).padStart(2, '0')}
                </span>
              </div>
              <div className="text-[11px] font-semibold text-amber-300 mt-0.5">
                {hud.missions.inBunker
                  ? 'Đang trú ẩn trong Tầng Hầm — An toàn 100%!'
                  : hud.missions.bunkerPaid
                    ? 'Ngoài trời — Né vòng đỏ hoặc vào Tầng Hầm!'
                    : 'Né vòng đỏ hoặc trả $12,000 xuống Tầng Hầm!'}
              </div>
            </div>
          )}

          {hud.activeToast && (
            <div
              className={`fixed left-1/2 -translate-x-1/2 z-30 max-w-lg px-5 py-2.5 rounded-xl bg-slate-900/95 border border-amber-500/70 shadow-2xl text-center ${
                hud.missions.londonStage === 'SURVIVING' ? 'top-20' : 'top-5'
              }`}
            >
              <span className="text-sm font-semibold text-amber-300">{hud.activeToast}</span>
            </div>
          )}

          {/* BOTTOM-CENTER: Contextual Prompt + Weapon Hotbar */}
          <div
            className={`fixed left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 max-w-[54vw] sm:max-w-[70vw] ${
              showTouchControls ? 'bottom-4' : 'bottom-4'
            }`}
          >
            {hud.nearbyPrompt && (
              <button
                onClick={() => {
                  if (hud.nearbyActionType === 'vehicle') controllerRef.current?.triggerVehicleToggle();
                  else controllerRef.current?.triggerInteract();
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-xl transition-transform active:scale-95 whitespace-nowrap"
              >
                {hud.nearbyPrompt}
              </button>
            )}

            {hud.inVehicle ? (
              <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700 shadow-xl text-[11px] sm:text-xs">
                <span className="font-bold text-amber-400 whitespace-nowrap">
                  {hud.inVehicle === 'mig21'
                    ? 'MiG-21'
                    : hud.inVehicle === 'titanic'
                      ? 'Tàu Titanic'
                      : hud.inVehicle === 'steamship'
                        ? 'Tàu Hơi Nước'
                        : hud.inVehicle === 'speedboat'
                          ? 'Tàu Cao Tốc'
                          : hud.inVehicle === 'london_bus'
                            ? 'Bus 2 Tầng Anh'
                            : 'Đang lái xe'}
                </span>
                <span className="text-slate-300 hidden sm:inline">
                  {hud.inVehicle === 'mig21'
                    ? 'Lái hướng nào bay hướng đó · Space/BẮN: Hạ B-52 · F: Hạ cánh'
                    : hud.inVehicle === 'titanic'
                      ? 'Kéo cần/WASD hướng Nam để vượt biển sang Đảo Anh · F: Cập bến'
                      : hud.inVehicle === 'steamship'
                        ? 'Kéo cần/WASD hướng Bắc tới Đảo Bí Ẩn Iceland · F: Cập bến'
                        : hud.inVehicle === 'speedboat'
                          ? 'Kéo cần/WASD vượt Biển Đông tới 5 Đảo Lớn Nhỏ · F: Lên bờ đảo'
                          : 'Lái hướng nào xe chạy hướng đó · F: Xuống xe'}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 overflow-x-auto max-w-full bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-1.5 shadow-xl">
                {WEAPON_ORDER.map((wId, idx) => {
                  const owned = hud.ownedWeapons.includes(wId);
                  if (!owned) return null;
                  const def = WEAPONS[wId];
                  const active = hud.activeWeapon === wId;
                  const ammoVal = hud.ammo[wId];
                  return (
                    <button
                      key={wId}
                      onClick={() => handleSelectWeapon(wId)}
                      className={`shrink-0 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-left transition-colors border min-w-[72px] sm:min-w-[82px] ${
                        active
                          ? 'bg-red-600/90 border-amber-400 text-white'
                          : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-[10px] opacity-80">
                        <span className="font-mono-num">[{idx + 1}]</span>
                        <span className="font-mono-num">{ammoVal === -1 ? '∞' : ammoVal}</span>
                      </div>
                      <div className="text-[11px] sm:text-xs font-bold truncate mt-0.5">{def.shortName}</div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* ANDROID / TOUCH ON-SCREEN CONTROLS */}
          {showTouchControls && !isModalOpen && (
            <MobileControls
              inVehicle={!!hud.inVehicle}
              hasInteractable={!!hud.nearbyPrompt && hud.nearbyActionType !== 'vehicle'}
              onMove={(dx, dy) => controllerRef.current?.setTouchMove(dx, dy)}
              onFireChange={(firing) => controllerRef.current?.setTouchFire(firing)}
              onInteract={() => controllerRef.current?.triggerInteract()}
              onVehicleToggle={() => controllerRef.current?.triggerVehicleToggle()}
            />
          )}
        </>
      )}

      {/* BUSTED / GAME OVER MODAL */}
      {screen === 'GAME_OVER' && bustedInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4">
          <div className="w-full max-w-md bg-slate-900 border border-red-500/60 rounded-2xl p-6 text-center shadow-2xl">
            <div className="text-3xl font-extrabold text-red-500">BỊ BẮT / HẠ GỤC!</div>
            <p className="text-sm text-slate-300 mt-2">
              {bustedInfo.stars > 0
                ? `Bạn bị truy nã mức ${bustedInfo.stars} sao và phải nộp tiền phạt theo luật thị trấn.`
                : 'Bạn đã hết máu trong giao tranh và được đưa về Trụ sở Việt Nam.'}
            </p>
            <div className="my-5 p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-xs text-slate-400">Tiền phạt truy nã ({bustedInfo.stars} sao)</div>
              <div className="text-2xl font-bold text-amber-400 font-mono-num mt-1">
                -${bustedInfo.fine.toLocaleString()}
              </div>
            </div>
            <button
              onClick={() => {
                controllerRef.current?.resetAfterBusted();
                setBustedInfo(null);
                setScreen('PLAYING');
              }}
              className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold transition-colors cursor-pointer"
            >
              Nộp Phạt & Tiếp Tục Chiến Đấu
            </button>
          </div>
        </div>
      )}

      {/* VICTORY MODAL (Main Mission Completed) */}
      {screen === 'VICTORY' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-amber-400/70 rounded-2xl p-7 text-center shadow-2xl">
            <div className="flex items-center justify-center gap-3 mb-4">
              <CountryballPreview countryId={hud.countryId} hat={hud.hat} size={78} />
              <CountryballPreview countryId="laos" hat="none" size={78} />
            </div>
            <h2 className="text-2xl font-extrabold text-amber-400">
              GIẢI CỨU ANH EM LÀO THÀNH CÔNG!
            </h2>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Bạn đã phá tan căn cứ Tư bản và đưa người anh em chí cốt Lào trở về Trụ Sở Việt Nam an toàn!
              Phần thưởng chiến dịch: <strong className="text-emerald-400 font-mono-num">+$10,000</strong>.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setScreen('PLAYING')}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Tiếp Tục Chơi Tự Do
              </button>
              <button
                onClick={() => {
                  controllerRef.current?.restartFullGame();
                  setScreen('PLAYING');
                }}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-sm transition-colors flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Chơi Lại Từ Đầu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GUIDE MODAL */}
      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Crosshair className="w-5 h-5 text-amber-400" />
                Bản Đồ & Hướng Dẫn Nhanh
              </h3>
              <button
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs text-slate-300 leading-relaxed">
              <p>
                <strong className="text-red-400">1. Nhiệm vụ chính (Cứu Lào):</strong> Đi về phía Đông Bắc tới Căn cứ
                Tư bản. Dùng súng hoặc RPG-7 phá hủy <strong>Cổng Sắt</strong>, hạ hết lính gác & Trùm Tư bản rồi nhấn{' '}
                <strong>[E]</strong> cạnh Lào để đưa Lào về Trụ Sở Việt Nam (Tây Nam).
              </p>
              <p>
                <strong className="text-sky-400">2. Nhiệm vụ Không chiến B-52:</strong> Lên góc Tây Bắc (Sân bay), nhấn{' '}
                <strong>[F]</strong> để lái <strong>Tiêm kích MiG-21</strong>. Nhấn <strong>Space / Chuột trái</strong>{' '}
                bắn hạ 3 chiếc <strong>B-52 Mỹ</strong> để mở khóa <strong>Mũ Phi Công</strong>!
              </p>
              <p>
                <strong className="text-emerald-400">3. Nhiệm vụ Noel ($4,500):</strong> Tới Quảng trường Noel (Đông Nam)
                gặp <strong>Ông Già Noel Canada</strong> nhấn <strong>[E]</strong>, sau đó giao quà cho 6 căn nhà có vòng
                sáng đỏ để nhận ngay <strong>$4,500</strong>!
              </p>
              <p>
                <strong className="text-amber-400">4. Cửa hàng & Phá hoại:</strong> Tới 4 cửa hàng (Trung Quốc, Dân Chủ
                Mỹ, Súng Liên Xô, Thực Phẩm Pháp) đứng vào vòng vàng và nhấn <strong>[E]</strong> để mua súng, giáp, đồ ăn.
                Đập phá thùng gỗ, tượng $, thùng xăng để nhặt tiền!
              </p>
              <p>
                <strong className="text-rose-400">5. Cứu Campuchia & 2 Trò Thể Thao:</strong> Vào <strong>Sân Bóng Đá</strong> hoặc{' '}
                <strong>Đấu Trường Quyền Anh</strong> (hoặc bấm nút <strong>Thể Thao ($)</strong>) để kiếm đủ{' '}
                <strong>$5,000</strong> nộp phí tại <strong>Cửa Khẩu Biên Giới</strong> (phía Đông), tiêu diệt quân{' '}
                <strong>Pol Pot</strong> và giải cứu Campuchia (+$8,000)!
              </p>
              <p>
                <strong className="text-sky-300">6. Tàu Titanic, Đảo Anh & Pháo kích Đức (2 phút):</strong> Xuống{' '}
                <strong>Bến Tàu phía Nam</strong> nhấn <strong>[F]</strong> lên <strong>Tàu Titanic</strong> vượt biển tới{' '}
                <strong>Luân Đôn</strong> (Big Ben, Cung điện Buckingham, Tower Bridge, London Eye, Bảo tàng Anh). Gặp{' '}
                <strong>Chỉ Huy Anh</strong> nhấn <strong>[E]</strong> để sống sót 2 phút Pháo kích Đức (trả{' '}
                <strong>$12,000</strong> vào Tầng Hầm hoặc né vòng đỏ) nhận ngay <strong>+$15,000</strong>!
              </p>
              <p>
                <strong className="text-cyan-300">7. Tính năng Vào Nhà:</strong> Đứng trước cửa phát sáng xanh của mọi
                căn nhà thị trấn, Trụ sở Việt Nam, Ngân hàng, Quán Cà Phê, Xưởng Cơ Khí, Đồn Cảnh Sát, Cung điện
                Buckingham hoặc Bảo tàng Anh rồi nhấn <strong>[E]</strong> để bước vào phòng, hồi máu, cạy két sắt, xóa
                truy nã hoặc trú ẩn!
              </p>
              <p>
                <strong className="text-emerald-300">8. Update Đông Nam Á &amp; Mông Cổ (Bật Máy 9 Quốc Gia):</strong> Sang
                phía Đông bản đồ tới <strong>Biển Brunei</strong> (đi ra cầu giàn khoan ngoài biển bật 3 máy tìm dầu mỏ!)
                cùng 8 quốc gia khác (Thái Lan, Singapore, Malaysia, Indonesia, Philippines, Myanmar, Đông Timor, Mông Cổ)
                — tới từng trạm máy nhấn <strong>[E]</strong> để bật máy hoàn thành nhiệm vụ!
              </p>
              <p>
                <strong className="text-teal-300">9. Đảo Bí Ẩn Iceland &amp; 5 Hotdog Hoàn Hảo:</strong> Lên{' '}
                <strong>Bến Tàu phía Bắc</strong> nhấn <strong>[F]</strong> lái <strong>Tàu Hơi Nước</strong> đi lên
                hướng Bắc tới <strong>Đảo Bí Ẩn Iceland</strong>. Vào <strong>Tiệm Bánh Hotdog</strong> nhấn{' '}
                <strong>[E]</strong> nướng &amp; làm <strong>5 chiếc Hotdog Hoàn Hảo nhất</strong> để nhận{' '}
                <strong>+$12,000</strong> &amp; <strong>Mũ Đầu Bếp</strong>!
              </p>
              <p>
                <strong className="text-sky-300">10. Update Islands (5 Hòn Đảo Lớn Nhỏ):</strong> Ra{' '}
                <strong>Bến Đông Bắc</strong> hoặc <strong>Bến Đông Nam</strong> nhấn <strong>[F]</strong> lái{' '}
                <strong>Tàu Cao Tốc Quần Đảo</strong> khám phá 5 hòn đảo với nhiệm vụ riêng: <strong>Đảo Kho Báu Hải Tặc</strong>{' '}
                (Đảo Lớn · diệt hải tặc &amp; đào 3 điểm X), <strong>Đảo Núi Lửa Santorini</strong> (Đảo Lớn · né dung nham khóa 4 van băng),{' '}
                <strong>Đảo San Hô Maldives</strong> (Đảo Nhỏ · dọn 5 lưới ma), <strong>Đảo Hải Đăng Bão Tố</strong>{' '}
                (Đảo Nhỏ · giải mạch thắp sáng 3 tần số), và <strong>Đảo Cối Xay Gió Hawaii</strong> (Đảo Nhỏ · diệt lính đánh thuê thu 3 hòm dù)!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* UPDATE ĐÔNG NAM Á & MÔNG CỔ MISSION MODAL */}
      {showAseanMissions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-3xl bg-slate-900 border border-emerald-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
              <div>
                <h2 className="text-lg font-extrabold text-emerald-300 flex items-center gap-2">
                  <Globe2 className="w-5 h-5" />
                  Update Đông Nam Á &amp; Thảo Nguyên Mông Cổ ({completedNationCount}/9)
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Lái xe sang phía Đông bản đồ qua các tuyến đường lớn để gặp Sứ giả từng quốc gia và nhận nhiệm vụ!
                </p>
              </div>
              <button
                onClick={() => setShowAseanMissions(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {NATION_MISSION_ORDER.map((id) => {
                const def = NATION_MISSIONS[id];
                const mState = hud.missions.nationMissions[id];
                const done = mState?.status === 'COMPLETED';
                const inProg = mState?.status === 'IN_PROGRESS';
                return (
                  <div
                    key={id}
                    className={`p-3.5 rounded-xl border transition-colors ${
                      done
                        ? 'bg-emerald-950/35 border-emerald-500/60'
                        : inProg
                          ? 'bg-sky-950/35 border-sky-400/70'
                          : 'bg-slate-950/75 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CountryballPreview countryId={id} hat={def.envoyHat} size={50} />
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-sm text-white truncate">{def.countryName}</div>
                        <div className="text-[11px] font-semibold text-amber-300 truncate">{def.title}</div>
                      </div>
                    </div>

                    <div className="mt-2.5 text-[11px] text-slate-300 space-y-1">
                      <div>
                        Mục tiêu:{' '}
                        <span className="text-slate-100 font-semibold">
                          {def.machineVerb} ({def.target} máy)
                        </span>
                      </div>
                      <div className="text-slate-400">{def.locationHint}</div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                      <span className="font-mono-num font-bold text-emerald-400">
                        +${def.rewardCash.toLocaleString()}
                        {def.rewardHatName ? ` + Nón` : ''}
                      </span>
                      {done ? (
                        <span className="flex items-center gap-1 font-bold text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Xong
                        </span>
                      ) : inProg ? (
                        <span className="font-mono-num font-bold text-sky-300">
                          {mState.progress}/{mState.target}
                        </span>
                      ) : (
                        <span className="text-amber-300 font-semibold">Tới bật máy [E]</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SHOPS, SPORTS & COUNTRY SELECTOR MODALS */}
      <ShopModal
        shopId={activeShop}
        cash={hud.cash}
        ownedWeapons={hud.ownedWeapons}
        unlockedHats={hud.unlockedHats}
        onBuy={handleBuy}
        onClose={() => setActiveShop(null)}
      />

      <SportsModal
        sport={activeSport}
        playerCountryId={hud.countryId}
        playerHat={hud.hat}
        cash={hud.cash}
        onEarnCash={handleEarnSportsCash}
        onSwitchSport={(nextSport) => setActiveSport(nextSport)}
        onClose={() => setActiveSport(null)}
      />

      <CountrySelectorModal
        isOpen={showCountryModal}
        currentCountryId={hud.countryId}
        currentHat={hud.hat}
        unlockedHats={hud.unlockedHats}
        onSelectCountry={handleSelectCountry}
        onSelectHat={handleSelectHat}
        onClose={() => setShowCountryModal(false)}
      />

      <HotdogBakeryModal
        isOpen={showHotdogModal}
        perfectHotdogs={hud.missions.perfectHotdogs}
        hotdogTarget={hud.missions.hotdogTarget}
        playerCountryId={hud.countryId}
        playerHat={hud.hat}
        onCraftPerfectHotdog={handleCraftPerfectHotdog}
        onClose={() => setShowHotdogModal(false)}
      />

      <LighthouseRepairModal
        isOpen={showLighthouseModal}
        currentCompletedSteps={hud.missions.islands.lighthouse_island?.progress ?? 0}
        playerCountryId={hud.countryId}
        playerHat={hud.hat}
        onCompleteRepair={handleCompleteLighthouse}
        onClose={() => setShowLighthouseModal(false)}
      />

      <IslandsModal
        isOpen={showIslandsModal}
        islandMissions={hud.missions.islands}
        activeIslandMission={hud.missions.activeIslandMission}
        onTrackIsland={handleTrackIsland}
        onClose={() => setShowIslandsModal(false)}
      />
    </div>
  );
}
