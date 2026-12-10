import React, { useEffect, useRef } from 'react';
import { getCountryName } from '../data/countries';
import { ISLAND_ORDER, ISLANDS } from '../data/islands';
import { NATION_MISSION_ORDER, NATION_MISSIONS } from '../data/nationMissions';
import { SHOPS, WEAPON_ORDER, WEAPONS } from '../data/weaponsAndShops';
import {
  BRUNEI_SEA_PIER,
  CAPITALIST_BASE_ZONE,
  ICELAND_ISLAND,
  ICELAND_PIER,
  ISLAND_PORT_NE,
  ISLAND_PORT_SE,
  LONDON_ISLAND,
  LONDON_PIER,
  LONDON_PLAZA,
  MAINLAND_HEIGHT,
  MAINLAND_PIER,
  MAINLAND_WIDTH,
  NOEL_PLAZA,
  NORTH_MAINLAND_PIER,
  NORTH_OCEAN_ZONE,
  OCEAN_ZONE,
  TIMOR_SEA_PIER,
  VIET_HQ_ZONE,
  WORLD_HEIGHT,
  WORLD_MIN_Y,
  WORLD_WIDTH,
  createInitialBuildings,
  createInitialNpcs,
  createInitialProps,
  createInitialVehicles,
} from '../data/worldMap';
import { RenderState, renderGameWorld, renderMinimap } from '../engine/renderer25D';
import {
  ActiveHouseInterior,
  B52Plane,
  BlitzStrike,
  Building,
  DestructibleProp,
  FloatingText,
  GameScreen,
  HatId,
  HouseInteriorTheme,
  HudSnapshot,
  IslandId,
  IslandMissionProgress,
  IslandSpot,
  LootDrop,
  MissionMachine,
  MissionProgress,
  NationMissionId,
  NationMissionProgress,
  NpcEntity,
  Particle,
  Projectile,
  ShopId,
  ShopItem,
  SportsGameType,
  Vehicle,
  WeaponId,
} from '../types/game';
import { soundFX } from '../utils/sound';

function createInitialNationMissions(): Record<NationMissionId, NationMissionProgress> {
  const res = {} as Record<NationMissionId, NationMissionProgress>;
  for (const id of NATION_MISSION_ORDER) {
    res[id] = {
      id,
      status: 'AVAILABLE',
      progress: 0,
      target: NATION_MISSIONS[id].target,
    };
  }
  return res;
}

function createInitialMachines(): MissionMachine[] {
  const machines: MissionMachine[] = [];
  for (const mId of NATION_MISSION_ORDER) {
    const def = NATION_MISSIONS[mId];
    def.machines.forEach((sp, idx) => {
      machines.push({
        id: `mac_${mId}_${idx}`,
        missionId: mId,
        label: sp.label,
        kind: sp.kind,
        x: sp.x,
        y: sp.y,
        color: def.accentColor,
        activated: false,
      });
    });
  }
  return machines;
}

function createInitialIslandMissions(): Record<IslandId, IslandMissionProgress> {
  const res = {} as Record<IslandId, IslandMissionProgress>;
  for (const id of ISLAND_ORDER) {
    res[id] = {
      id,
      status: 'AVAILABLE',
      progress: 0,
      target: ISLANDS[id].target,
    };
  }
  return res;
}

function createInitialIslandSpots(): IslandSpot[] {
  const spots: IslandSpot[] = [];
  for (const islId of ISLAND_ORDER) {
    const def = ISLANDS[islId];
    for (const sp of def.spots) {
      spots.push({
        id: sp.id,
        islandId: islId,
        kind: sp.kind,
        label: sp.label,
        x: sp.x,
        y: sp.y,
        completed: false,
      });
    }
  }
  return spots;
}

export function getWantedFine(stars: number): number {
  if (stars <= 0) return 0;
  if (stars === 1) return 5;
  if (stars === 2) return 15; // gấp 3 lần 1 sao
  if (stars === 3) return 50;
  if (stars === 4) return 150;
  return 350;
}

export interface GameController {
  buyItem: (shopId: ShopId, item: ShopItem) => boolean;
  addCash: (amount: number, reason?: string) => void;
  craftPerfectHotdog: () => void;
  completeLighthouseMission: () => void;
  setActiveIslandMission: (islandId: IslandId | null) => void;
  setCountrySkin: (countryId: string) => void;
  setHat: (hat: HatId) => void;
  selectWeapon: (weaponId: WeaponId) => void;
  resetAfterBusted: () => void;
  restartFullGame: () => void;
  triggerInteract: () => void;
  triggerVehicleToggle: () => void;
  setTouchMove: (dx: number, dy: number) => void;
  setTouchFire: (firing: boolean) => void;
}

interface Props {
  screen: GameScreen;
  isModalOpen: boolean;
  minimapCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  controllerRef: React.MutableRefObject<GameController | null>;
  onHudUpdate: (hud: HudSnapshot) => void;
  onOpenShop: (shopId: ShopId) => void;
  onOpenSports: (sport: SportsGameType) => void;
  onOpenHotdogBakery: () => void;
  onOpenLighthouseRepair: () => void;
  onBusted: (stars: number, fine: number) => void;
  onMainVictory: () => void;
}

const SAVE_KEY = 'countryballs_theft_combat_save_v1';

export const GameCanvas: React.FC<Props> = ({
  screen,
  isModalOpen,
  minimapCanvasRef,
  controllerRef,
  onHudUpdate,
  onOpenShop,
  onOpenSports,
  onOpenHotdogBakery,
  onOpenLighthouseRepair,
  onBusted,
  onMainVictory,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Keep latest callbacks in refs so RAF loop stays stable
  const callbacksRef = useRef({
    onHudUpdate,
    onOpenShop,
    onOpenSports,
    onOpenHotdogBakery,
    onOpenLighthouseRepair,
    onBusted,
    onMainVictory,
  });
  callbacksRef.current = {
    onHudUpdate,
    onOpenShop,
    onOpenSports,
    onOpenHotdogBakery,
    onOpenLighthouseRepair,
    onBusted,
    onMainVictory,
  };

  const screenRef = useRef(screen);
  screenRef.current = screen;
  const modalOpenRef = useRef(isModalOpen);
  modalOpenRef.current = isModalOpen;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Load persistent progress from localStorage if available
    let savedCash = 350;
    let savedCountry = 'vietnam';
    let savedHat: HatId = 'non_coi';
    let savedHats: HatId[] = ['none', 'non_coi', 'non_la'];
    let savedScore = 0;

    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.cash === 'number') savedCash = Math.max(100, parsed.cash);
        if (typeof parsed.countryId === 'string') savedCountry = parsed.countryId;
        if (typeof parsed.hat === 'string') savedHat = parsed.hat as HatId;
        if (Array.isArray(parsed.unlockedHats)) {
          savedHats = Array.from(new Set([...parsed.unlockedHats, 'non_la'])) as HatId[];
        }
        if (typeof parsed.score === 'number') savedScore = parsed.score;
      }
    } catch {
      // Ignore corrupt storage
    }

    // Mutable World State
    const world = {
      player: {
        x: VIET_HQ_ZONE.x,
        y: VIET_HQ_ZONE.y,
        vx: 0,
        vy: 0,
        radius: 20,
        hp: 100,
        maxHp: 100,
        armor: 25,
        maxArmor: 100,
        cash: savedCash,
        score: savedScore,
        countryId: savedCountry,
        hat: savedHat,
        unlockedHats: savedHats,
        activeWeapon: 'makarov' as WeaponId,
        ownedWeapons: ['bamboo_stick', 'makarov'] as WeaponId[],
        ammo: {
          bamboo_stick: -1,
          makarov: 90,
          ak47: 0,
          m4a1: 0,
          rpk: 0,
          fireworks_cannon: 0,
          rpg7: 0,
          freedom_laser: 0,
        } as Record<WeaponId, number>,
        angle: 0,
        inVehicleId: null as string | null,
        hurtTimer: 0,
        walkPhase: 0,
        lastFireTime: 0,
        speedBuffTimer: 0,
        damageBuffTimer: 0,
      },
      wantedStars: 0,
      wantedTimer: 0,
      policeSpawnCooldown: 0,
      buildings: createInitialBuildings() as Building[],
      props: createInitialProps() as DestructibleProp[],
      vehicles: createInitialVehicles() as Vehicle[],
      npcs: createInitialNpcs() as NpcEntity[],
      b52s: [
        { id: 'b52_1', x: 500, y: 240, angle: 0.2, speed: 125, hp: 220, maxHp: 220, altitude: 120, lastBombTime: 0, destroyed: false },
        { id: 'b52_2', x: 1450, y: 340, angle: Math.PI - 0.3, speed: 135, hp: 220, maxHp: 220, altitude: 125, lastBombTime: 0, destroyed: false },
        { id: 'b52_3', x: 1050, y: 600, angle: 0.9, speed: 130, hp: 240, maxHp: 240, altitude: 120, lastBombTime: 0, destroyed: false },
      ] as B52Plane[],
      blitzStrikes: [] as BlitzStrike[],
      blitzSpawnCooldown: 0,
      volcanoStrikeCooldown: 0.9,
      raiderSpawnCooldown: 0,
      projectiles: [] as Projectile[],
      particles: [] as Particle[],
      loots: [] as LootDrop[],
      machines: createInitialMachines() as MissionMachine[],
      islandSpots: createInitialIslandSpots() as IslandSpot[],
      floatingTexts: [] as FloatingText[],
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
        nationMissions: createInitialNationMissions(),
        activeNationMission: null,
        islands: createInitialIslandMissions(),
        activeIslandMission: null,
      } as MissionProgress,
      toastText: 'Nhiệm vụ chính: Tiến tới Căn cứ Tư bản (Đông Bắc) giải cứu người anh em Lào!' as string | null,
      toastTimer: 6,
      bustedPending: false,
      activeHouse: null as ActiveHouseInterior | null,
      usedHouseIds: new Set<string>(),
      camX: 0,
      camY: 0,
    };

    const keys: Record<string, boolean> = {};
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, down: false };
    const touchInput = { dx: 0, dy: 0, firing: false, useTouchAim: false };

    const showToast = (msg: string, sec = 4.5) => {
      world.toastText = msg;
      world.toastTimer = sec;
    };

    const addFloatingText = (text: string, x: number, y: number, color = '#facc15') => {
      world.floatingTexts.push({
        id: `${Date.now()}_${Math.random()}`,
        text,
        x,
        y,
        color,
        life: 1.0,
        maxLife: 1.0,
      });
    };

    const spawnExplosion = (x: number, y: number, radius: number, damage: number, fromPlayer = true) => {
      soundFX.playExplosion();
      for (let i = 0; i < 24; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 50 + Math.random() * 210;
        world.particles.push({
          x,
          y,
          z: 4 + Math.random() * 14,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          vz: 40 + Math.random() * 80,
          size: 5 + Math.random() * 8,
          color: i % 3 === 0 ? '#fef08a' : i % 2 === 0 ? '#f97316' : '#dc2626',
          alpha: 1,
          life: 0.45 + Math.random() * 0.35,
          maxLife: 0.8,
        });
      }

      // Damage NPCs in radius
      for (const npc of world.npcs) {
        if (
          npc.role === 'santa_canada' ||
          npc.role === 'laos_brother' ||
          npc.role === 'cambodia_brother' ||
          npc.role === 'london_commander' ||
          npc.role === 'iceland_chef' ||
          npc.role === 'nation_envoy' ||
          npc.role === 'island_guide'
        )
          continue;
        const dist = Math.hypot(npc.x - x, npc.y - y);
        if (dist <= radius + npc.radius) {
          const dmg = damage * (1 - dist / (radius + npc.radius + 40));
          npc.hp -= dmg;
          npc.hurtTimer = 0.2;
          if (npc.role === 'civilian' && fromPlayer) addWanted(1);
        }
      }

      // Damage Props in radius
      for (const p of world.props) {
        if (p.destroyed) continue;
        const px = p.x + p.w / 2;
        const py = p.y + p.h / 2;
        if (Math.hypot(px - x, py - y) <= radius + 30) {
          damageProp(p, damage);
        }
      }

      // Damage Player if too close (unless in high-altitude jet or inside Bunker)
      const pVeh = world.vehicles.find((v) => v.id === world.player.inVehicleId);
      if (!pVeh?.isAircraft && !world.missions.inBunker && !fromPlayer) {
        const dp = Math.hypot(world.player.x - x, world.player.y - y);
        if (dp <= radius) {
          applyDamageToPlayer(Math.round(damage * 0.45));
        }
      }
    };

    const addWanted = (minStars: number) => {
      const prev = world.wantedStars;
      if (world.wantedStars < minStars) {
        world.wantedStars = Math.min(5, minStars);
        soundFX.playSirenBurst();
        if (world.wantedStars > prev) {
          const labels = [
            '',
            '1 SAO: 1 Cảnh sát đang truy đuổi (Phạt $5 nếu bị bắt)',
            '2 SAO: Lực lượng gấp 3! (Phạt $15 nếu bị bắt)',
            '3 SAO: Xe Cảnh Sát đang lao tới!',
            '4 SAO: Lực lượng Đặc nhiệm SWAT can thiệp!',
            '5 SAO: BỊ FBI TRUY LÙNG TOÀN THÀNH PHỐ!',
          ];
          showToast(labels[world.wantedStars], 4.5);
        }
      }
      world.wantedTimer = 18;
    };

    const applyDamageToPlayer = (rawDmg: number) => {
      if (world.bustedPending || screenRef.current !== 'PLAYING') return;
      let dmg = rawDmg;
      if (world.player.hat === 'pilot_helmet') dmg *= 0.85;
      if (world.player.armor > 0) {
        const absorbed = Math.min(world.player.armor, dmg * 0.65);
        world.player.armor -= absorbed;
        dmg -= absorbed;
      }
      world.player.hp = Math.max(0, world.player.hp - dmg);
      world.player.hurtTimer = 0.18;

      if (world.player.hp <= 0 && !world.bustedPending) {
        world.bustedPending = true;
        const fine = getWantedFine(world.wantedStars);
        callbacksRef.current.onBusted(world.wantedStars, fine);
      }
    };

    const damageProp = (p: DestructibleProp, dmg: number) => {
      if (p.destroyed) return;
      p.hp -= dmg;
      if (p.hp <= 0) {
        p.destroyed = true;
        world.player.score += 50;
        if (p.cashDrop > 0) {
          world.loots.push({
            id: `loot_${Date.now()}_${Math.random()}`,
            type: 'cash',
            x: p.x + p.w / 2,
            y: p.y + p.h / 2,
            amount: p.cashDrop,
            lifeMs: 25000,
          });
        }
        if (p.explosive) {
          spawnExplosion(p.x + p.w / 2, p.y + p.h / 2, 130, 140, true);
        } else {
          soundFX.playExplosion();
          for (let i = 0; i < 10; i++) {
            world.particles.push({
              x: p.x + p.w / 2,
              y: p.y + p.h / 2,
              z: 6,
              vx: (Math.random() - 0.5) * 180,
              vy: (Math.random() - 0.5) * 180,
              vz: 40,
              size: 5,
              color: p.type === 'prison_gate' ? '#94a3b8' : '#b45309',
              alpha: 1,
              life: 0.4,
              maxLife: 0.4,
            });
          }
        }
        if (p.type === 'statue') {
          addWanted(Math.max(1, world.wantedStars));
        }
        if (p.type === 'prison_gate') {
          showToast('Đã phá cổng sắt! Tiêu diệt lính Tư bản và giải cứu Lào!', 4);
        }
      }
    };

    const isOnLandOrPier = (nx: number, ny: number, rad: number): boolean => {
      // Mainland (bounded on East Coast at MAINLAND_WIDTH = 4800)
      if (nx >= rad && nx <= MAINLAND_WIDTH - rad && ny >= rad && ny <= MAINLAND_HEIGHT - rad) return true;
      // Mysterious Northern Island (Đảo Iceland)
      if (
        nx >= ICELAND_ISLAND.x + rad &&
        nx <= ICELAND_ISLAND.x + ICELAND_ISLAND.w - rad &&
        ny >= ICELAND_ISLAND.y + rad &&
        ny <= ICELAND_ISLAND.y + ICELAND_ISLAND.h - rad
      )
        return true;
      // North Mainland Steamship Pier
      if (
        nx >= NORTH_MAINLAND_PIER.x + rad * 0.4 &&
        nx <= NORTH_MAINLAND_PIER.x + NORTH_MAINLAND_PIER.w - rad * 0.4 &&
        ny >= NORTH_MAINLAND_PIER.y + rad * 0.5 &&
        ny <= NORTH_MAINLAND_PIER.y + NORTH_MAINLAND_PIER.h + 15
      )
        return true;
      // Iceland Pier
      if (
        nx >= ICELAND_PIER.x + rad * 0.4 &&
        nx <= ICELAND_PIER.x + ICELAND_PIER.w - rad * 0.4 &&
        ny >= ICELAND_PIER.y - 10 &&
        ny <= ICELAND_PIER.y + ICELAND_PIER.h - rad * 0.5
      )
        return true;
      // Brunei Offshore Sea Platforms
      if (
        nx >= BRUNEI_SEA_PIER.x + rad * 0.4 &&
        nx <= BRUNEI_SEA_PIER.x + BRUNEI_SEA_PIER.w - rad * 0.4 &&
        ny >= BRUNEI_SEA_PIER.y - 12 &&
        ny <= BRUNEI_SEA_PIER.y + BRUNEI_SEA_PIER.h - rad * 0.4
      )
        return true;
      // Timor-Leste Coastal Sea Pier
      if (
        nx >= TIMOR_SEA_PIER.x + rad * 0.4 &&
        nx <= TIMOR_SEA_PIER.x + TIMOR_SEA_PIER.w - rad * 0.4 &&
        ny >= TIMOR_SEA_PIER.y - 12 &&
        ny <= TIMOR_SEA_PIER.y + TIMOR_SEA_PIER.h - rad * 0.4
      )
        return true;
      // East Mainland Speedboat Harbors (NE & SE)
      if (
        nx >= ISLAND_PORT_NE.x - 10 &&
        nx <= ISLAND_PORT_NE.x + ISLAND_PORT_NE.w - rad * 0.4 &&
        ny >= ISLAND_PORT_NE.y + rad * 0.4 &&
        ny <= ISLAND_PORT_NE.y + ISLAND_PORT_NE.h - rad * 0.4
      )
        return true;
      if (
        nx >= ISLAND_PORT_SE.x - 10 &&
        nx <= ISLAND_PORT_SE.x + ISLAND_PORT_SE.w - rad * 0.4 &&
        ny >= ISLAND_PORT_SE.y + rad * 0.4 &&
        ny <= ISLAND_PORT_SE.y + ISLAND_PORT_SE.h - rad * 0.4
      )
        return true;
      // Mainland Titanic Pier
      if (
        nx >= MAINLAND_PIER.x + rad * 0.4 &&
        nx <= MAINLAND_PIER.x + MAINLAND_PIER.w - rad * 0.4 &&
        ny >= MAINLAND_PIER.y - 10 &&
        ny <= MAINLAND_PIER.y + MAINLAND_PIER.h - rad * 0.5
      )
        return true;
      // London Pier
      if (
        nx >= LONDON_PIER.x + rad * 0.4 &&
        nx <= LONDON_PIER.x + LONDON_PIER.w - rad * 0.4 &&
        ny >= LONDON_PIER.y + rad * 0.5 &&
        ny <= LONDON_PIER.y + LONDON_PIER.h + 15
      )
        return true;
      // London Island landmass
      if (
        nx >= LONDON_ISLAND.x + rad &&
        nx <= LONDON_ISLAND.x + LONDON_ISLAND.w - rad &&
        ny >= LONDON_ISLAND.y + rad &&
        ny <= LONDON_ISLAND.y + LONDON_ISLAND.h - rad
      )
        return true;
      // Update Islands: 5 Large & Small Islands + Piers
      for (const islId of ISLAND_ORDER) {
        const def = ISLANDS[islId];
        const b = def.bounds;
        const p = def.pier;
        if (nx >= b.x + rad && nx <= b.x + b.w - rad && ny >= b.y + rad && ny <= b.y + b.h - rad) {
          return true;
        }
        if (
          nx >= p.x - 10 &&
          nx <= p.x + p.w + 10 &&
          ny >= p.y - 10 &&
          ny <= p.y + p.h + 10
        ) {
          return true;
        }
      }
      return false;
    };

    const isOnSolidLandBody = (nx: number, ny: number, rad: number): boolean => {
      if (nx >= -rad && nx <= MAINLAND_WIDTH + rad && ny >= -rad && ny <= MAINLAND_HEIGHT + rad) return true;
      if (
        nx >= ICELAND_ISLAND.x - rad &&
        nx <= ICELAND_ISLAND.x + ICELAND_ISLAND.w + rad &&
        ny >= ICELAND_ISLAND.y - rad &&
        ny <= ICELAND_ISLAND.y + ICELAND_ISLAND.h + rad
      )
        return true;
      if (
        nx >= LONDON_ISLAND.x - rad &&
        nx <= LONDON_ISLAND.x + LONDON_ISLAND.w + rad &&
        ny >= LONDON_ISLAND.y - rad &&
        ny <= LONDON_ISLAND.y + LONDON_ISLAND.h + rad
      )
        return true;
      for (const islId of ISLAND_ORDER) {
        const b = ISLANDS[islId].bounds;
        if (nx >= b.x - rad && nx <= b.x + b.w + rad && ny >= b.y - rad && ny <= b.y + b.h + rad) {
          return true;
        }
      }
      return false;
    };

    const collidesWithBuildingsOrProps = (nx: number, ny: number, rad: number, ignoreAircraft = false): boolean => {
      if (ignoreAircraft) return false;
      if (nx < rad || nx > WORLD_WIDTH - rad || ny < WORLD_MIN_Y + rad || ny > WORLD_HEIGHT - rad) return true;
      if (!isOnLandOrPier(nx, ny, rad)) return true;
      for (const b of world.buildings) {
        const closestX = Math.max(b.x, Math.min(nx, b.x + b.w));
        const closestY = Math.max(b.y, Math.min(ny, b.y + b.h));
        if (Math.hypot(nx - closestX, ny - closestY) < rad) return true;
      }
      for (const p of world.props) {
        if (p.destroyed) continue;
        const closestX = Math.max(p.x, Math.min(nx, p.x + p.w));
        const closestY = Math.max(p.y, Math.min(ny, p.y + p.h));
        if (Math.hypot(nx - closestX, ny - closestY) < rad) return true;
      }
      return false;
    };

    const getHouseSetup = (b: Building): { theme: HouseInteriorTheme; hostCountryId: string; hostHat: HatId } => {
      if (b.type === 'hq') return { theme: 'viet_hq', hostCountryId: 'vietnam', hostHat: 'non_coi' };
      if (b.id === 'city_b2') return { theme: 'bank', hostCountryId: 'usa', hostHat: 'none' };
      if (b.id === 'city_b3') return { theme: 'cafe', hostCountryId: 'france', hostHat: 'none' };
      if (b.id === 'city_b4') return { theme: 'garage', hostCountryId: 'ussr', hostHat: 'ushanka' };
      if (b.id === 'city_b5') return { theme: 'police_station', hostCountryId: 'usa', hostHat: 'none' };
      if (b.landmarkKind === 'buckingham') return { theme: 'palace', hostCountryId: 'uk', hostHat: 'top_hat' };
      if (b.landmarkKind === 'british_museum') return { theme: 'museum', hostCountryId: 'uk', hostHat: 'top_hat' };
      if (b.isNoelHouse) return { theme: 'cozy_house', hostCountryId: 'canada', hostHat: 'santa_hat' };
      return { theme: 'cozy_house', hostCountryId: 'vietnam', hostHat: 'non_coi' };
    };

    const getNearbyInteractable = () => {
      const px = world.player.x;
      const py = world.player.y;

      // 0a. If inside a House / Building Interior
      if (world.activeHouse) {
        const h = world.activeHouse;
        if (Math.hypot(h.px, h.py + 54) < 68) {
          const actionPrompts: Record<HouseInteriorTheme, string> = {
            cozy_house: '[E] Nhận quà & nghỉ ngơi (+25 HP, +$90)',
            viet_hq: '[E] Hồi đầy 100% Máu tại Trạm Quân Y',
            bank: '[E] Cạy Két Sắt Ngân Hàng (+$1,200)',
            cafe: '[E] Mua Cà Phê Sữa Đá ($20 · +45 HP & Chạy nhanh)',
            garage: '[E] Sửa & Gia cố +50 Giáp ($100)',
            police_station: '[E] Xóa sạch Lệnh Truy Nã ($80)',
            palace: '[E] Thưởng thức Trà Chiều Hoàng Gia (+40 HP, +$350)',
            museum: '[E] Tham quan Tủ Cổ Vật Luân Đôn (+$300)',
          };
          return {
            prompt: h.actionUsed ? '[E] Ra khỏi nhà' : actionPrompts[h.theme],
            type: (h.actionUsed ? 'house_exit' : 'house_action') as 'house_exit' | 'house_action',
            targetId: h.buildingId,
          };
        }
        return {
          prompt: `[E] Ra khỏi ${h.buildingName}`,
          type: 'house_exit' as const,
          targetId: h.buildingId,
        };
      }

      // 0b. If inside Underground Bunker -> option to exit
      if (world.missions.inBunker) {
        return {
          prompt: '[E] Rời khỏi Tầng Hầm lên mặt đất Luân Đôn',
          type: 'bunker' as const,
          targetId: 'london_bunker',
        };
      }

      // 1. If in vehicle -> option to exit
      if (world.player.inVehicleId) {
        const veh = world.vehicles.find((v) => v.id === world.player.inVehicleId);
        return {
          prompt: veh?.isShip
            ? veh.type === 'steamship'
              ? '[F] Cập bến & Rời Tàu Hơi Nước'
              : veh.type === 'speedboat'
                ? '[F] Cập bến & Rời Tàu Cao Tốc'
                : '[F] Cập bến & Rời Tàu Titanic'
            : `[F] Xuống ${veh?.name ?? 'xe'}`,
          type: 'vehicle' as const,
          targetId: world.player.inVehicleId,
        };
      }

      // 2. Nearby Vehicle or Ship to enter
      for (const v of world.vehicles) {
        if (v.destroyed) continue;
        const range = v.isShip ? 135 : 62;
        if (Math.hypot(px - v.x, py - v.y) < range) {
          return {
            prompt: `[F] Lên ${v.name}`,
            type: 'vehicle' as const,
            targetId: v.id,
          };
        }
      }

      // 2b. Summon Titanic if standing on South Piers
      const onMainlandPier =
        px >= MAINLAND_PIER.x &&
        px <= MAINLAND_PIER.x + MAINLAND_PIER.w &&
        py >= MAINLAND_PIER.y - 20 &&
        py <= MAINLAND_PIER.y + MAINLAND_PIER.h + 20;
      const onLondonPier =
        px >= LONDON_PIER.x &&
        px <= LONDON_PIER.x + LONDON_PIER.w &&
        py >= LONDON_PIER.y - 20 &&
        py <= LONDON_PIER.y + LONDON_PIER.h + 20;
      const titanic = world.vehicles.find((v) => v.type === 'titanic');
      if (titanic && (onMainlandPier || onLondonPier) && Math.hypot(px - titanic.x, py - titanic.y) >= 135) {
        return {
          prompt: '[E] Gọi Tàu Titanic cập bến ngay',
          type: 'titanic_summon' as const,
          targetId: onLondonPier ? 'london_pier' : 'mainland_pier',
        };
      }

      // 2c. Summon Northern Steamship if standing on North Pier or Iceland Pier
      const onNorthMainlandPier =
        px >= NORTH_MAINLAND_PIER.x &&
        px <= NORTH_MAINLAND_PIER.x + NORTH_MAINLAND_PIER.w &&
        py >= NORTH_MAINLAND_PIER.y - 20 &&
        py <= NORTH_MAINLAND_PIER.y + NORTH_MAINLAND_PIER.h + 20;
      const onIcelandPier =
        px >= ICELAND_PIER.x &&
        px <= ICELAND_PIER.x + ICELAND_PIER.w &&
        py >= ICELAND_PIER.y - 20 &&
        py <= ICELAND_PIER.y + ICELAND_PIER.h + 20;
      const steamship = world.vehicles.find((v) => v.type === 'steamship');
      if (steamship && (onNorthMainlandPier || onIcelandPier) && Math.hypot(px - steamship.x, py - steamship.y) >= 135) {
        return {
          prompt: '[E] Gọi Tàu Hơi Nước cập bến ngay',
          type: 'steamship_summon' as const,
          targetId: onIcelandPier ? 'iceland_pier' : 'north_mainland_pier',
        };
      }

      // 2d. Summon Speedboat if standing on East Mainland Ports or any Island Pier
      let dockId: string | null = null;
      if (
        px >= ISLAND_PORT_NE.x - 15 &&
        px <= ISLAND_PORT_NE.x + ISLAND_PORT_NE.w + 15 &&
        py >= ISLAND_PORT_NE.y - 15 &&
        py <= ISLAND_PORT_NE.y + ISLAND_PORT_NE.h + 15
      ) {
        dockId = 'ne_port';
      } else if (
        px >= ISLAND_PORT_SE.x - 15 &&
        px <= ISLAND_PORT_SE.x + ISLAND_PORT_SE.w + 15 &&
        py >= ISLAND_PORT_SE.y - 15 &&
        py <= ISLAND_PORT_SE.y + ISLAND_PORT_SE.h + 15
      ) {
        dockId = 'se_port';
      } else {
        for (const islId of ISLAND_ORDER) {
          const p = ISLANDS[islId].pier;
          if (px >= p.x - 15 && px <= p.x + p.w + 15 && py >= p.y - 15 && py <= p.y + p.h + 15) {
            dockId = islId;
            break;
          }
        }
      }
      if (dockId) {
        const boats = world.vehicles.filter((v) => v.type === 'speedboat' && !v.destroyed);
        const anyNear = boats.some((b) => Math.hypot(px - b.x, py - b.y) < 135);
        if (!anyNear && boats.length > 0) {
          return {
            prompt: '[E] Gọi Tàu Cao Tốc Quần Đảo cập bến ngay',
            type: 'speedboat_summon' as const,
            targetId: dockId,
          };
        }
      }

      // 3. Nearby Shop Door
      for (const s of SHOPS) {
        if (Math.hypot(px - s.doorX, py - s.doorY) < 52) {
          return {
            prompt: `[E] Vào ${s.name}`,
            type: 'shop' as const,
            targetId: s.id,
          };
        }
      }

      // 4. Santa Canada
      const santa = world.npcs.find((n) => n.role === 'santa_canada');
      if (santa && Math.hypot(px - santa.x, py - santa.y) < 68) {
        return {
          prompt:
            world.missions.noelStage === 'AVAILABLE'
              ? '[E] Nhận nhiệm vụ Noel từ Ông Già Noel Canada ($4,500)'
              : world.missions.noelStage === 'IN_PROGRESS'
                ? `Đã phát ${world.missions.noelDelivered}/${world.missions.noelTotal} căn nhà`
                : 'Ông Già Noel Canada: Chúc mừng Giáng Sinh!',
          type: 'santa' as const,
          targetId: santa.id,
        };
      }

      // 5. Noel House Delivery
      if (world.missions.noelStage === 'IN_PROGRESS') {
        for (const b of world.buildings) {
          if (b.isNoelHouse && !b.noelDelivered && b.doorX && b.doorY) {
            if (Math.hypot(px - b.doorX, py - b.doorY) < 58) {
              return {
                prompt: `[E] Phát quà Noel cho ${b.name}`,
                type: 'noel_house' as const,
                targetId: b.id,
              };
            }
          }
        }
      }

      // 6. Laos Rescue
      const laos = world.npcs.find((n) => n.role === 'laos_brother');
      if (laos && laos.state === 'captured' && Math.hypot(px - laos.x, py - laos.y) < 75) {
        return {
          prompt: '[E] Giải cứu người anh em Lào!',
          type: 'laos' as const,
          targetId: laos.id,
        };
      }

      // 7. Sports Arenas (Soccer & Boxing)
      for (const b of world.buildings) {
        if (b.type === 'sports' && b.sportsType && b.doorX && b.doorY) {
          if (Math.hypot(px - b.doorX, py - b.doorY) < 58) {
            return {
              prompt: `[E] Tham gia ${b.name}`,
              type: 'sports' as const,
              targetId: b.sportsType,
            };
          }
        }
      }

      // 8. Cambodia Border Gate ($5,000)
      const borderGate = world.props.find((p) => p.id === 'cambodia_border_gate');
      if (borderGate && !borderGate.destroyed) {
        const gx = borderGate.x + borderGate.w / 2;
        const gy = borderGate.y + borderGate.h / 2;
        if (Math.hypot(px - gx, py - gy) < 92) {
          return {
            prompt:
              world.player.cash >= 5000
                ? '[E] Nộp $5,000 qua Biên Giới cứu Campuchia!'
                : `Cần $5,000 để qua Biên Giới (Hiện có $${world.player.cash.toLocaleString()})`,
            type: 'border_gate' as const,
            targetId: borderGate.id,
          };
        }
      }

      // 9. Cambodia Rescue
      const cambodia = world.npcs.find((n) => n.role === 'cambodia_brother');
      if (cambodia && cambodia.state === 'captured' && Math.hypot(px - cambodia.x, py - cambodia.y) < 82) {
        return {
          prompt: '[E] Giải cứu Campuchia khỏi Pol Pot!',
          type: 'cambodia' as const,
          targetId: cambodia.id,
        };
      }

      // 10. London Commander (Start German Blitz Survival)
      const londonCmd = world.npcs.find((n) => n.role === 'london_commander');
      if (londonCmd && Math.hypot(px - londonCmd.x, py - londonCmd.y) < 76) {
        return {
          prompt:
            world.missions.londonStage === 'GO_TO_LONDON' || world.missions.londonStage === 'READY'
              ? '[E] Bắt đầu nhiệm vụ: Sống sót Pháo kích Đức (2 phút)'
              : world.missions.londonStage === 'SURVIVING'
                ? `Đang Pháo kích Đức! Còn ${Math.ceil(world.missions.blitzTimeLeft)}s — Né bom hoặc xuống Tầng Hầm ($12,000)!`
                : 'Chỉ Huy Luân Đôn: Việt Nam và Anh đã trụ vững!',
          type: 'london_commander' as const,
          targetId: londonCmd.id,
        };
      }

      // 11. London Underground Bunker ($12,000 entry fee)
      const bunker = world.buildings.find((b) => b.id === 'london_bunker');
      if (bunker && bunker.doorX && bunker.doorY && Math.hypot(px - bunker.doorX, py - bunker.doorY) < 68) {
        return {
          prompt: world.missions.bunkerPaid
            ? '[E] Xuống Tầng Hầm Trú Ẩn (Đã mở khóa)'
            : world.player.cash >= 12000
              ? '[E] Trả $12,000 để vào Tầng Hầm Trú Ẩn!'
              : `Cần $12,000 vào Tầng Hầm (Hiện có $${world.player.cash.toLocaleString()})`,
          type: 'bunker' as const,
          targetId: bunker.id,
        };
      }

      // 11a. Iceland Hotdog Bakery & Iceland Chef
      const hotdogShop = world.buildings.find((b) => b.id === 'iceland_hotdog_bakery');
      const iceChef = world.npcs.find((n) => n.role === 'iceland_chef');
      if (
        (hotdogShop?.doorX && hotdogShop?.doorY && Math.hypot(px - hotdogShop.doorX, py - hotdogShop.doorY) < 62) ||
        (iceChef && Math.hypot(px - iceChef.x, py - iceChef.y) < 68)
      ) {
        return {
          prompt:
            world.missions.icelandStage === 'COMPLETED'
              ? '[E] Ghé Tiệm Bánh Hotdog Hoàn Hảo (Đã xong 5/5)'
              : `[E] Làm Hotdog Hoàn Hảo (${world.missions.perfectHotdogs}/${world.missions.hotdogTarget})`,
          type: 'hotdog_bakery' as const,
          targetId: 'iceland_hotdog_bakery',
        };
      }

      // 11b. Interactive 2.5D Nation Machines ("Bật Máy" for Brunei offshore sea & 8 other nations)
      for (const m of world.machines) {
        if (!m.activated && Math.hypot(px - m.x, py - m.y) < 58) {
          return {
            prompt: `[E] Bật ${m.label}`,
            type: 'nation_machine' as const,
            targetId: m.id,
          };
        }
      }

      // 11c. Nation Mission Envoys (Update Đông Nam Á & Thảo Nguyên Mông Cổ)
      for (const npc of world.npcs) {
        if (npc.role === 'nation_envoy' && npc.missionCountryId && Math.hypot(px - npc.x, py - npc.y) < 76) {
          const def = NATION_MISSIONS[npc.missionCountryId];
          const mState = world.missions.nationMissions[npc.missionCountryId];
          return {
            prompt:
              mState.status === 'AVAILABLE'
                ? `[E] Nhận nhiệm vụ ${def.countryName}: ${def.title} (+$${def.rewardCash.toLocaleString()})`
                : mState.status === 'IN_PROGRESS'
                  ? `${def.countryName}: ${def.title} (${mState.progress}/${mState.target})`
                  : `${def.envoyName}: Cảm ơn người anh em Việt Nam!`,
            type: 'nation_envoy' as const,
            targetId: npc.missionCountryId,
          };
        }
      }

      // 11d. Update Islands: Interactive Island Spots (Treasure Dig, Cryo Valve, Coral Trash, Air-Drop Crate)
      for (const sp of world.islandSpots) {
        if (!sp.completed && Math.hypot(px - sp.x, py - sp.y) < 62) {
          const verb =
            sp.kind === 'treasure_dig'
              ? 'Đào Kho Báu'
              : sp.kind === 'cryo_valve'
                ? 'Khóa Van Băng Hạ Nhiệt'
                : sp.kind === 'coral_trash'
                  ? 'Dọn Lưới Ma & Rác Biển'
                  : 'Thu Hồi Hòm Tiếp Tế Dù';
          return {
            prompt: `[E] ${verb}: ${sp.label}`,
            type: 'island_spot' as const,
            targetId: sp.id,
          };
        }
      }

      // 11e. Update Islands: Storm Lighthouse Repair Door
      const stormLighthouse = world.buildings.find((b) => b.id === 'island_storm_lighthouse');
      if (
        stormLighthouse?.doorX &&
        stormLighthouse?.doorY &&
        Math.hypot(px - stormLighthouse.doorX, py - stormLighthouse.doorY) < 64
      ) {
        const done = world.missions.islands.lighthouse_island.status === 'COMPLETED';
        return {
          prompt: done
            ? '[E] Kiểm Tra Đèn Hải Đăng Bão Tố (Đã thắp sáng 3/3)'
            : '[E] Vào Sửa & Thắp Sáng Hải Đăng Bão Tố (+$5,200)',
          type: 'lighthouse_repair' as const,
          targetId: 'lighthouse_island',
        };
      }

      // 11f. Update Islands: 5 Island Guides
      for (const npc of world.npcs) {
        if (npc.role === 'island_guide' && npc.islandId && Math.hypot(px - npc.x, py - npc.y) < 76) {
          const def = ISLANDS[npc.islandId];
          const state = world.missions.islands[npc.islandId];
          return {
            prompt:
              state.status === 'AVAILABLE'
                ? `[E] ${def.guideName}: ${def.missionTitle} (+$${def.rewardCash.toLocaleString()})`
                : state.status === 'IN_PROGRESS'
                  ? npc.islandId === 'lighthouse_island'
                    ? `[E] Vào Trạm Sửa Hải Đăng (${state.progress}/${state.target})`
                    : `${def.name}: ${def.missionVerb} (${state.progress}/${state.target})`
                  : `${def.guideName}: Đảo ${def.name} đã hoàn tất!`,
            type: 'island_guide' as const,
            targetId: npc.islandId,
          };
        }
      }

      // 12. Enterable Houses, HQ & London Landmarks
      for (const b of world.buildings) {
        if ((b.type === 'house' || b.type === 'hq' || b.type === 'london_landmark') && b.doorX && b.doorY) {
          if (Math.hypot(px - b.doorX, py - b.doorY) < 54) {
            return {
              prompt: `[E] Vào ${b.name}`,
              type: 'house_enter' as const,
              targetId: b.id,
            };
          }
        }
      }

      return { prompt: null, type: null, targetId: null };
    };

    const completeNationMission = (mId: NationMissionId) => {
      const def = NATION_MISSIONS[mId];
      const mState = world.missions.nationMissions[mId];
      if (!def || !mState || mState.status === 'COMPLETED' || mState.progress < def.target) return;

      mState.status = 'COMPLETED';
      if (world.missions.activeNationMission === mId) {
        world.missions.activeNationMission = null;
      }
      world.player.cash += def.rewardCash;
      world.player.score += 1800;
      soundFX.playFanfare();

      if (def.rewardHat && !world.player.unlockedHats.includes(def.rewardHat)) {
        world.player.unlockedHats.push(def.rewardHat);
        world.player.hat = def.rewardHat;
        showToast(
          `HOÀN THÀNH NHIỆM VỤ ${def.countryName.toUpperCase()}! +$${def.rewardCash.toLocaleString()} & Mở khóa ${def.rewardHatName}!`,
          6.5
        );
      } else {
        showToast(
          `HOÀN THÀNH NHIỆM VỤ ${def.countryName.toUpperCase()}! Nhận +$${def.rewardCash.toLocaleString()}!`,
          5.5
        );
      }
    };

    const completeIslandMission = (islId: IslandId) => {
      const def = ISLANDS[islId];
      const iState = world.missions.islands[islId];
      if (!def || !iState || iState.status === 'COMPLETED') return;

      iState.progress = def.target;
      iState.status = 'COMPLETED';
      if (world.missions.activeIslandMission === islId) {
        world.missions.activeIslandMission = null;
      }
      if (islId === 'volcano_island') {
        world.blitzStrikes = world.blitzStrikes.filter((b) => b.kind !== 'magma');
      }
      world.player.cash += def.rewardCash;
      world.player.score += 2200;
      soundFX.playFanfare();

      if (def.rewardHat && !world.player.unlockedHats.includes(def.rewardHat)) {
        world.player.unlockedHats.push(def.rewardHat);
        world.player.hat = def.rewardHat;
        showToast(
          `CHINH PHỤC ${def.name.toUpperCase()}! +$${def.rewardCash.toLocaleString()} & Mở khóa ${def.rewardHatName}!`,
          6.5
        );
      } else {
        showToast(`CHINH PHỤC ${def.name.toUpperCase()}! Nhận thưởng +$${def.rewardCash.toLocaleString()}!`, 5.5);
      }
    };

    const exitActiveHouse = () => {
      if (!world.activeHouse) return;
      const b = world.buildings.find((bld) => bld.id === world.activeHouse?.buildingId);
      if (b && b.doorX && b.doorY) {
        world.player.x = b.doorX;
        world.player.y = b.doorY + 12;
      }
      world.activeHouse = null;
    };

    const handleInteract = () => {
      if (screenRef.current !== 'PLAYING' || modalOpenRef.current) return;
      const nearby = getNearbyInteractable();
      if (!nearby.type || !nearby.targetId) return;

      if (nearby.type === 'house_enter') {
        const b = world.buildings.find((bld) => bld.id === nearby.targetId);
        if (!b) return;
        const setup = getHouseSetup(b);
        const isOneTime =
          setup.theme === 'cozy_house' ||
          setup.theme === 'bank' ||
          setup.theme === 'palace' ||
          setup.theme === 'museum';
        world.activeHouse = {
          buildingId: b.id,
          buildingName: b.name,
          theme: setup.theme,
          px: 0,
          py: 88,
          angle: -Math.PI / 2,
          hostCountryId: setup.hostCountryId,
          hostHat: setup.hostHat,
          actionUsed: isOneTime && world.usedHouseIds.has(b.id),
        };
        showToast(`Đã vào ${b.name}! Tới bàn đồ nhấn [E] hoặc đi xuống thảm xanh để ra ngoài.`, 3.5);
        return;
      } else if (nearby.type === 'house_exit') {
        exitActiveHouse();
        showToast('Đã bước ra ngoài phố!', 2);
        return;
      } else if (nearby.type === 'house_action' && world.activeHouse) {
        const h = world.activeHouse;
        if (h.theme === 'viet_hq') {
          world.player.hp = world.player.maxHp;
          soundFX.playCash();
          showToast('Đã hồi đầy 100% Máu tại Trụ Sở Việt Nam!', 3);
        } else if (h.theme === 'cafe') {
          if (world.player.cash < 20) {
            showToast('Cần $20 để mua Cà Phê Sữa Đá!', 2.5);
            return;
          }
          world.player.cash -= 20;
          world.player.hp = Math.min(world.player.maxHp, world.player.hp + 45);
          world.player.speedBuffTimer = 30;
          soundFX.playCash();
          showToast('Uống Cà Phê Sữa Đá: +45 HP & Chạy nhanh 30s!', 3.5);
        } else if (h.theme === 'garage') {
          if (world.player.cash < 100) {
            showToast('Cần $100 để sửa Giáp!', 2.5);
            return;
          }
          world.player.cash -= 100;
          world.player.armor = Math.min(world.player.maxArmor, world.player.armor + 50);
          soundFX.playCash();
          showToast('Xưởng Cơ Khí đã gia cố +50 Giáp!', 3);
        } else if (h.theme === 'police_station') {
          if (world.wantedStars <= 0) {
            showToast('Bạn đang không bị truy nã!', 2.5);
            return;
          }
          if (world.player.cash < 80) {
            showToast('Cần $80 để xóa Lệnh Truy Nã!', 2.5);
            return;
          }
          world.player.cash -= 80;
          world.wantedStars = 0;
          world.wantedTimer = 0;
          world.npcs = world.npcs.filter((n) => n.role !== 'police' && n.role !== 'swat' && n.role !== 'fbi');
          soundFX.playCash();
          showToast('Đã xóa sạch toàn bộ Lệnh Truy Nã!', 3.5);
        } else if (!h.actionUsed) {
          h.actionUsed = true;
          world.usedHouseIds.add(h.buildingId);
          soundFX.playCash();
          if (h.theme === 'bank') {
            world.player.cash += 1200;
            world.player.score += 600;
            addWanted(2);
            showToast('CẠY KÉT SẮT NGÂN HÀNG THÀNH CÔNG! +$1,200 (Truy nã 2 sao)', 4.5);
          } else if (h.theme === 'palace') {
            world.player.cash += 350;
            world.player.hp = Math.min(world.player.maxHp, world.player.hp + 40);
            showToast('Hoàng gia Anh mời trà chiều: +40 HP & +$350!', 3.5);
          } else if (h.theme === 'museum') {
            world.player.cash += 300;
            showToast('Tìm thấy báu vật kỷ niệm tại Bảo Tàng Anh Quốc: +$300!', 3.5);
          } else {
            world.player.cash += 90;
            world.player.hp = Math.min(world.player.maxHp, world.player.hp + 25);
            showToast('Chủ nhà hiếu khách mời nước & lì xì: +25 HP & +$90!', 3.5);
          }
        }
        return;
      }

      if (nearby.type === 'shop') {
        callbacksRef.current.onOpenShop(nearby.targetId as ShopId);
      } else if (nearby.type === 'sports') {
        callbacksRef.current.onOpenSports(nearby.targetId as SportsGameType);
      } else if (nearby.type === 'titanic_summon') {
        const titanic = world.vehicles.find((v) => v.type === 'titanic');
        if (titanic) {
          titanic.x = 1260;
          titanic.y = nearby.targetId === 'london_pier' ? 2320 : 2105;
          titanic.angle = nearby.targetId === 'london_pier' ? -Math.PI / 2 : Math.PI / 2;
          titanic.speed = 0;
          soundFX.playCash();
          showToast('Tàu Titanic đã cập bến! Nhấn [F] để lên tàu vượt biển!', 3.5);
        }
      } else if (nearby.type === 'steamship_summon') {
        const steamship = world.vehicles.find((v) => v.type === 'steamship');
        if (steamship) {
          steamship.x = 1260;
          steamship.y = nearby.targetId === 'iceland_pier' ? -360 : -110;
          steamship.angle = nearby.targetId === 'iceland_pier' ? Math.PI / 2 : -Math.PI / 2;
          steamship.speed = 0;
          soundFX.playCash();
          showToast('Tàu Hơi Nước đã cập bến! Nhấn [F] để lên tàu đi Đảo Iceland!', 3.5);
        }
      } else if (nearby.type === 'speedboat_summon') {
        const boats = world.vehicles.filter((v) => v.type === 'speedboat' && !v.destroyed);
        const chosen = boats.reduce<Vehicle | null>((best, cur) => {
          if (!best) return cur;
          return Math.hypot(cur.x - world.player.x, cur.y - world.player.y) <
            Math.hypot(best.x - world.player.x, best.y - world.player.y)
            ? cur
            : best;
        }, null);
        if (chosen) {
          const dMap: Record<string, { x: number; y: number; a: number }> = {
            ne_port: { x: 4920, y: 305, a: 0 },
            se_port: { x: 4920, y: 1735, a: 0 },
            pirate_island: { x: 4030, y: 2310, a: Math.PI / 2 },
            volcano_island: { x: 3440, y: -320, a: -Math.PI / 2 },
            coral_island: { x: 4895, y: 1085, a: 0 },
            lighthouse_island: { x: 4895, y: 2405, a: 0 },
            windmill_island: { x: 4840, y: -735, a: 0 },
          };
          const slot = dMap[nearby.targetId] ?? { x: 4920, y: 1735, a: 0 };
          chosen.x = slot.x;
          chosen.y = slot.y;
          chosen.angle = slot.a;
          chosen.speed = 0;
          soundFX.playCash();
          showToast('Tàu Cao Tốc đã cập bến! Nhấn [F] để lên tàu khám phá Quần Đảo!', 3.5);
        }
      } else if (nearby.type === 'hotdog_bakery') {
        callbacksRef.current.onOpenHotdogBakery();
      } else if (nearby.type === 'lighthouse_repair') {
        const st = world.missions.islands.lighthouse_island;
        if (st.status === 'AVAILABLE') st.status = 'IN_PROGRESS';
        world.missions.activeIslandMission = 'lighthouse_island';
        callbacksRef.current.onOpenLighthouseRepair();
      } else if (nearby.type === 'island_guide') {
        const islId = nearby.targetId as IslandId;
        const def = ISLANDS[islId];
        const st = world.missions.islands[islId];
        if (!def || !st) return;
        world.missions.activeIslandMission = islId;
        if (st.status === 'AVAILABLE') {
          st.status = 'IN_PROGRESS';
          soundFX.playFanfare();
        }
        if (islId === 'lighthouse_island') {
          callbacksRef.current.onOpenLighthouseRepair();
        } else {
          showToast(`${def.name}: ${def.missionSummary}`, 5.5);
        }
      } else if (nearby.type === 'island_spot') {
        const spot = world.islandSpots.find((s) => s.id === nearby.targetId);
        if (spot && !spot.completed) {
          const islId = spot.islandId;
          const def = ISLANDS[islId];
          const st = world.missions.islands[islId];
          if (st.status === 'AVAILABLE') st.status = 'IN_PROGRESS';
          world.missions.activeIslandMission = islId;

          if (islId === 'pirate_island' && st.progress >= def.target - 1) {
            const piratesAlive = world.npcs.filter((n) => n.role === 'pirate_raider' && n.hp > 0).length;
            if (piratesAlive > 0) {
              showToast(`Còn ${piratesAlive} tên Hải Tặc Đen trên đảo! Hạ hết chúng để mở Hòm Vàng cuối!`, 4);
              return;
            }
          }
          if (islId === 'windmill_island' && st.progress >= def.target - 1) {
            const mercAlive = world.npcs.filter((n) => n.role === 'island_mercenary' && n.hp > 0).length;
            if (mercAlive > 0) {
              showToast(`Còn ${mercAlive} Lính Đánh Thuê quanh Cối Xay Gió! Hạ hết để thu hồi hòm cuối!`, 4);
              return;
            }
          }

          spot.completed = true;
          st.progress = Math.min(def.target, st.progress + 1);
          world.player.cash += 300;
          soundFX.playCash();
          addFloatingText(`+$300 (${st.progress}/${def.target})`, spot.x, spot.y - 24, '#4ade80');
          for (let k = 0; k < 14; k++) {
            const a = (Math.PI * 2 * k) / 14;
            world.particles.push({
              x: spot.x,
              y: spot.y - 6,
              z: 10,
              vx: Math.cos(a) * 120,
              vy: Math.sin(a) * 120,
              vz: 55,
              size: 4.5,
              color: def.accentColor,
              alpha: 1,
              life: 0.45,
              maxLife: 0.45,
            });
          }
          if (st.progress >= def.target) {
            completeIslandMission(islId);
          } else {
            showToast(`${spot.label}: Hoàn thành (${st.progress}/${def.target}) (+$300)!`, 3.5);
          }
        }
      } else if (nearby.type === 'london_commander') {
        if (world.missions.londonStage === 'GO_TO_LONDON' || world.missions.londonStage === 'READY') {
          world.missions.londonStage = 'SURVIVING';
          world.missions.blitzTimeLeft = 120;
          world.blitzSpawnCooldown = 0.6;
          world.raiderSpawnCooldown = 5;
          soundFX.playSirenBurst();
          showToast('BÁO ĐỘNG PHÁO KÍCH ĐỨC (2 PHÚT)! Né vòng đỏ hoặc trả $12,000 xuống Tầng Hầm!', 6);
        }
      } else if (nearby.type === 'bunker') {
        if (world.missions.inBunker) {
          world.missions.inBunker = false;
          world.player.x = 1530;
          world.player.y = 2975;
          showToast('Đã lên mặt đất Luân Đôn!', 2.5);
          return;
        }
        if (!world.missions.bunkerPaid) {
          if (world.player.cash < 12000) {
            showToast('Chưa đủ $12,000! Hãy làm nhiệm vụ hoặc chơi Thể Thao ($) để kiếm tiền!', 4);
            return;
          }
          world.player.cash -= 12000;
          world.missions.bunkerPaid = true;
          soundFX.playCash();
          showToast('Đã trả $12,000 mở cửa Tầng Hầm Trú Ẩn! An toàn tuyệt đối khỏi Pháo kích Đức!', 5);
        }
        world.missions.inBunker = true;
        if (world.player.inVehicleId) {
          const v = world.vehicles.find((veh) => veh.id === world.player.inVehicleId);
          if (v) {
            v.occupiedByPlayer = false;
            v.speed = 0;
          }
          world.player.inVehicleId = null;
        }
      } else if (nearby.type === 'border_gate') {
        if (world.player.cash < 5000) {
          showToast('Chưa đủ $5,000! Hãy chơi Bóng Đá / Quyền Anh hoặc phát quà Noel để kiếm tiền!', 4);
          return;
        }
        const gate = world.props.find((p) => p.id === 'cambodia_border_gate');
        if (gate && !gate.destroyed) {
          world.player.cash -= 5000;
          gate.destroyed = true;
          world.missions.borderPaid = true;
          world.missions.cambodiaStage = 'RESCUE_PRISONER';
          soundFX.playFanfare();
          showToast('Đã nộp $5,000 thông quan! Hạ quân Pol Pot và giải cứu Campuchia!', 5.5);
        }
      } else if (nearby.type === 'cambodia') {
        const polpotAlive = world.npcs.filter(
          (n) => (n.role === 'polpot_guard' || n.role === 'polpot_commander') && n.hp > 0
        ).length;
        if (polpotAlive > 0) {
          showToast(`Còn ${polpotAlive} tên quân Pol Pot! Hãy tiêu diệt hết trước khi cứu Campuchia!`, 3.5);
          return;
        }
        const cambodia = world.npcs.find((n) => n.role === 'cambodia_brother');
        if (cambodia) {
          cambodia.state = 'follow_player';
          world.missions.cambodiaStage = 'COMPLETED';
          world.player.cash += 8000;
          world.player.score += 3500;
          soundFX.playFanfare();
          showToast('ĐÃ GIẢI CỨU CAMPUCHIA THỜI POL POT! Nhận thưởng +$8,000!', 6);
        }
      } else if (nearby.type === 'santa') {
        if (world.missions.noelStage === 'AVAILABLE') {
          world.missions.noelStage = 'IN_PROGRESS';
          soundFX.playFanfare();
          showToast('Nhiệm vụ Noel: Giao quà cho 6 căn nhà đánh dấu đỏ trên bản đồ để nhận $4,500!', 5.5);
        }
      } else if (nearby.type === 'noel_house') {
        const house = world.buildings.find((b) => b.id === nearby.targetId);
        if (house && !house.noelDelivered) {
          house.noelDelivered = true;
          world.missions.noelDelivered += 1;
          soundFX.playCash();
          addFloatingText('Đã phát quà!', house.doorX ?? world.player.x, (house.doorY ?? world.player.y) - 20, '#22c55e');
          if (world.missions.noelDelivered >= world.missions.noelTotal) {
            world.missions.noelStage = 'COMPLETED';
            world.player.cash += 4500;
            world.player.score += 1500;
            if (!world.player.unlockedHats.includes('santa_hat')) {
              world.player.unlockedHats.push('santa_hat');
              world.player.hat = 'santa_hat';
            }
            soundFX.playFanfare();
            showToast('HOÀN THÀNH NHIỆM VỤ NOEL! Nhận ngay $4,500 & Mũ Ông Già Noel!', 6);
          } else {
            showToast(`Đã phát quà ${world.missions.noelDelivered}/${world.missions.noelTotal} căn nhà!`, 3);
          }
        }
      } else if (nearby.type === 'nation_machine') {
        const mac = world.machines.find((m) => m.id === nearby.targetId);
        if (mac && !mac.activated) {
          mac.activated = true;
          const mState = world.missions.nationMissions[mac.missionId];
          const def = NATION_MISSIONS[mac.missionId];
          if (mState && def) {
            if (mState.status === 'AVAILABLE') {
              mState.status = 'IN_PROGRESS';
            }
            world.missions.activeNationMission = mac.missionId;
            mState.progress = Math.min(def.target, mState.progress + 1);
            soundFX.playCash();
            addFloatingText(`✓ Đã bật! (${mState.progress}/${def.target})`, mac.x, mac.y - 26, '#4ade80');
            for (let k = 0; k < 12; k++) {
              const a = (Math.PI * 2 * k) / 12;
              world.particles.push({
                x: mac.x,
                y: mac.y - 10,
                z: 8,
                vx: Math.cos(a) * 110,
                vy: Math.sin(a) * 110,
                vz: 45,
                size: 4,
                color: k % 2 === 0 ? '#4ade80' : '#facc15',
                alpha: 1,
                life: 0.45,
                maxLife: 0.45,
              });
            }
            if (mState.progress >= def.target) {
              completeNationMission(mac.missionId);
            } else {
              showToast(`Đã bật ${mac.label} (${mState.progress}/${def.target})!`, 3);
            }
          }
        }
      } else if (nearby.type === 'nation_envoy') {
        const mId = nearby.targetId as NationMissionId;
        const def = NATION_MISSIONS[mId];
        const mState = world.missions.nationMissions[mId];
        if (!def || !mState) return;
        if (mState.status === 'AVAILABLE') {
          mState.status = 'IN_PROGRESS';
          world.missions.activeNationMission = mId;
          soundFX.playFanfare();
          showToast(
            `Nhận nhiệm vụ ${def.countryName}: ${def.machineVerb} (${def.target} máy) (+$${def.rewardCash.toLocaleString()})!`,
            5.5
          );
        } else if (mState.status === 'IN_PROGRESS') {
          world.missions.activeNationMission = mId;
          showToast(
            `Đang làm nhiệm vụ ${def.countryName}: Đã bật ${mState.progress}/${def.target} máy!`,
            3.5
          );
        } else {
          showToast(`${def.envoyName}: Nhiệm vụ ${def.countryName} đã hoàn tất!`, 3);
        }
      } else if (nearby.type === 'laos') {
        const gate = world.props.find((p) => p.id === 'prison_gate_main');
        const capGuardsAlive = world.npcs.filter(
          (n) => (n.role === 'capitalist_guard' || n.role === 'capitalist_boss') && n.hp > 0
        ).length;
        if (gate && !gate.destroyed) {
          showToast('Hãy bắn/đập phá Cổng Sắt nhà tù trước!', 3);
          return;
        }
        if (capGuardsAlive > 0) {
          showToast(`Còn ${capGuardsAlive} tên lính/trùm Tư bản quanh đây! Hãy hạ gục chúng trước!`, 3);
          return;
        }
        const laos = world.npcs.find((n) => n.role === 'laos_brother');
        if (laos) {
          laos.state = 'follow_player';
          world.missions.mainStage = 'ESCORT_LAOS_HOME';
          soundFX.playFanfare();
          showToast('Đã giải cứu Lào! Hãy hộ tống Lào về Trụ Sở Việt Nam (Tây Nam)!', 6);
        }
      }
    };

    const handleVehicleToggle = () => {
      if (screenRef.current !== 'PLAYING' || modalOpenRef.current || world.missions.inBunker || world.activeHouse) return;
      if (world.player.inVehicleId) {
        const v = world.vehicles.find((veh) => veh.id === world.player.inVehicleId);
        if (v) {
          if (v.isShip) {
            // Find closest walkable land/pier spot around the ship across ALL islands, ports & piers
            let landedX: number | null = null;
            let landedY: number | null = null;
            const radii = [48, 82, 118, 152, 185];
            outer: for (const dist of radii) {
              for (let s = 0; s < 16; s++) {
                const a = (Math.PI * 2 * s) / 16;
                const cx = v.x + Math.cos(a) * dist;
                const cy = v.y + Math.sin(a) * dist;
                if (!collidesWithBuildingsOrProps(cx, cy, world.player.radius)) {
                  landedX = cx;
                  landedY = cy;
                  break outer;
                }
              }
            }
            if (landedX === null || landedY === null) {
              showToast('Hãy lái tàu lại gần cầu cảng hoặc bờ đảo rồi nhấn [F] để lên bờ!', 3.5);
              return;
            }
            v.occupiedByPlayer = false;
            v.altitude = 0;
            v.speed = 0;
            world.player.x = landedX;
            world.player.y = landedY;
            world.player.inVehicleId = null;

            const landedIsland = ISLAND_ORDER.find((id) => {
              const b = ISLANDS[id].bounds;
              const p = ISLANDS[id].pier;
              return (
                (landedX! >= b.x && landedX! <= b.x + b.w && landedY! >= b.y && landedY! <= b.y + b.h) ||
                (landedX! >= p.x - 15 && landedX! <= p.x + p.w + 15 && landedY! >= p.y - 15 && landedY! <= p.y + p.h + 15)
              );
            });
            if (landedIsland) {
              const def = ISLANDS[landedIsland];
              world.missions.activeIslandMission = landedIsland;
              showToast(`Đã cập bến ${def.name} (${def.sizeLabel})! ${def.missionVerb}!`, 5);
            } else if (landedY >= LONDON_ISLAND.y - 45 && landedX <= LONDON_ISLAND.x + LONDON_ISLAND.w) {
              showToast('Tàu đã cập Cảng Luân Đôn! Chào mừng tới Đảo Anh!', 4.5);
            } else if (landedY <= -390 && landedX <= ICELAND_ISLAND.x + ICELAND_ISLAND.w) {
              showToast('Đã cập Cảng Đảo Bí Ẩn Iceland! Tới Tiệm Bánh Hotdog!', 4.5);
            } else {
              showToast('Đã lên bờ Đất Liền!', 3);
            }
            return;
          }

          if (v.isAircraft) {
            if (!isOnLandOrPier(v.x, v.y, world.player.radius)) {
              showToast('Hãy bay qua đất liền hoặc một hòn đảo trước khi nhảy dù hạ cánh [F]!', 3.5);
              return;
            }
          }

          v.occupiedByPlayer = false;
          v.altitude = 0;
          v.speed = 0;
          let exitX = v.x + 42;
          let exitY = v.y + 30;
          if (collidesWithBuildingsOrProps(exitX, exitY, world.player.radius)) {
            exitX = v.x;
            exitY = v.y;
          }
          world.player.x = exitX;
          world.player.y = exitY;
        }
        world.player.inVehicleId = null;
        return;
      }

      // Find nearest unoccupied vehicle or Ship
      let best: Vehicle | null = null;
      let bestDist = 140;
      for (const v of world.vehicles) {
        if (v.destroyed) continue;
        const maxR = v.isShip ? 135 : 66;
        const d = Math.hypot(world.player.x - v.x, world.player.y - v.y);
        if (d < maxR && d < bestDist) {
          bestDist = d;
          best = v;
        }
      }
      if (best) {
        world.player.inVehicleId = best.id;
        best.occupiedByPlayer = true;
        if (best.type === 'police_car' || best.type === 'fbi_suv') {
          addWanted(Math.max(1, world.wantedStars));
        }
        if (best.isAircraft && world.missions.airStage === 'AVAILABLE') {
          world.missions.airStage = 'IN_PROGRESS';
          showToast('Đã lên Tiêm Kích MiG-21! Bay lên và bắn hạ 3 chiếc B-52 Mỹ để nhận Mũ Phi Công!', 5.5);
        }
        if (best.isShip) {
          if (best.seaZone === 'all') {
            showToast('Đã lên Tàu Cao Tốc! Tự do lái ra Biển Đông khám phá 5 Đảo Lớn Nhỏ!', 5);
          } else if (best.seaZone === 'north') {
            showToast('Đã lên Tàu Hơi Nước! Chạy lên hướng Bắc tới Đảo Bí Ẩn Iceland!', 5);
          } else {
            showToast('Đã lên Tàu Titanic! Chèo xuống Nam qua Đại Tây Dương tới Đảo Anh (Luân Đôn)!', 5);
          }
        }
      }
    };

    // Expose Controller API to React UI
    controllerRef.current = {
      buyItem: (_shopId, item) => {
        if (world.player.cash < item.price) return false;
        if (item.type === 'hat' && item.hatId && world.player.unlockedHats.includes(item.hatId)) return false;

        world.player.cash -= item.price;
        soundFX.playCash();

        if (item.type === 'weapon' && item.weaponId) {
          if (!world.player.ownedWeapons.includes(item.weaponId)) {
            world.player.ownedWeapons.push(item.weaponId);
          }
          world.player.ammo[item.weaponId] = (world.player.ammo[item.weaponId] || 0) + (item.ammoAmount ?? 60);
          world.player.activeWeapon = item.weaponId;
        } else if (item.type === 'ammo' && item.weaponId) {
          if (item.weaponId === 'ak47') {
            world.player.ammo.ak47 += item.ammoAmount ?? 100;
            world.player.ammo.m4a1 += item.ammoAmount ?? 100;
            world.player.ammo.makarov += 60;
          } else {
            world.player.ammo[item.weaponId] = (world.player.ammo[item.weaponId] || 0) + (item.ammoAmount ?? 10);
          }
        } else if (item.type === 'armor') {
          world.player.armor = Math.min(world.player.maxArmor, world.player.armor + (item.armorAmount ?? 50));
        } else if (item.type === 'heal') {
          world.player.hp = Math.min(world.player.maxHp, world.player.hp + (item.healAmount ?? 50));
        } else if (item.type === 'buff') {
          if (item.healAmount) {
            world.player.hp = Math.min(world.player.maxHp, world.player.hp + item.healAmount);
          }
          if (item.buffType === 'speed') world.player.speedBuffTimer = 30;
          if (item.buffType === 'damage') world.player.damageBuffTimer = 45;
        } else if (item.type === 'hat' && item.hatId) {
          if (!world.player.unlockedHats.includes(item.hatId)) {
            world.player.unlockedHats.push(item.hatId);
          }
          world.player.hat = item.hatId;
        }
        return true;
      },
      addCash: (amount, reason) => {
        world.player.cash += amount;
        world.player.score += Math.round(amount / 2);
        addFloatingText(`+$${amount}`, world.player.x, world.player.y - 24, '#4ade80');
        if (reason) showToast(`${reason}: +$${amount.toLocaleString()}!`, 3);
      },
      craftPerfectHotdog: () => {
        world.player.cash += 450;
        world.player.score += 350;
        if (world.missions.icelandStage !== 'COMPLETED') {
          world.missions.perfectHotdogs = Math.min(
            world.missions.hotdogTarget,
            world.missions.perfectHotdogs + 1
          );
          if (world.missions.perfectHotdogs >= world.missions.hotdogTarget) {
            world.missions.icelandStage = 'COMPLETED';
            world.player.cash += 12000;
            world.player.score += 5000;
            if (!world.player.unlockedHats.includes('chef_hat')) {
              world.player.unlockedHats.push('chef_hat');
              world.player.hat = 'chef_hat';
            }
            soundFX.playFanfare();
            showToast(
              'HOÀN THÀNH 5 CHIẾC HOTDOG HOÀN HẢO NHẤT ĐẢO ICELAND! Nhận +$12,000 & Mũ Đầu Bếp!',
              6.5
            );
          } else {
            showToast(
              `Đã làm Hotdog Hoàn Hảo (${world.missions.perfectHotdogs}/${world.missions.hotdogTarget}) (+$450)!`,
              3.5
            );
          }
        } else {
          showToast('Bán thêm Hotdog Iceland Hoàn Hảo (+$450)!', 2.5);
        }
      },
      completeLighthouseMission: () => {
        completeIslandMission('lighthouse_island');
      },
      setActiveIslandMission: (islandId) => {
        world.missions.activeIslandMission = islandId;
        if (islandId) {
          const def = ISLANDS[islandId];
          showToast(`La bàn đang dẫn đường tới ${def.name} (${def.sizeLabel})!`, 3.5);
        }
      },
      setCountrySkin: (countryId) => {
        world.player.countryId = countryId;
        showToast(`Đã đổi quốc gia sang ${getCountryName(countryId)}!`, 2.5);
      },
      setHat: (hat) => {
        if (world.player.unlockedHats.includes(hat)) {
          world.player.hat = hat;
        }
      },
      selectWeapon: (wId) => {
        if (world.player.ownedWeapons.includes(wId)) {
          world.player.activeWeapon = wId;
        }
      },
      resetAfterBusted: () => {
        const fine = getWantedFine(world.wantedStars);
        world.player.cash = Math.max(0, world.player.cash - fine);
        world.player.hp = world.player.maxHp;
        world.player.inVehicleId = null;
        for (const v of world.vehicles) {
          v.occupiedByPlayer = false;
          v.altitude = 0;
          v.speed = 0;
        }
        world.player.x = VIET_HQ_ZONE.x;
        world.player.y = VIET_HQ_ZONE.y;
        world.wantedStars = 0;
        world.wantedTimer = 0;
        world.missions.inBunker = false;
        world.activeHouse = null;
        if (world.missions.londonStage === 'SURVIVING') {
          world.missions.londonStage = 'READY';
          world.missions.blitzTimeLeft = 120;
          world.blitzStrikes = [];
        }
        world.blitzStrikes = [];
        world.npcs = world.npcs.filter(
          (n) => n.role !== 'police' && n.role !== 'swat' && n.role !== 'fbi' && n.role !== 'german_raider'
        );
        world.bustedPending = false;
      },
      restartFullGame: () => {
        world.player.x = VIET_HQ_ZONE.x;
        world.player.y = VIET_HQ_ZONE.y;
        world.player.hp = 100;
        world.player.armor = 25;
        world.player.cash = 350;
        world.player.score = 0;
        world.player.inVehicleId = null;
        world.player.ownedWeapons = ['bamboo_stick', 'makarov'];
        world.player.activeWeapon = 'makarov';
        world.wantedStars = 0;
        world.wantedTimer = 0;
        world.activeHouse = null;
        world.usedHouseIds.clear();
        world.buildings = createInitialBuildings();
        world.props = createInitialProps();
        world.vehicles = createInitialVehicles();
        world.npcs = createInitialNpcs();
        world.b52s = [
          { id: 'b52_1', x: 500, y: 240, angle: 0.2, speed: 125, hp: 220, maxHp: 220, altitude: 120, lastBombTime: 0, destroyed: false },
          { id: 'b52_2', x: 1450, y: 340, angle: Math.PI - 0.3, speed: 135, hp: 220, maxHp: 220, altitude: 125, lastBombTime: 0, destroyed: false },
          { id: 'b52_3', x: 1050, y: 600, angle: 0.9, speed: 130, hp: 240, maxHp: 240, altitude: 120, lastBombTime: 0, destroyed: false },
        ];
        world.blitzStrikes = [];
        world.projectiles = [];
        world.loots = [];
        world.machines = createInitialMachines();
        world.islandSpots = createInitialIslandSpots();
        world.volcanoStrikeCooldown = 0.9;
        world.missions = {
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
          nationMissions: createInitialNationMissions(),
          activeNationMission: null,
          islands: createInitialIslandMissions(),
          activeIslandMission: null,
        };
        world.bustedPending = false;
        showToast('Bắt đầu lại chiến dịch! Giải cứu anh em Lào thôi!', 4);
      },
      triggerInteract: handleInteract,
      triggerVehicleToggle: handleVehicleToggle,
      setTouchMove: (dx, dy) => {
        touchInput.dx = dx;
        touchInput.dy = dy;
        touchInput.useTouchAim = true;
      },
      setTouchFire: (firing) => {
        touchInput.firing = firing;
        touchInput.useTouchAim = true;
      },
    };

    // Input Listeners
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      keys[k] = true;

      if (k === 'e') handleInteract();
      if (k === 'f') handleVehicleToggle();

      // Number keys 1-8 to switch weapons
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= 8 && !modalOpenRef.current) {
        const targetW = WEAPON_ORDER[num - 1];
        if (targetW && world.player.ownedWeapons.includes(targetW)) {
          world.player.activeWeapon = targetW;
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = false;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      touchInput.useTouchAim = false;
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button === 0 && screenRef.current === 'PLAYING' && !modalOpenRef.current) {
        mouse.down = true;
        touchInput.useTouchAim = false;
      }
    };

    const onMouseUp = () => {
      mouse.down = false;
    };

    const onResize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    onResize();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('resize', onResize);

    // Spawn Police / SWAT / FBI based on exact Wanted rules
    const maintainWantedForces = (dt: number) => {
      if (world.wantedStars <= 0) return;

      world.wantedTimer -= dt;
      if (world.wantedTimer <= 0) {
        world.wantedStars = Math.max(0, world.wantedStars - 1);
        world.wantedTimer = world.wantedStars > 0 ? 15 : 0;
        if (world.wantedStars === 0) {
          world.npcs = world.npcs.filter((n) => n.role !== 'police' && n.role !== 'swat' && n.role !== 'fbi');
          showToast('Đã thoát khỏi tầm truy nã!', 3);
        }
        return;
      }

      world.policeSpawnCooldown -= dt;
      if (world.policeSpawnCooldown > 0) return;
      world.policeSpawnCooldown = 2.6;

      // Exact unit counts per Wanted Star:
      // 1 star: only 1 police officer
      // 2 stars: 3x force (3 officers)
      // 3 stars: + Police Car
      // 4 stars: SWAT intervenes
      // 5 stars: FBI hunting
      const currentOfficers = world.npcs.filter((n) => n.role === 'police').length;
      const currentSwat = world.npcs.filter((n) => n.role === 'swat').length;
      const currentFbi = world.npcs.filter((n) => n.role === 'fbi').length;

      const targetPolice = world.wantedStars === 1 ? 1 : world.wantedStars >= 2 ? 3 : 0;
      const targetSwat = world.wantedStars >= 4 ? 3 : 0;
      const targetFbi = world.wantedStars >= 5 ? 4 : 0;

      const spawnNearEdge = () => {
        const ang = Math.random() * Math.PI * 2;
        const dist = 420 + Math.random() * 140;
        return {
          x: Math.max(60, Math.min(WORLD_WIDTH - 60, world.player.x + Math.cos(ang) * dist)),
          y: Math.max(WORLD_MIN_Y + 60, Math.min(WORLD_HEIGHT - 60, world.player.y + Math.sin(ang) * dist)),
        };
      };

      if (currentOfficers < targetPolice) {
        const pos = spawnNearEdge();
        world.npcs.push({
          id: `cop_${Date.now()}_${Math.random()}`,
          countryId: 'usa',
          role: 'police',
          name: 'Cảnh Sát',
          x: pos.x,
          y: pos.y,
          vx: 0,
          vy: 0,
          radius: 18,
          hp: 75,
          maxHp: 75,
          angle: 0,
          hat: 'none',
          weaponId: 'makarov',
          lastFireTime: 0,
          state: 'chase',
          patrolOriginX: pos.x,
          patrolOriginY: pos.y,
          patrolAngle: 0,
          hurtTimer: 0,
          cashDrop: 20,
        });
      }

      if (world.wantedStars >= 3) {
        const policeCars = world.vehicles.filter((v) => v.type === 'police_car' && !v.destroyed).length;
        if (policeCars < 2) {
          const pos = spawnNearEdge();
          world.vehicles.push({
            id: `patrol_car_${Date.now()}`,
            type: 'police_car',
            name: 'Xe Cảnh Sát',
            x: pos.x,
            y: pos.y,
            angle: 0,
            vx: 0,
            vy: 0,
            speed: 0,
            maxSpeed: 350,
            hp: 240,
            maxHp: 240,
            color: '#1e293b',
            altitude: 0,
          });
        }
      }

      if (currentSwat < targetSwat) {
        const pos = spawnNearEdge();
        world.npcs.push({
          id: `swat_${Date.now()}_${Math.random()}`,
          countryId: 'swat_unit',
          role: 'swat',
          name: 'Đặc Nhiệm SWAT',
          x: pos.x,
          y: pos.y,
          vx: 0,
          vy: 0,
          radius: 19,
          hp: 140,
          maxHp: 140,
          angle: 0,
          hat: 'none',
          weaponId: 'm4a1',
          lastFireTime: 0,
          state: 'chase',
          patrolOriginX: pos.x,
          patrolOriginY: pos.y,
          patrolAngle: 0,
          hurtTimer: 0,
          cashDrop: 65,
        });
      }

      if (currentFbi < targetFbi) {
        const pos = spawnNearEdge();
        world.npcs.push({
          id: `fbi_${Date.now()}_${Math.random()}`,
          countryId: 'fbi_agent',
          role: 'fbi',
          name: 'Đặc Vụ FBI',
          x: pos.x,
          y: pos.y,
          vx: 0,
          vy: 0,
          radius: 20,
          hp: 190,
          maxHp: 190,
          angle: 0,
          hat: 'none',
          weaponId: 'rpk',
          lastFireTime: 0,
          state: 'chase',
          patrolOriginX: pos.x,
          patrolOriginY: pos.y,
          patrolAngle: 0,
          hurtTimer: 0,
          cashDrop: 120,
        });
        const fbiSuvs = world.vehicles.filter((v) => v.type === 'fbi_suv' && !v.destroyed).length;
        if (fbiSuvs < 1) {
          world.vehicles.push({
            id: `fbi_suv_${Date.now()}`,
            type: 'fbi_suv',
            name: 'Xe Đặc Chủng FBI',
            x: pos.x + 30,
            y: pos.y,
            angle: 0,
            vx: 0,
            vy: 0,
            speed: 0,
            maxSpeed: 380,
            hp: 340,
            maxHp: 340,
            color: '#0f172a',
            altitude: 0,
          });
        }
      }
    };

    const firePlayerWeapon = (now: number) => {
      const pVeh = world.vehicles.find((v) => v.id === world.player.inVehicleId);

      // If piloting MiG-21 Fighter Jet -> fire twin anti-air autocannons + missiles!
      if (pVeh && pVeh.isAircraft) {
        if (now - world.player.lastFireTime < 130) return;
        world.player.lastFireTime = now;
        soundFX.playShoot('rifle');

        const noseX = pVeh.x + Math.cos(pVeh.angle) * 46;
        const noseY = pVeh.y - pVeh.altitude + Math.sin(pVeh.angle) * 46;
        const speed = 1150;
        for (const offset of [-14, 14]) {
          const sx = noseX + Math.cos(pVeh.angle + Math.PI / 2) * offset;
          const sy = noseY + Math.sin(pVeh.angle + Math.PI / 2) * offset;
          world.projectiles.push({
            id: `jet_${now}_${offset}`,
            owner: 'player',
            x: sx,
            y: sy,
            vx: Math.cos(pVeh.angle) * speed,
            vy: Math.sin(pVeh.angle) * speed,
            damage: 36,
            color: '#facc15',
            radius: 5.5,
            lifeMs: 1100,
            isAntiAir: true,
          });
        }
        return;
      }

      // On-foot weapon firing
      if (pVeh) return; // Driving ground car
      const wDef = WEAPONS[world.player.activeWeapon];
      if (now - world.player.lastFireTime < wDef.fireRateMs) return;

      if (wDef.ammoCapacity !== -1) {
        if ((world.player.ammo[wDef.id] ?? 0) <= 0) {
          world.player.activeWeapon = 'bamboo_stick';
          showToast('Hết đạn! Chuyển sang Gậy Tre hoặc mua thêm tại cửa hàng.', 2.5);
          return;
        }
        world.player.ammo[wDef.id] -= 1;
      }

      world.player.lastFireTime = now;
      const dmgMult = world.player.damageBuffTimer > 0 ? 1.5 : 1;

      if (wDef.isMelee) {
        soundFX.playShoot('melee');
        const hitX = world.player.x + Math.cos(world.player.angle) * 40;
        const hitY = world.player.y + Math.sin(world.player.angle) * 40;
        for (const npc of world.npcs) {
          if (
            npc.role === 'santa_canada' ||
            npc.role === 'laos_brother' ||
            npc.role === 'cambodia_brother' ||
            npc.role === 'london_commander' ||
            npc.role === 'iceland_chef' ||
            npc.role === 'nation_envoy' ||
            npc.role === 'island_guide'
          )
            continue;
          if (Math.hypot(npc.x - hitX, npc.y - hitY) <= wDef.range) {
            npc.hp -= wDef.damage * dmgMult;
            npc.hurtTimer = 0.2;
            if (npc.role === 'civilian') addWanted(1);
          }
        }
        for (const prop of world.props) {
          if (prop.destroyed) continue;
          const px = prop.x + prop.w / 2;
          const py = prop.y + prop.h / 2;
          if (Math.hypot(px - hitX, py - hitY) <= wDef.range) {
            damageProp(prop, wDef.damage * dmgMult);
          }
        }
        return;
      }

      if (wDef.id === 'freedom_laser') soundFX.playShoot('laser');
      else if (wDef.id === 'rpg7' || wDef.id === 'fireworks_cannon') soundFX.playShoot('rpg');
      else if (wDef.id === 'makarov') soundFX.playShoot('pistol');
      else soundFX.playShoot('rifle');

      const spreadAngle = world.player.angle + (Math.random() - 0.5) * wDef.spread;
      const muzzleX = world.player.x + Math.cos(spreadAngle) * 26;
      const muzzleY = world.player.y + Math.sin(spreadAngle) * 26;
      world.projectiles.push({
        id: `p_${now}_${Math.random()}`,
        owner: 'player',
        x: muzzleX,
        y: muzzleY,
        vx: Math.cos(spreadAngle) * wDef.projectileSpeed,
        vy: Math.sin(spreadAngle) * wDef.projectileSpeed,
        damage: wDef.damage * dmgMult,
        color: wDef.color,
        radius: wDef.isExplosive ? 6 : 3.5,
        lifeMs: (wDef.range / wDef.projectileSpeed) * 1000,
        isExplosive: wDef.isExplosive,
        explosionRadius: wDef.explosionRadius,
      });
    };

    let lastTime = performance.now();
    let hudSyncTimer = 0;
    let saveTimer = 0;
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const viewW = window.innerWidth;
      const viewH = window.innerHeight;

      if (screenRef.current === 'PLAYING' && !modalOpenRef.current && !world.bustedPending) {
        // Timers
        if (world.toastTimer > 0) {
          world.toastTimer -= dt;
          if (world.toastTimer <= 0) world.toastText = null;
        }
        if (world.player.hurtTimer > 0) world.player.hurtTimer -= dt;
        if (world.player.speedBuffTimer > 0) world.player.speedBuffTimer -= dt;
        if (world.player.damageBuffTimer > 0) world.player.damageBuffTimer -= dt;

        // Player Movement or Vehicle Driving
        const pVeh = world.vehicles.find((v) => v.id === world.player.inVehicleId);

        if (world.activeHouse) {
          // Walkable interior movement inside house
          const h = world.activeHouse;
          const kbX = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
          const kbY = (keys['s'] || keys['arrowdown'] ? 1 : 0) - (keys['w'] || keys['arrowup'] ? 1 : 0);
          let mx = kbX !== 0 ? kbX : touchInput.dx;
          let my = kbY !== 0 ? kbY : touchInput.dy;
          const mag = Math.hypot(mx, my);
          if (mag > 1) {
            mx /= mag;
            my /= mag;
          }
          if (mag > 0.1) {
            world.player.walkPhase += dt * 16;
            h.angle = Math.atan2(my, mx);
            h.px = Math.max(-232, Math.min(232, h.px + mx * 195 * dt));
            h.py = Math.max(-52, Math.min(144, h.py + my * 195 * dt));
            // Walking straight onto the bottom green EXIT doormat automatically steps outside!
            if (h.py > 136 && Math.abs(h.px) < 42) {
              exitActiveHouse();
              showToast('Đã bước ra ngoài phố!', 2);
            }
          }
          // Wanted timer decays faster while hiding indoors
          if (world.wantedStars > 0) world.wantedTimer = Math.max(0.1, world.wantedTimer - dt);
        } else if (world.missions.inBunker) {
          // Player is safely sheltering inside the Underground Bunker
          world.player.walkPhase += dt * 4;
        } else if (pVeh) {
          // Ultra-smooth 360-degree / 8-way Arcade Directional Driving, Flight & Titanic Sailing!
          const kbX = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
          const kbY = (keys['s'] || keys['arrowdown'] ? 1 : 0) - (keys['w'] || keys['arrowup'] ? 1 : 0);
          let dirX = kbX !== 0 || kbY !== 0 ? kbX : touchInput.dx;
          let dirY = kbX !== 0 || kbY !== 0 ? kbY : touchInput.dy;
          const mag = Math.hypot(dirX, dirY);
          if (mag > 1) {
            dirX /= mag;
            dirY /= mag;
          }

          if (pVeh.isAircraft) {
            // Easy Arcade MiG-21 Flight Controls
            pVeh.altitude = Math.min(115, pVeh.altitude + 110 * dt);
            if (mag > 0.14) {
              const targetAngle = Math.atan2(dirY, dirX);
              const diff = Math.atan2(Math.sin(targetAngle - pVeh.angle), Math.cos(targetAngle - pVeh.angle));
              pVeh.angle += diff * Math.min(1, dt * 6.5);
              pVeh.speed = Math.min(pVeh.maxSpeed, pVeh.speed + 360 * dt);
            } else {
              pVeh.speed = Math.max(195, pVeh.speed - 140 * dt);
            }
            pVeh.x = Math.max(40, Math.min(WORLD_WIDTH - 40, pVeh.x + Math.cos(pVeh.angle) * pVeh.speed * dt));
            pVeh.y = Math.max(WORLD_MIN_Y + 40, Math.min(WORLD_HEIGHT - 40, pVeh.y + Math.sin(pVeh.angle) * pVeh.speed * dt));
          } else if (pVeh.isShip) {
            // Smooth Ocean Navigation for Speedboats, Titanic & Northern Steamship
            if (mag > 0.14) {
              const targetAngle = Math.atan2(dirY, dirX);
              const diff = Math.atan2(Math.sin(targetAngle - pVeh.angle), Math.cos(targetAngle - pVeh.angle));
              pVeh.angle += diff * Math.min(1, dt * 5.6);
              const targetSpeed = pVeh.maxSpeed * Math.min(1, Math.max(0.5, mag));
              pVeh.speed += (targetSpeed - pVeh.speed) * Math.min(1, dt * 5);
            } else {
              pVeh.speed *= Math.pow(0.05, dt);
              if (Math.abs(pVeh.speed) < 6) pVeh.speed = 0;
            }
            const nx = pVeh.x + Math.cos(pVeh.angle) * pVeh.speed * dt;
            const ny = pVeh.y + Math.sin(pVeh.angle) * pVeh.speed * dt;

            if (pVeh.seaZone === 'all') {
              const clampedX = Math.max(85, Math.min(WORLD_WIDTH - 85, nx));
              const clampedY = Math.max(WORLD_MIN_Y + 48, Math.min(WORLD_HEIGHT - 48, ny));
              if (!isOnSolidLandBody(clampedX, pVeh.y, 18)) pVeh.x = clampedX;
              else pVeh.speed *= 0.82;
              if (!isOnSolidLandBody(pVeh.x, clampedY, 18)) pVeh.y = clampedY;
              else pVeh.speed *= 0.82;
            } else if (pVeh.seaZone === 'north') {
              const clampedX = Math.max(95, Math.min(WORLD_WIDTH - 95, nx));
              const clampedY = Math.max(NORTH_OCEAN_ZONE.y + 48, Math.min(-48, ny));
              pVeh.x = clampedX;
              pVeh.y = clampedY;
            } else {
              const clampedX = Math.max(95, Math.min(WORLD_WIDTH - 95, nx));
              const clampedY = Math.max(OCEAN_ZONE.y + 48, Math.min(OCEAN_ZONE.y + OCEAN_ZONE.h - 48, ny));
              pVeh.x = clampedX;
              pVeh.y = clampedY;
            }
          } else {
            // Easy Arcade Ground Car Steering + Smooth Wall Sliding
            if (mag > 0.14) {
              const targetAngle = Math.atan2(dirY, dirX);
              const diff = Math.atan2(Math.sin(targetAngle - pVeh.angle), Math.cos(targetAngle - pVeh.angle));
              pVeh.angle += diff * Math.min(1, dt * 9.5);
              const targetSpeed = pVeh.maxSpeed * Math.min(1, Math.max(0.45, mag));
              pVeh.speed += (targetSpeed - pVeh.speed) * Math.min(1, dt * 7);
            } else {
              pVeh.speed *= Math.pow(0.04, dt);
              if (Math.abs(pVeh.speed) < 6) pVeh.speed = 0;
            }

            const vx = Math.cos(pVeh.angle) * pVeh.speed;
            const vy = Math.sin(pVeh.angle) * pVeh.speed;
            const nx = pVeh.x + vx * dt;
            const ny = pVeh.y + vy * dt;
            if (!collidesWithBuildingsOrProps(nx, pVeh.y, 20)) pVeh.x = nx;
            else pVeh.speed *= 0.85;
            if (!collidesWithBuildingsOrProps(pVeh.x, ny, 20)) pVeh.y = ny;
            else pVeh.speed *= 0.85;
          }

          world.player.x = pVeh.x;
          world.player.y = pVeh.y;
          world.player.angle = pVeh.angle;
        } else {
          // On-foot movement (keyboard + Android virtual joystick)
          const kbX = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
          const kbY = (keys['s'] || keys['arrowdown'] ? 1 : 0) - (keys['w'] || keys['arrowup'] ? 1 : 0);
          let mx = kbX !== 0 ? kbX : touchInput.dx;
          let my = kbY !== 0 ? kbY : touchInput.dy;
          const mag = Math.hypot(mx, my);
          if (mag > 1) {
            mx /= mag;
            my /= mag;
          }
          if (mag > 0.08) {
            world.player.walkPhase += dt * 16;
          }
          const baseSpeed = world.player.speedBuffTimer > 0 ? 295 : 220;
          const nx = world.player.x + mx * baseSpeed * dt;
          const ny = world.player.y + my * baseSpeed * dt;
          if (!collidesWithBuildingsOrProps(nx, world.player.y, world.player.radius)) world.player.x = nx;
          if (!collidesWithBuildingsOrProps(world.player.x, ny, world.player.radius)) world.player.y = ny;

          if (touchInput.useTouchAim) {
            // On Android: auto-aim nearest hostile enemy when firing, otherwise face movement direction
            let aimedAtEnemy = false;
            if (touchInput.firing) {
              let bestDist = 480;
              let bestAngle = world.player.angle;
              for (const npc of world.npcs) {
                if (
                  npc.role === 'police' ||
                  npc.role === 'swat' ||
                  npc.role === 'fbi' ||
                  npc.role === 'capitalist_guard' ||
                  npc.role === 'capitalist_boss' ||
                  npc.role === 'polpot_guard' ||
                  npc.role === 'polpot_commander' ||
                  npc.role === 'german_raider' ||
                  npc.role === 'nation_enemy' ||
                  npc.role === 'pirate_raider' ||
                  npc.role === 'island_mercenary'
                ) {
                  const d = Math.hypot(npc.x - world.player.x, npc.y - world.player.y);
                  if (d < bestDist) {
                    bestDist = d;
                    bestAngle = Math.atan2(npc.y - world.player.y, npc.x - world.player.x);
                    aimedAtEnemy = true;
                  }
                }
              }
              if (aimedAtEnemy) {
                world.player.angle = bestAngle;
              }
            }
            if (!aimedAtEnemy && mag > 0.15) {
              world.player.angle = Math.atan2(my, mx);
            }
          } else {
            // Desktop mouse aim
            const worldMouseX = mouse.x + world.camX;
            const worldMouseY = mouse.y + world.camY;
            world.player.angle = Math.atan2(worldMouseY - world.player.y, worldMouseX - world.player.x);
          }
        }

        // Firing
        if (!world.missions.inBunker && !world.activeHouse && (mouse.down || keys[' '] || touchInput.firing)) {
          firePlayerWeapon(now);
        }

        // Wanted System Update
        maintainWantedForces(dt);

        // Update B-52 Bombers
        for (const b of world.b52s) {
          if (b.destroyed) continue;
          b.x += Math.cos(b.angle) * b.speed * dt;
          b.y += Math.sin(b.angle) * b.speed * dt;
          // Bounce gently inside sky bounds
          if (b.x < 160 || b.x > WORLD_WIDTH - 160) b.angle = Math.PI - b.angle;
          if (b.y < WORLD_MIN_Y + 140 || b.y > WORLD_HEIGHT - 220) b.angle = -b.angle;

          // B-52 fires flak / drops bomb near MiG-21 if player is flying
          if (pVeh?.isAircraft && Math.hypot(b.x - pVeh.x, b.y - pVeh.y) < 420 && now - b.lastBombTime > 1600) {
            b.lastBombTime = now;
            const aim = Math.atan2(pVeh.y - pVeh.altitude - (b.y - b.altitude), pVeh.x - b.x);
            world.projectiles.push({
              id: `b52_flak_${now}_${b.id}`,
              owner: 'enemy',
              x: b.x,
              y: b.y - b.altitude,
              vx: Math.cos(aim) * 420,
              vy: Math.sin(aim) * 420,
              damage: 10,
              color: '#f97316',
              radius: 5,
              lifeMs: 1400,
              isAntiAir: true,
            });
          }
        }

        // Update NPCs
        for (let i = world.npcs.length - 1; i >= 0; i--) {
          const npc = world.npcs[i];
          if (npc.hurtTimer > 0) npc.hurtTimer -= dt;

          if (npc.hp <= 0) {
            world.player.score += npc.role === 'capitalist_boss' ? 800 : 120;
            if (npc.cashDrop > 0) {
              world.loots.push({
                id: `loot_${Date.now()}_${Math.random()}`,
                type: 'cash',
                x: npc.x,
                y: npc.y,
                amount: npc.cashDrop,
                lifeMs: 25000,
              });
            }
            if (npc.role === 'nation_enemy' && npc.missionCountryId) {
              const mState = world.missions.nationMissions[npc.missionCountryId];
              const def = NATION_MISSIONS[npc.missionCountryId];
              if (mState && mState.status === 'IN_PROGRESS') {
                mState.progress += 1;
                addFloatingText(
                  `${def.countryName} (${mState.progress}/${def.target})`,
                  npc.x,
                  npc.y - 22,
                  '#facc15'
                );
                completeNationMission(npc.missionCountryId);
              }
            }
            if (npc.role === 'civilian') addWanted(Math.max(1, world.wantedStars + 1));
            if (npc.role === 'police' || npc.role === 'swat') addWanted(Math.min(5, world.wantedStars + 1));
            world.npcs.splice(i, 1);
            continue;
          }

          const distToPlayer = Math.hypot(world.player.x - npc.x, world.player.y - npc.y);

          if (npc.role === 'laos_brother') {
            if (npc.state === 'follow_player') {
              npc.angle = Math.atan2(world.player.y - npc.y, world.player.x - npc.x);
              if (distToPlayer > 75) {
                const spd = 215;
                const nx = npc.x + Math.cos(npc.angle) * spd * dt;
                const ny = npc.y + Math.sin(npc.angle) * spd * dt;
                if (!collidesWithBuildingsOrProps(nx, npc.y, npc.radius)) npc.x = nx;
                if (!collidesWithBuildingsOrProps(npc.x, ny, npc.radius)) npc.y = ny;
                npc.vx = Math.cos(npc.angle) * spd;
                npc.vy = Math.sin(npc.angle) * spd;
              } else {
                npc.vx = 0;
                npc.vy = 0;
              }

              // Check arrival at Viet Nam HQ!
              if (Math.hypot(npc.x - VIET_HQ_ZONE.x, npc.y - VIET_HQ_ZONE.y) < VIET_HQ_ZONE.radius + 35) {
                if (world.missions.mainStage === 'ESCORT_LAOS_HOME') {
                  world.missions.mainStage = 'COMPLETED';
                  world.player.cash += 10000;
                  world.player.score += 5000;
                  soundFX.playFanfare();
                  callbacksRef.current.onMainVictory();
                }
              }
            }
            continue;
          }

          if (
            npc.role === 'santa_canada' ||
            npc.role === 'london_commander' ||
            npc.role === 'iceland_chef' ||
            npc.role === 'nation_envoy' ||
            npc.role === 'island_guide'
          ) {
            npc.angle = Math.atan2(world.player.y - npc.y, world.player.x - npc.x);
            continue;
          }

          if (npc.role === 'cambodia_brother') {
            if (npc.state === 'follow_player') {
              npc.angle = Math.atan2(world.player.y - npc.y, world.player.x - npc.x);
              if (distToPlayer > 85) {
                const spd = 215;
                const nx = npc.x + Math.cos(npc.angle) * spd * dt;
                const ny = npc.y + Math.sin(npc.angle) * spd * dt;
                if (!collidesWithBuildingsOrProps(nx, npc.y, npc.radius)) npc.x = nx;
                if (!collidesWithBuildingsOrProps(npc.x, ny, npc.radius)) npc.y = ny;
                npc.vx = Math.cos(npc.angle) * spd;
                npc.vy = Math.sin(npc.angle) * spd;
              } else {
                npc.vx = 0;
                npc.vy = 0;
              }
            }
            continue;
          }

          // Enemy AI (Police, SWAT, FBI, Capitalist Guards, Boss, Pol Pot, German Raiders, Nation & Island Enemies)
          if (
            npc.role === 'police' ||
            npc.role === 'swat' ||
            npc.role === 'fbi' ||
            npc.role === 'capitalist_guard' ||
            npc.role === 'capitalist_boss' ||
            npc.role === 'polpot_guard' ||
            npc.role === 'polpot_commander' ||
            npc.role === 'german_raider' ||
            npc.role === 'nation_enemy' ||
            npc.role === 'pirate_raider' ||
            npc.role === 'island_mercenary'
          ) {
            const aggroRange =
              npc.role === 'capitalist_guard' ||
              npc.role === 'capitalist_boss' ||
              npc.role === 'polpot_guard' ||
              npc.role === 'polpot_commander' ||
              npc.role === 'german_raider' ||
              npc.role === 'nation_enemy' ||
              npc.role === 'pirate_raider' ||
              npc.role === 'island_mercenary'
                ? 440
                : 620;

            if (distToPlayer < aggroRange && !pVeh?.isAircraft && !world.missions.inBunker && !world.activeHouse) {
              npc.state = 'chase';
              npc.angle = Math.atan2(world.player.y - npc.y, world.player.x - npc.x);

              const stopDist = npc.role === 'police' ? 140 : 190;
              if (distToPlayer > stopDist) {
                const spd =
                  npc.role === 'fbi' || npc.role === 'polpot_commander'
                    ? 175
                    : npc.role === 'swat'
                      ? 160
                      : 145;
                const nx = npc.x + Math.cos(npc.angle) * spd * dt;
                const ny = npc.y + Math.sin(npc.angle) * spd * dt;
                if (!collidesWithBuildingsOrProps(nx, npc.y, npc.radius)) npc.x = nx;
                if (!collidesWithBuildingsOrProps(npc.x, ny, npc.radius)) npc.y = ny;
                npc.vx = Math.cos(npc.angle) * spd;
                npc.vy = Math.sin(npc.angle) * spd;
              } else {
                npc.vx = 0;
                npc.vy = 0;
              }

              // Enemy shoots player
              const fireInterval =
                npc.role === 'capitalist_boss' || npc.role === 'polpot_commander'
                  ? 360
                  : npc.role === 'fbi'
                    ? 420
                    : 820;
              if (now - npc.lastFireTime > fireInterval) {
                npc.lastFireTime = now;
                const dmg =
                  npc.role === 'fbi' || npc.role === 'polpot_commander'
                    ? 11
                    : npc.role === 'capitalist_boss'
                      ? 13
                      : npc.role === 'swat' || npc.role === 'polpot_guard'
                        ? 9
                        : 6;
                world.projectiles.push({
                  id: `ep_${now}_${npc.id}`,
                  owner: 'enemy',
                  x: npc.x + Math.cos(npc.angle) * 20,
                  y: npc.y + Math.sin(npc.angle) * 20,
                  vx: Math.cos(npc.angle) * 520,
                  vy: Math.sin(npc.angle) * 520,
                  damage: dmg,
                  color: '#ef4444',
                  radius: 3.5,
                  lifeMs: 1100,
                });
              }
            }
          } else if (npc.role === 'civilian') {
            // Gentle wandering
            npc.patrolAngle += (Math.random() - 0.5) * 1.6 * dt;
            const spd = 48;
            const nx = npc.x + Math.cos(npc.patrolAngle) * spd * dt;
            const ny = npc.y + Math.sin(npc.patrolAngle) * spd * dt;
            if (!collidesWithBuildingsOrProps(nx, ny, npc.radius) && Math.hypot(nx - npc.patrolOriginX, ny - npc.patrolOriginY) < 180) {
              npc.x = nx;
              npc.y = ny;
              npc.angle = npc.patrolAngle;
              npc.vx = Math.cos(npc.patrolAngle) * spd;
              npc.vy = Math.sin(npc.patrolAngle) * spd;
            } else {
              npc.patrolAngle += Math.PI * 0.7;
            }
          }
        }

        // Update Main Mission Stage automatically when entering Capitalist Base
        if (
          world.missions.mainStage === 'INFILTRATE_BASE' &&
          world.player.x > CAPITALIST_BASE_ZONE.x - 40 &&
          world.player.y < CAPITALIST_BASE_ZONE.y + CAPITALIST_BASE_ZONE.h + 40
        ) {
          world.missions.mainStage = 'BREACH_AND_DEFEAT';
          showToast('Đã tới Căn cứ Tư Bản! Phá Cổng Sắt và hạ gục lính gác để cứu Lào!', 4.5);
        }

        // London Arrival Detection
        if (world.missions.londonStage === 'GO_TO_LONDON' && world.player.y >= LONDON_ISLAND.y - 10) {
          world.missions.londonStage = 'READY';
          showToast('Đã tới Đảo Anh (Luân Đôn)! Gặp Chỉ Huy Anh gần Big Ben để làm nhiệm vụ Pháo kích Đức 2 phút!', 5.5);
        }

        // Iceland Mysterious Island Arrival Detection
        if (world.missions.icelandStage === 'GO_TO_ICELAND' && world.player.y <= -420) {
          world.missions.icelandStage = 'READY';
          showToast('Đã tới Đảo Bí Ẩn Iceland! Vào Tiệm Bánh Hotdog làm 5 chiếc hoàn hảo nhất!', 5.5);
        }

        // German Artillery Blitz 2-Minute Survival Mission Update
        if (world.missions.londonStage === 'SURVIVING') {
          world.missions.blitzTimeLeft = Math.max(0, world.missions.blitzTimeLeft - dt);

          world.blitzSpawnCooldown -= dt;
          if (world.blitzSpawnCooldown <= 0) {
            world.blitzSpawnCooldown = 0.85 + Math.random() * 0.4;
            const originX = world.missions.inBunker ? LONDON_PLAZA.x : world.player.x;
            const originY = world.missions.inBunker ? LONDON_PLAZA.y : world.player.y;
            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * 260;
            const sx = Math.max(LONDON_ISLAND.x + 80, Math.min(LONDON_ISLAND.x + LONDON_ISLAND.w - 80, originX + Math.cos(angle) * dist));
            const sy = Math.max(LONDON_ISLAND.y + 80, Math.min(LONDON_ISLAND.y + LONDON_ISLAND.h - 80, originY + Math.sin(angle) * dist));
            world.blitzStrikes.push({
              id: `blitz_${now}_${Math.random()}`,
              x: sx,
              y: sy,
              radius: 68,
              timer: 1.85,
              maxTimer: 1.85,
            });
          }

          if (!world.missions.inBunker && world.player.y >= LONDON_ISLAND.y) {
            world.raiderSpawnCooldown -= dt;
            if (world.raiderSpawnCooldown <= 0) {
              world.raiderSpawnCooldown = 14;
              const raiders = world.npcs.filter((n) => n.role === 'german_raider').length;
              if (raiders < 3) {
                const a = Math.random() * Math.PI * 2;
                const rx = Math.max(LONDON_ISLAND.x + 80, Math.min(LONDON_ISLAND.x + LONDON_ISLAND.w - 80, world.player.x + Math.cos(a) * 320));
                const ry = Math.max(LONDON_ISLAND.y + 80, Math.min(LONDON_ISLAND.y + LONDON_ISLAND.h - 80, world.player.y + Math.sin(a) * 320));
                world.npcs.push({
                  id: `ger_${now}_${Math.random()}`,
                  countryId: 'germany',
                  role: 'german_raider',
                  name: 'Lính Dù Đức',
                  x: rx,
                  y: ry,
                  vx: 0,
                  vy: 0,
                  radius: 19,
                  hp: 110,
                  maxHp: 110,
                  angle: 0,
                  hat: 'none',
                  weaponId: 'ak47',
                  lastFireTime: 0,
                  state: 'chase',
                  patrolOriginX: rx,
                  patrolOriginY: ry,
                  patrolAngle: 0,
                  hurtTimer: 0,
                  cashDrop: 180,
                });
              }
            }
          }

          // Victory when 120 seconds (2 minutes) end!
          if (world.missions.blitzTimeLeft <= 0) {
            world.missions.londonStage = 'COMPLETED';
            world.blitzStrikes = world.blitzStrikes.filter((b) => b.kind === 'magma');
            world.npcs = world.npcs.filter((n) => n.role !== 'german_raider');
            world.player.cash += 15000;
            world.player.score += 6000;
            if (!world.player.unlockedHats.includes('top_hat')) {
              world.player.unlockedHats.push('top_hat');
              world.player.hat = 'top_hat';
            }
            soundFX.playFanfare();
            showToast('ĐÃ SỐNG SÓT 2 PHÚT PHÁO KÍCH ĐỨC! Nhận +$15,000 & Mũ Phớt Anh!', 7);
          }
        }

        // Volcano Island (Đảo Núi Lửa Santorini) active magma eruptions
        const volDef = ISLANDS.volcano_island;
        const onVolcanoIsland =
          world.player.x >= volDef.bounds.x &&
          world.player.x <= volDef.bounds.x + volDef.bounds.w &&
          world.player.y >= volDef.bounds.y &&
          world.player.y <= volDef.bounds.y + volDef.bounds.h;
        if (onVolcanoIsland && world.missions.islands.volcano_island.status !== 'COMPLETED') {
          if (world.missions.islands.volcano_island.status === 'AVAILABLE') {
            world.missions.islands.volcano_island.status = 'IN_PROGRESS';
            world.missions.activeIslandMission = 'volcano_island';
            showToast('CẢNH BÁO NÚI LỬA PHUN TRÀO! Né vòng dung nham rơi và khóa 4 Van Băng Tuyết!', 5.5);
          }
          world.volcanoStrikeCooldown -= dt;
          if (world.volcanoStrikeCooldown <= 0) {
            world.volcanoStrikeCooldown = 1.25 + Math.random() * 0.45;
            const ang = Math.random() * Math.PI * 2;
            const dist = 45 + Math.random() * 195;
            const mx = Math.max(
              volDef.bounds.x + 80,
              Math.min(volDef.bounds.x + volDef.bounds.w - 80, world.player.x + Math.cos(ang) * dist)
            );
            const my = Math.max(
              volDef.bounds.y + 80,
              Math.min(volDef.bounds.y + volDef.bounds.h - 80, world.player.y + Math.sin(ang) * dist)
            );
            world.blitzStrikes.push({
              id: `magma_${now}_${Math.random()}`,
              x: mx,
              y: my,
              radius: 64,
              timer: 1.75,
              maxTimer: 1.75,
              kind: 'magma',
            });
          }
        }

        // Update active Blitz bombs & Volcano magma drops (moved out so both tick reliably)
        for (let i = world.blitzStrikes.length - 1; i >= 0; i--) {
          const bs = world.blitzStrikes[i];
          bs.timer -= dt;
          if (bs.timer <= 0) {
            if (!world.missions.inBunker) {
              spawnExplosion(bs.x, bs.y, bs.radius, bs.kind === 'magma' ? 62 : 74, false);
            } else {
              soundFX.playExplosion();
            }
            world.blitzStrikes.splice(i, 1);
          }
        }

        // Update Projectiles
        for (let i = world.projectiles.length - 1; i >= 0; i--) {
          const pr = world.projectiles[i];
          pr.x += pr.vx * dt;
          pr.y += pr.vy * dt;
          pr.lifeMs -= dt * 1000;

          if (pr.lifeMs <= 0) {
            if (pr.isExplosive) spawnExplosion(pr.x, pr.y, pr.explosionRadius ?? 90, pr.damage, pr.owner === 'player');
            world.projectiles.splice(i, 1);
            continue;
          }

          if (pr.isAntiAir) {
            if (pr.owner === 'player') {
              let hitPlane = false;
              for (const b of world.b52s) {
                if (b.destroyed) continue;
                const bx = b.x;
                const by = b.y - b.altitude;
                if (Math.hypot(pr.x - bx, pr.y - by) < 76) {
                  b.hp -= pr.damage;
                  hitPlane = true;
                  world.particles.push({
                    x: pr.x,
                    y: pr.y,
                    z: 0,
                    vx: (Math.random() - 0.5) * 80,
                    vy: (Math.random() - 0.5) * 80,
                    vz: 10,
                    size: 5,
                    color: '#facc15',
                    alpha: 1,
                    life: 0.25,
                    maxLife: 0.25,
                  });
                  if (b.hp <= 0) {
                    b.destroyed = true;
                    world.missions.b52Destroyed += 1;
                    world.player.score += 1200;
                    spawnExplosion(b.x, b.y - b.altitude, 100, 0, true);
                    if (world.missions.b52Destroyed >= world.missions.b52Target) {
                      world.missions.airStage = 'COMPLETED';
                      world.player.cash += 2500;
                      if (!world.player.unlockedHats.includes('pilot_helmet')) {
                        world.player.unlockedHats.push('pilot_helmet');
                        world.player.hat = 'pilot_helmet';
                      }
                      soundFX.playFanfare();
                      showToast('ĐÃ BẮN HẠ 3 B-52 MỸ! Nhận Mũ Phi Công & $2,500!', 6);
                    } else {
                      showToast(
                        `Bắn hạ B-52 (${world.missions.b52Destroyed}/${world.missions.b52Target})!`,
                        3.5
                      );
                    }
                  }
                  break;
                }
              }
              if (hitPlane) {
                world.projectiles.splice(i, 1);
                continue;
              }
            } else if (pVeh?.isAircraft) {
              if (Math.hypot(pr.x - pVeh.x, pr.y - (pVeh.y - pVeh.altitude)) < 38) {
                applyDamageToPlayer(pr.damage);
                world.projectiles.splice(i, 1);
                continue;
              }
            }
            continue;
          }

          // Ground Projectile Collisions
          let hit = false;

          // Hit buildings
          for (const b of world.buildings) {
            if (pr.x >= b.x && pr.x <= b.x + b.w && pr.y >= b.y && pr.y <= b.y + b.h) {
              hit = true;
              break;
            }
          }

          // Hit destructible props
          if (!hit && pr.owner === 'player') {
            for (const prop of world.props) {
              if (prop.destroyed) continue;
              if (pr.x >= prop.x && pr.x <= prop.x + prop.w && pr.y >= prop.y && pr.y <= prop.y + prop.h) {
                damageProp(prop, pr.damage);
                hit = true;
                break;
              }
            }
          }

          // Hit NPCs
          if (!hit && pr.owner === 'player') {
            for (const npc of world.npcs) {
              if (
                npc.role === 'santa_canada' ||
                npc.role === 'laos_brother' ||
                npc.role === 'cambodia_brother' ||
                npc.role === 'london_commander' ||
                npc.role === 'iceland_chef' ||
                npc.role === 'nation_envoy' ||
                npc.role === 'island_guide'
              )
                continue;
              if (Math.hypot(pr.x - npc.x, pr.y - npc.y) <= npc.radius + pr.radius) {
                npc.hp -= pr.damage;
                npc.hurtTimer = 0.16;
                if (npc.role === 'civilian') addWanted(1);
                hit = true;
                break;
              }
            }
          }

          // Enemy projectile hitting Player
          if (!hit && pr.owner === 'enemy' && !pVeh?.isAircraft) {
            if (Math.hypot(pr.x - world.player.x, pr.y - world.player.y) <= world.player.radius + pr.radius) {
              applyDamageToPlayer(pr.damage);
              hit = true;
            }
          }

          if (hit) {
            if (pr.isExplosive) {
              spawnExplosion(pr.x, pr.y, pr.explosionRadius ?? 90, pr.damage, pr.owner === 'player');
            }
            world.projectiles.splice(i, 1);
          }
        }

        // Collect Loot Drops
        for (let i = world.loots.length - 1; i >= 0; i--) {
          const l = world.loots[i];
          l.lifeMs -= dt * 1000;
          if (l.lifeMs <= 0) {
            world.loots.splice(i, 1);
            continue;
          }
          if (Math.hypot(world.player.x - l.x, world.player.y - l.y) < 38) {
            world.player.cash += l.amount;
            soundFX.playCash();
            addFloatingText(`+$${l.amount}`, l.x, l.y - 12, '#4ade80');
            world.loots.splice(i, 1);
          }
        }

        // Update Particles & Floating Texts
        for (let i = world.particles.length - 1; i >= 0; i--) {
          const pt = world.particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.z = Math.max(0, pt.z + pt.vz * dt);
          pt.vz -= 220 * dt;
          pt.life -= dt;
          pt.alpha = Math.max(0, pt.life / pt.maxLife);
          if (pt.life <= 0) world.particles.splice(i, 1);
        }

        for (let i = world.floatingTexts.length - 1; i >= 0; i--) {
          const ft = world.floatingTexts[i];
          ft.y -= 28 * dt;
          ft.life -= dt;
          if (ft.life <= 0) world.floatingTexts.splice(i, 1);
        }

        // Auto-save periodically
        saveTimer += dt;
        if (saveTimer > 3) {
          saveTimer = 0;
          try {
            localStorage.setItem(
              SAVE_KEY,
              JSON.stringify({
                cash: world.player.cash,
                countryId: world.player.countryId,
                hat: world.player.hat,
                unlockedHats: world.player.unlockedHats,
                score: world.player.score,
              })
            );
          } catch {
            // Ignore storage quota
          }
        }
      }

      // Smooth Camera Follow
      const targetCamX = Math.max(0, Math.min(WORLD_WIDTH - viewW, world.player.x - viewW / 2));
      const targetCamY = Math.max(WORLD_MIN_Y, Math.min(WORLD_HEIGHT - viewH, world.player.y - viewH / 2));
      world.camX += (targetCamX - world.camX) * Math.min(1, dt * 8);
      world.camY += (targetCamY - world.camY) * Math.min(1, dt * 8);

      const renderState: RenderState = {
        camX: world.camX,
        camY: world.camY,
        viewW,
        viewH,
        timeMs: now,
        player: {
          x: world.player.x,
          y: world.player.y,
          radius: world.player.radius,
          countryId: world.player.countryId,
          hat: world.player.hat,
          angle: world.player.angle,
          weaponId: world.player.activeWeapon,
          inVehicleId: world.player.inVehicleId,
          hurtTimer: world.player.hurtTimer,
          walkPhase: world.player.walkPhase,
        },
        buildings: world.buildings,
        props: world.props,
        vehicles: world.vehicles,
        npcs: world.npcs,
        b52s: world.b52s,
        blitzStrikes: world.blitzStrikes,
        projectiles: world.projectiles,
        particles: world.particles,
        loots: world.loots,
        machines: world.machines,
        islandSpots: world.islandSpots,
        floatingTexts: world.floatingTexts,
        missions: world.missions,
        activeHouse: world.activeHouse,
      };

      renderGameWorld(ctx, renderState);

      // Draw Directional Compass Arrow around player toward active objective
      if (screenRef.current === 'PLAYING' && !world.missions.inBunker && !world.activeHouse) {
        let targetX: number | null = null;
        let targetY: number | null = null;
        let label = '';
        let color = '#facc15';

        const pVeh = world.vehicles.find((v) => v.id === world.player.inVehicleId);
        const activeIslId = world.missions.activeIslandMission;
        const activeNatId = world.missions.activeNationMission;

        if (activeIslId && world.missions.islands[activeIslId]?.status !== 'COMPLETED') {
          const def = ISLANDS[activeIslId];
          if (activeIslId === 'lighthouse_island') {
            targetX = 5400;
            targetY = 2475;
            label = def.name;
            color = def.accentColor;
          } else {
            let nearestSpot: IslandSpot | null = null;
            let bestDist = Infinity;
            for (const sp of world.islandSpots) {
              if (sp.islandId === activeIslId && !sp.completed) {
                const d = Math.hypot(sp.x - world.player.x, sp.y - world.player.y);
                if (d < bestDist) {
                  bestDist = d;
                  nearestSpot = sp;
                }
              }
            }
            if (nearestSpot) {
              targetX = nearestSpot.x;
              targetY = nearestSpot.y;
              label = nearestSpot.label;
              color = def.accentColor;
            }
          }
        } else if (activeNatId && world.missions.nationMissions[activeNatId]?.status === 'IN_PROGRESS') {
          const def = NATION_MISSIONS[activeNatId];
          let nearestMac: MissionMachine | null = null;
          let bestDist = Infinity;
          for (const mac of world.machines) {
            if (mac.missionId === activeNatId && !mac.activated) {
              const d = Math.hypot(mac.x - world.player.x, mac.y - world.player.y);
              if (d < bestDist) {
                bestDist = d;
                nearestMac = mac;
              }
            }
          }
          if (nearestMac) {
            targetX = nearestMac.x;
            targetY = nearestMac.y;
            label = nearestMac.label;
            color = def.accentColor;
          }
        }

        if (targetX !== null && targetY !== null) {
          // Using active Island or Nation Mission objective target
        } else if (pVeh?.isShip) {
          if (pVeh.seaZone === 'all') {
            const nextIslId =
              ISLAND_ORDER.find((id) => world.missions.islands[id].status !== 'COMPLETED') ?? ISLAND_ORDER[0];
            const def = ISLANDS[nextIslId];
            targetX = def.pier.x + def.pier.w / 2;
            targetY = def.pier.y + def.pier.h / 2;
            label = `${def.name} (${def.sizeLabel})`;
            color = def.accentColor;
          } else if (pVeh.seaZone === 'north') {
            targetX = 1260;
            targetY = pVeh.y > -210 ? -385 : -30;
            label = pVeh.y > -210 ? 'Đảo Bí Ẩn Iceland' : 'Đất Liền';
            color = '#5eead4';
          } else {
            targetX = 1260;
            targetY = pVeh.y < 2210 ? 2360 : 2040;
            label = pVeh.y < 2210 ? 'Đảo Anh (Luân Đôn)' : 'Đất Liền';
            color = '#38bdf8';
          }
        } else if (pVeh?.isAircraft && world.missions.airStage !== 'COMPLETED') {
          const aliveB52 = world.b52s.find((b) => !b.destroyed);
          if (aliveB52) {
            targetX = aliveB52.x;
            targetY = aliveB52.y;
            label = 'B-52';
            color = '#f97316';
          }
        } else if (world.missions.londonStage === 'SURVIVING' && !world.missions.bunkerPaid && world.player.cash >= 12000) {
          targetX = 1530;
          targetY = 2962;
          label = 'Tầng Hầm ($12k)';
          color = '#f59e0b';
        } else if (world.missions.noelStage === 'IN_PROGRESS') {
          const nextHouse = world.buildings.find((b) => b.isNoelHouse && !b.noelDelivered);
          if (nextHouse?.doorX && nextHouse?.doorY) {
            targetX = nextHouse.doorX;
            targetY = nextHouse.doorY;
            label = 'Quà Noel';
            color = '#22c55e';
          }
        } else if (world.missions.mainStage !== 'COMPLETED') {
          if (world.missions.mainStage === 'ESCORT_LAOS_HOME') {
            targetX = VIET_HQ_ZONE.x;
            targetY = VIET_HQ_ZONE.y;
            label = 'Về Trụ Sở';
            color = '#ef4444';
          } else {
            targetX = 2245;
            targetY = 395;
            label = 'Cứu Lào';
            color = '#facc15';
          }
        } else if (world.missions.cambodiaStage !== 'COMPLETED') {
          if (!world.missions.borderPaid) {
            targetX = 2575;
            targetY = 1320;
            label = 'Biên Giới ($5k)';
            color = '#38bdf8';
          } else {
            targetX = 2910;
            targetY = 1275;
            label = 'Cứu Campuchia';
            color = '#ef4444';
          }
        } else if (world.missions.londonStage !== 'COMPLETED') {
          if (world.player.y < LONDON_ISLAND.y) {
            targetX = 1260;
            targetY = 2030;
            label = 'Tàu Titanic (Sang Anh)';
            color = '#38bdf8';
          } else {
            targetX = 1350;
            targetY = 2890;
            label = 'Pháo kích Đức (Luân Đôn)';
            color = '#ef4444';
          }
        } else if (world.missions.icelandStage !== 'COMPLETED' && (world.player.y < 220 || world.missions.londonStage === 'COMPLETED')) {
          if (world.player.y > -420) {
            targetX = 1260;
            targetY = -20;
            label = 'Tàu Hơi Nước (Đảo Iceland)';
            color = '#5eead4';
          } else {
            targetX = 1490;
            targetY = -795;
            label = `Tiệm Hotdog (${world.missions.perfectHotdogs}/${world.missions.hotdogTarget})`;
            color = '#fb923c';
          }
        } else {
          // Point toward next uncompleted Update Đông Nam Á & Mông Cổ nation envoy!
          const nextId = NATION_MISSION_ORDER.find(
            (id) => world.missions.nationMissions[id].status !== 'COMPLETED'
          );
          if (nextId) {
            const def = NATION_MISSIONS[nextId];
            targetX = def.envoyX;
            targetY = def.envoyY;
            label = def.countryName;
            color = def.accentColor;
          } else if (world.missions.icelandStage !== 'COMPLETED') {
            targetX = 1260;
            targetY = -20;
            label = 'Tàu Hơi Nước (Đảo Iceland)';
            color = '#5eead4';
          } else {
            const nextIsl = ISLAND_ORDER.find((id) => world.missions.islands[id].status !== 'COMPLETED');
            if (nextIsl) {
              const def = ISLANDS[nextIsl];
              targetX = def.pier.x + def.pier.w / 2;
              targetY = def.pier.y + def.pier.h / 2;
              label = `${def.name} (${def.sizeLabel})`;
              color = def.accentColor;
            }
          }
        }

        if (targetX !== null && targetY !== null) {
          const dx = targetX - world.player.x;
          const dy = targetY - world.player.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 110) {
            const ang = Math.atan2(dy, dx);
            const sx = world.player.x - world.camX + Math.cos(ang) * 56;
            const sy = world.player.y - world.camY + Math.sin(ang) * 56;
            ctx.save();
            ctx.translate(sx, sy);
            ctx.rotate(ang);
            ctx.fillStyle = color;
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(12, 0);
            ctx.lineTo(-7, -7);
            ctx.lineTo(-4, 0);
            ctx.lineTo(-7, 7);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.rotate(-ang);
            ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = color;
            ctx.fillText(`${label} ${Math.round(dist / 10)}m`, 0, -14);
            ctx.restore();
          }
        }
      }

      // Minimap Render
      const mmCanvas = minimapCanvasRef.current;
      if (mmCanvas) {
        const mmCtx = mmCanvas.getContext('2d');
        if (mmCtx) renderMinimap(mmCtx, renderState, mmCanvas.width);
      }

      // Sync HUD to React at ~15Hz
      hudSyncTimer += dt;
      if (hudSyncTimer >= 0.065) {
        hudSyncTimer = 0;
        const nearby = getNearbyInteractable();
        const pVeh = world.vehicles.find((v) => v.id === world.player.inVehicleId);
        callbacksRef.current.onHudUpdate({
          hp: Math.round(world.player.hp),
          maxHp: world.player.maxHp,
          armor: Math.round(world.player.armor),
          maxArmor: world.player.maxArmor,
          cash: Math.round(world.player.cash),
          wantedStars: world.wantedStars,
          wantedTimer: Math.ceil(world.wantedTimer),
          countryId: world.player.countryId,
          hat: world.player.hat,
          unlockedHats: [...world.player.unlockedHats],
          activeWeapon: world.player.activeWeapon,
          ownedWeapons: [...world.player.ownedWeapons],
          ammo: { ...world.player.ammo },
          inVehicle: pVeh ? pVeh.type : null,
          vehicleHp: pVeh ? Math.round(pVeh.hp) : 0,
          vehicleMaxHp: pVeh ? pVeh.maxHp : 0,
          missions: {
            ...world.missions,
            nationMissions: { ...world.missions.nationMissions },
            islands: { ...world.missions.islands },
          },
          nearbyPrompt: nearby.prompt,
          nearbyActionType: nearby.type,
          nearbyTargetId: nearby.targetId,
          inHouseName: world.activeHouse ? world.activeHouse.buildingName : null,
          speedBuffSec: Math.ceil(world.player.speedBuffTimer),
          damageBuffSec: Math.ceil(world.player.damageBuffTimer),
          activeToast: world.toastText,
          score: world.player.score,
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('resize', onResize);
    };
  }, [controllerRef, minimapCanvasRef]);

  return <canvas ref={canvasRef} className="block w-screen h-screen cursor-crosshair" />;
};
