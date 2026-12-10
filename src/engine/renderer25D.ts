import { drawCountryball } from '../data/countries';
import { ISLAND_ORDER, ISLANDS } from '../data/islands';
import { SHOPS, WEAPONS } from '../data/weaponsAndShops';
import {
  AIRFIELD_RUNWAY,
  ASEAN_PLAZA_ZONE,
  BRUNEI_SEA_PIER,
  CAMBODIA_ZONE,
  CAPITALIST_BASE_ZONE,
  ICELAND_ISLAND,
  ICELAND_PIER,
  ISLAND_PORT_NE,
  ISLAND_PORT_SE,
  LONDON_ISLAND,
  LONDON_PIER,
  MAINLAND_HEIGHT,
  MAINLAND_PIER,
  MAINLAND_WIDTH,
  MONGOLIA_STEPPE_ZONE,
  NOEL_PLAZA,
  NORTH_MAINLAND_PIER,
  NORTH_OCEAN_ZONE,
  OCEAN_ZONE,
  ROADS,
  TIMOR_SEA_PIER,
  VIET_HQ_ZONE,
  WORLD_HEIGHT,
  WORLD_MIN_Y,
  WORLD_WIDTH,
} from '../data/worldMap';
import {
  ActiveHouseInterior,
  B52Plane,
  BlitzStrike,
  Building,
  DestructibleProp,
  FloatingText,
  HatId,
  IslandSpot,
  LootDrop,
  MissionMachine,
  MissionProgress,
  NpcEntity,
  Particle,
  Projectile,
  Vehicle,
  WeaponId,
} from '../types/game';

export interface RenderState {
  camX: number;
  camY: number;
  viewW: number;
  viewH: number;
  timeMs: number;
  player: {
    x: number;
    y: number;
    radius: number;
    countryId: string;
    hat: HatId;
    angle: number;
    weaponId: WeaponId;
    inVehicleId: string | null;
    hurtTimer: number;
    walkPhase: number;
  };
  buildings: Building[];
  props: DestructibleProp[];
  vehicles: Vehicle[];
  npcs: NpcEntity[];
  b52s: B52Plane[];
  blitzStrikes: BlitzStrike[];
  projectiles: Projectile[];
  particles: Particle[];
  loots: LootDrop[];
  machines: MissionMachine[];
  islandSpots: IslandSpot[];
  floatingTexts: FloatingText[];
  missions: MissionProgress;
  activeHouse: ActiveHouseInterior | null;
}

function drawWeaponHeld(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, weaponId: WeaponId, radius: number) {
  const wDef = WEAPONS[weaponId];
  ctx.save();
  ctx.translate(x + Math.cos(angle) * (radius * 0.72), y + Math.sin(angle) * (radius * 0.72));
  ctx.rotate(angle);

  if (weaponId === 'bamboo_stick') {
    ctx.fillStyle = '#65a30d';
    ctx.strokeStyle = '#1a2e05';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(0, -3, 30, 6, 3);
    ctx.fill();
    ctx.stroke();
  } else if (weaponId === 'rpg7') {
    ctx.fillStyle = '#3f6212';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.6;
    ctx.fillRect(-4, -4, 34, 8);
    ctx.strokeRect(-4, -4, 34, 8);
    // Warhead cone
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(30, -6);
    ctx.lineTo(40, 0);
    ctx.lineTo(30, 6);
    ctx.closePath();
    ctx.fill();
  } else if (weaponId === 'freedom_laser') {
    ctx.fillStyle = '#0284c7';
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(0, -5, 30, 10, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(10, -2, 16, 4);
  } else if (weaponId === 'makarov') {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, -3, 15, 6);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(0, -3, 12, 3);
  } else {
    // Rifles (AK47, M4A1, RPK, Fireworks)
    ctx.fillStyle = weaponId === 'ak47' || weaponId === 'rpk' ? '#78350f' : '#1e293b';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.4;
    ctx.fillRect(-2, -3.5, 28, 7);
    ctx.strokeRect(-2, -3.5, 28, 7);
    ctx.fillStyle = wDef.color;
    ctx.fillRect(10, -2, 16, 3);
  }
  ctx.restore();
}

function drawVehicle25D(ctx: CanvasRenderingContext2D, v: Vehicle) {
  ctx.save();
  const elev = v.altitude;

  // Ground shadow
  ctx.save();
  ctx.translate(v.x + elev * 0.45, v.y + elev * 0.75 + 6);
  ctx.rotate(v.angle);
  ctx.fillStyle = v.isAircraft ? 'rgba(0,0,0,0.28)' : 'rgba(0,0,0,0.36)';
  if (v.isAircraft) {
    ctx.beginPath();
    ctx.ellipse(0, 0, 44, 34, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.roundRect(-34, -18, 68, 36, 8);
    ctx.fill();
  }
  ctx.restore();

  // Actual vehicle lifted by altitude
  ctx.translate(v.x, v.y - elev);
  ctx.rotate(v.angle);

  if (v.type === 'mig21') {
    // Sleek MiG-21 delta-wing fighter jet
    ctx.fillStyle = '#cbd5e1';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;

    // Delta wings
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(-24, -40);
    ctx.lineTo(-32, -40);
    ctx.lineTo(-22, 0);
    ctx.lineTo(-32, 40);
    ctx.lineTo(-24, 40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Fuselage
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(46, 0);
    ctx.lineTo(14, -9);
    ctx.lineTo(-38, -7);
    ctx.lineTo(-42, 0);
    ctx.lineTo(-38, 7);
    ctx.lineTo(14, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cockpit glass
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.ellipse(12, 0, 12, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Red stars on wings (Vietnam Air Force!)
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(-14, -22, 5, 0, Math.PI * 2);
    ctx.arc(-14, 22, 5, 0, Math.PI * 2);
    ctx.fill();

    // Afterburner flame when moving
    if (Math.abs(v.speed) > 90) {
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-42, -5);
      ctx.lineTo(-62 - Math.random() * 14, 0);
      ctx.lineTo(-42, 5);
      ctx.closePath();
      ctx.fill();
    }
  } else if (v.type === 'titanic') {
    // Iconic 4-Funnel RMS Titanic Ocean Liner (2.5D)
    // Water wake foam
    if (Math.abs(v.speed) > 15) {
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.65)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(64, -10);
      ctx.lineTo(-76, -34);
      ctx.moveTo(64, 10);
      ctx.lineTo(-76, 34);
      ctx.stroke();
    }

    // Black & Red Hull
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(74, 0);
    ctx.quadraticCurveTo(45, -24, -64, -22);
    ctx.lineTo(-68, 22);
    ctx.quadraticCurveTo(45, 24, 74, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Wooden promenade deck
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.roundRect(-56, -15, 108, 30, 6);
    ctx.fill();

    // White upper superstructure
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-44, -11, 84, 22, 4);
    ctx.fill();
    ctx.stroke();

    // 4 Iconic Titanic Yellow-Ochre Funnels with Black Rims
    for (let fi = 0; fi < 4; fi++) {
      const fx = -28 + fi * 18;
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(fx, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(fx, 0, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Label
    ctx.rotate(-v.angle);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
    ctx.fillRect(-38, -42, 76, 17);
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('RMS TITANIC', 0, -30);
  } else if (v.type === 'steamship') {
    // Vintage Northern Paddle Steamship (Tàu Hơi Nước đi Đảo Iceland)
    const nowT = Date.now();
    if (Math.abs(v.speed) > 15) {
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.7)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(58, -10);
      ctx.lineTo(-70, -32);
      ctx.moveTo(58, 10);
      ctx.lineTo(-70, 32);
      ctx.stroke();
    }

    // Side red paddlewheels
    ctx.fillStyle = '#b91c1c';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.fillRect(-18, -28, 28, 8);
    ctx.strokeRect(-18, -28, 28, 8);
    ctx.fillRect(-18, 20, 28, 8);
    ctx.strokeRect(-18, 20, 28, 8);

    // Hull (mahogany wood + brass trim)
    ctx.fillStyle = '#451a03';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(64, 0);
    ctx.quadraticCurveTo(38, -22, -56, -20);
    ctx.lineTo(-60, 20);
    ctx.quadraticCurveTo(38, 22, 64, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cream cabin deck
    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-42, -13, 82, 26, 5);
    ctx.fill();
    ctx.stroke();

    // Twin tall black-and-brass steam stacks
    for (const fx of [-16, 12]) {
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(fx, 0, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rising animated white steam puffs
      const puffPhase = ((nowT / 420 + fx * 0.1) % 1);
      ctx.fillStyle = `rgba(241, 245, 249, ${0.7 - puffPhase * 0.65})`;
      ctx.beginPath();
      ctx.arc(fx - puffPhase * 18, -puffPhase * 14, 5 + puffPhase * 7, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.rotate(-v.angle);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(-46, -42, 92, 17);
    ctx.fillStyle = '#5eead4';
    ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TÀU HƠI NƯỚC', 0, -30);
  } else if (v.type === 'speedboat') {
    // Sleek High-Speed Archipelago Motorboat (Tàu Cao Tốc Quần Đảo)
    if (Math.abs(v.speed) > 15) {
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.8)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(40, -7);
      ctx.lineTo(-54, -22);
      ctx.moveTo(40, 7);
      ctx.lineTo(-54, 22);
      ctx.stroke();
    }

    // Streamlined Hull
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(46, 0);
    ctx.quadraticCurveTo(22, -16, -38, -14);
    ctx.lineTo(-42, 14);
    ctx.quadraticCurveTo(22, 16, 46, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Accent racing stripe
    ctx.fillStyle = v.color;
    ctx.beginPath();
    ctx.roundRect(-30, -9, 54, 18, 5);
    ctx.fill();

    // Tinted windshield
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(16, -8);
    ctx.lineTo(24, 0);
    ctx.lineTo(16, 8);
    ctx.lineTo(6, 7);
    ctx.lineTo(6, -7);
    ctx.closePath();
    ctx.fill();

    // Outboard Twin Engines
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-46, -9, 7, 6);
    ctx.fillRect(-46, 3, 7, 6);

    ctx.rotate(-v.angle);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.fillRect(-42, -34, 84, 15);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 9.5px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TÀU CAO TỐC', 0, -23);
  } else if (v.type === 'london_bus') {
    // Classic Red Double-Decker London Bus
    ctx.fillStyle = '#b91c1c';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-40, -18, 80, 36, 6);
    ctx.fill();
    ctx.stroke();

    // Upper deck roof
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.roundRect(-34, -14, 68, 28, 4);
    ctx.fill();
    ctx.stroke();

    // Gold London strip & windows
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(26, -12, 8, 24);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(-26, -2, 46, 4);
  } else {
    // 2.5D Extruded Car
    const bodyW = v.type === 'fbi_suv' ? 72 : 66;
    const bodyH = v.type === 'fbi_suv' ? 36 : 32;

    // Lower body
    ctx.fillStyle = v.destroyed ? '#334155' : v.color;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-bodyW / 2, -bodyH / 2, bodyW, bodyH, 7);
    ctx.fill();
    ctx.stroke();

    // Police white door stripe
    if (v.type === 'police_car') {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-14, -bodyH / 2 + 1, 28, bodyH - 2);
    }

    // Windshield & Cabin roof (2.5D offset slightly upward)
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(-16, -bodyH / 2 + 4, 34, bodyH - 8, 4);
    ctx.fill();

    ctx.fillStyle = v.type === 'police_car' ? '#e2e8f0' : v.type === 'fbi_suv' ? '#111827' : v.color;
    ctx.beginPath();
    ctx.roundRect(-13, -bodyH / 2 + 6, 20, bodyH - 12, 3);
    ctx.fill();

    // Police / FBI sirens
    if (v.type === 'police_car' || v.type === 'fbi_suv') {
      const flash = Math.floor(Date.now() / 160) % 2 === 0;
      ctx.fillStyle = flash ? '#ef4444' : '#3b82f6';
      ctx.fillRect(-5, -10, 5, 9);
      ctx.fillStyle = flash ? '#3b82f6' : '#ef4444';
      ctx.fillRect(-5, 1, 5, 9);
    }

    // Headlights
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(bodyW / 2 - 4, -bodyH / 2 + 4, 4, 6);
    ctx.fillRect(bodyW / 2 - 4, bodyH / 2 - 10, 4, 6);
  }

  ctx.restore();
}

function drawB52(ctx: CanvasRenderingContext2D, b: B52Plane, timeMs: number) {
  if (b.destroyed) return;
  ctx.save();

  // Giant shadow on ground below
  ctx.save();
  ctx.translate(b.x + 70, b.y + b.altitude * 0.9);
  ctx.rotate(b.angle);
  ctx.fillStyle = 'rgba(0,0,0,0.26)';
  ctx.beginPath();
  ctx.moveTo(65, 0);
  ctx.lineTo(-10, -82);
  ctx.lineTo(-30, -82);
  ctx.lineTo(-22, 0);
  ctx.lineTo(-30, 82);
  ctx.lineTo(-10, 82);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Aircraft body at altitude
  ctx.translate(b.x, b.y - b.altitude);
  ctx.rotate(b.angle);

  // Swept B-52 wings
  ctx.fillStyle = '#475569';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(22, 0);
  ctx.lineTo(-18, -90);
  ctx.lineTo(-36, -86);
  ctx.lineTo(-14, 0);
  ctx.lineTo(-36, 86);
  ctx.lineTo(-18, 90);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Long fuselage
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.roundRect(-58, -10, 124, 20, 8);
  ctx.fill();
  ctx.stroke();

  // USA Star insignia
  ctx.fillStyle = '#1d4ed8';
  ctx.beginPath();
  ctx.arc(-10, -45, 7, 0, Math.PI * 2);
  ctx.arc(-10, 45, 7, 0, Math.PI * 2);
  ctx.fill();

  // Cockpit
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(42, -6, 12, 12);

  // Pulsing target ring around B-52 so player sees it clearly
  ctx.rotate(-b.angle);
  ctx.strokeStyle = `rgba(239, 68, 68, ${0.45 + 0.35 * Math.sin(timeMs / 200)})`;
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, 74, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // HP Bar above B-52
  const hpPct = Math.max(0, b.hp / b.maxHp);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(-35, -72, 70, 8);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(-34, -71, 68 * hpPct, 6);

  ctx.fillStyle = '#fef2f2';
  ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('B-52 MỸ', 0, -78);

  ctx.restore();
}

function drawBuilding25D(ctx: CanvasRenderingContext2D, b: Building, timeMs: number) {
  const h25 = b.height25D;

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.fillRect(b.x + 14, b.y + 14, b.w, b.h);

  // Front Wall (south facade)
  ctx.fillStyle = b.wallColor;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.fillRect(b.x, b.y + b.h - h25, b.w, h25);
  ctx.strokeRect(b.x, b.y + b.h - h25, b.w, h25);

  // Roof (elevated upward by h25)
  ctx.fillStyle = b.roofColor;
  ctx.fillRect(b.x, b.y - h25, b.w, b.h);
  ctx.strokeRect(b.x, b.y - h25, b.w, b.h);

  // Trim border on roof
  if (b.trimColor) {
    ctx.strokeStyle = b.trimColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(b.x + 4, b.y - h25 + 4, b.w - 8, b.h - 8);
  }

  // Windows on front wall
  ctx.fillStyle = b.type === 'prison' ? '#020617' : '#bae6fd';
  const winCols = Math.max(2, Math.floor(b.w / 48));
  const spacing = b.w / (winCols + 1);
  for (let i = 1; i <= winCols; i++) {
    const wx = b.x + i * spacing - 10;
    const wy = b.y + b.h - h25 + 12;
    ctx.fillRect(wx, wy, 20, Math.min(20, h25 - 22));
    if (b.type === 'prison') {
      // Prison bars
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(wx + 5, wy, 2, 18);
      ctx.fillRect(wx + 12, wy, 2, 18);
      ctx.fillStyle = '#020617';
    }
  }

  // Doorway marker on ground
  if (b.doorX && b.doorY) {
    const pulse = 0.6 + 0.4 * Math.sin(timeMs / 240);
    if (b.isNoelHouse) {
      ctx.fillStyle = b.noelDelivered ? 'rgba(34, 197, 94, 0.35)' : `rgba(239, 68, 68, ${0.35 * pulse + 0.2})`;
      ctx.strokeStyle = b.noelDelivered ? '#22c55e' : '#facc15';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(b.doorX, b.doorY, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Festive Noel lights along roof edge
      for (let lx = b.x + 12; lx < b.x + b.w - 8; lx += 22) {
        const isEven = Math.floor(lx / 22 + timeMs / 350) % 2 === 0;
        ctx.fillStyle = isEven ? '#ef4444' : '#22c55e';
        ctx.beginPath();
        ctx.arc(lx, b.y + b.h - h25, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (b.type === 'shop' || b.type === 'sports' || b.type === 'bunker' || b.type === 'hotdog_bakery') {
      ctx.fillStyle =
        b.type === 'bunker'
          ? `rgba(245, 158, 11, ${0.32 + 0.25 * pulse})`
          : b.type === 'hotdog_bakery'
            ? `rgba(249, 115, 22, ${0.34 + 0.24 * pulse})`
            : b.type === 'sports'
              ? `rgba(52, 211, 153, ${0.28 + 0.2 * pulse})`
              : `rgba(250, 204, 21, ${0.25 + 0.2 * pulse})`;
      ctx.strokeStyle = b.trimColor ?? '#facc15';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(b.doorX, b.doorY, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (b.type === 'house' || b.type === 'hq' || b.type === 'london_landmark') {
      // Enterable building front door & glowing welcome mat
      ctx.fillStyle = '#451a03';
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.fillRect(b.doorX - 13, b.y + b.h - 28, 26, 28);
      ctx.strokeRect(b.doorX - 13, b.y + b.h - 28, 26, 28);

      ctx.fillStyle = `rgba(56, 189, 248, ${0.22 + 0.16 * pulse})`;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(b.doorX, b.doorY, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (b.type === 'asean_landmark' || b.type === 'mongol_camp') {
      // Regional diplomatic pavilion entrance
      ctx.fillStyle = '#451a03';
      ctx.strokeStyle = b.trimColor ?? '#facc15';
      ctx.lineWidth = 2;
      ctx.fillRect(b.doorX - 14, b.y + b.h - 26, 28, 26);
      ctx.strokeRect(b.doorX - 14, b.y + b.h - 26, 28, 26);

      if (b.type === 'mongol_camp') {
        // Traditional round yurt/ger dome accent on roof
        ctx.fillStyle = '#f8fafc';
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(b.x + b.w / 2, b.y - h25 + b.h / 2, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
  }

  // Sports Roof Details
  if (b.type === 'sports') {
    if (b.sportsType === 'soccer') {
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 2;
      ctx.strokeRect(b.x + 14, b.y - h25 + 14, b.w - 28, b.h - 28);
      ctx.beginPath();
      ctx.arc(b.x + b.w / 2, b.y - h25 + b.h / 2, 22, 0, Math.PI * 2);
      ctx.stroke();
    } else if (b.sportsType === 'boxing') {
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.strokeRect(b.x + 28, b.y - h25 + 20, b.w - 56, b.h - 40);
    }
  }

  // Custom Architectural Details for London Landmarks & Bunker
  if (b.landmarkKind === 'big_ben') {
    const cx = b.x + b.w / 2;
    const roofY = b.y - h25;
    // Glowing Clock Dial on front facade
    ctx.fillStyle = '#fef3c7';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, roofY + b.h + 36, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Live moving clock hands
    const minAng = (timeMs / 4000) % (Math.PI * 2);
    const hrAng = (timeMs / 24000) % (Math.PI * 2);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx, roofY + b.h + 36);
    ctx.lineTo(cx + Math.cos(minAng) * 18, roofY + b.h + 36 + Math.sin(minAng) * 18);
    ctx.moveTo(cx, roofY + b.h + 36);
    ctx.lineTo(cx + Math.cos(hrAng) * 12, roofY + b.h + 36 + Math.sin(hrAng) * 12);
    ctx.stroke();

    // Tall Golden Gothic Spire on roof
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, roofY - 46);
    ctx.lineTo(b.x + 24, roofY + 24);
    ctx.lineTo(b.x + b.w - 24, roofY + 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (b.landmarkKind === 'london_eye') {
    const cx = b.x + b.w / 2;
    const cy = b.y - h25 + b.h / 2 - 18;
    const rad = 64;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();

    const spin = timeMs / 2800;
    for (let i = 0; i < 10; i++) {
      const a = spin + (i * Math.PI * 2) / 10;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      ctx.strokeStyle = 'rgba(226,232,240,0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();

      ctx.fillStyle = i % 2 === 0 ? '#ef4444' : '#38bdf8';
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (b.landmarkKind === 'tower_bridge') {
    // Skywalk between twin Gothic towers
    ctx.fillStyle = '#1d4ed8';
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 2;
    ctx.fillRect(b.x + 65, b.y - h25 + 32, b.w - 130, 22);
    ctx.strokeRect(b.x + 65, b.y - h25 + 32, b.w - 130, 22);
    // Twin pointed roofs
    for (const tx of [b.x + 36, b.x + b.w - 36]) {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(tx, b.y - h25 - 26);
      ctx.lineTo(tx - 24, b.y - h25 + 16);
      ctx.lineTo(tx + 24, b.y - h25 + 16);
      ctx.closePath();
      ctx.fill();
    }
  } else if (b.landmarkKind === 'buckingham') {
    // Royal golden gate crest & pillars
    ctx.fillStyle = '#facc15';
    ctx.fillRect(b.x + b.w / 2 - 48, b.y + b.h - h25, 96, 10);
    for (let px = b.x + 28; px < b.x + b.w - 20; px += 46) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(px, b.y + b.h - h25 + 8, 10, h25 - 12);
    }
  } else if (b.landmarkKind === 'british_museum') {
    for (let px = b.x + 24; px < b.x + b.w - 18; px += 32) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(px, b.y + b.h - h25 + 6, 10, h25 - 10);
    }
  } else if (b.landmarkKind === 'london_bunker') {
    // Yellow/black hazard stripe above bunker hatch
    for (let hx = b.x + 16; hx < b.x + b.w - 20; hx += 28) {
      ctx.fillStyle = Math.floor(hx / 28) % 2 === 0 ? '#facc15' : '#0f172a';
      ctx.fillRect(hx, b.y + b.h - h25 + 4, 24, 12);
    }
  } else if (b.landmarkKind === 'iceland_hotdog') {
    // Roof Neon Hotdog Emblem above Tiệm Bánh Hotdog
    const hx = b.x + b.w / 2;
    const hy = b.y - h25 + 22;
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(hx - 34, hy - 11, 68, 22, 11);
    ctx.fill();
    ctx.stroke();
    // Sausage inside
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(hx - 40, hy - 5, 80, 10, 5);
    ctx.fill();
    // Mustard zigzag
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(hx - 30, hy);
    ctx.lineTo(hx - 15, hy - 4);
    ctx.lineTo(hx, hy + 4);
    ctx.lineTo(hx + 15, hy - 4);
    ctx.lineTo(hx + 30, hy);
    ctx.stroke();
  } else if (b.landmarkKind === 'iceland_monolith') {
    // Glowing Mysterious Aurora Crystal Obelisk
    const cx = b.x + b.w / 2;
    const cy = b.y - h25 + b.h / 2 - 20;
    const glow = 0.45 + 0.35 * Math.sin(timeMs / 280);
    ctx.fillStyle = `rgba(45, 212, 191, ${glow * 0.45})`;
    ctx.beginPath();
    ctx.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2dd4bf';
    ctx.strokeStyle = '#ccfbf1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 42);
    ctx.lineTo(cx - 20, cy + 16);
    ctx.lineTo(cx, cy + 28);
    ctx.lineTo(cx + 20, cy + 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (b.landmarkKind === 'iceland_geyser') {
    // Bubbling geothermal turquoise spring pool on roof + steam puffs
    const cx = b.x + b.w / 2;
    const cy = b.y - h25 + b.h / 2;
    ctx.fillStyle = '#06b6d4';
    ctx.strokeStyle = '#a5f3fc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 74, 38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const st = (timeMs / 500) % 1;
    ctx.fillStyle = `rgba(224, 242, 254, ${0.55 - st * 0.45})`;
    ctx.beginPath();
    ctx.arc(cx - 18, cy - st * 34, 10 + st * 14, 0, Math.PI * 2);
    ctx.arc(cx + 22, cy - ((st + 0.5) % 1) * 34, 9 + ((st + 0.5) % 1) * 12, 0, Math.PI * 2);
    ctx.fill();
  } else if (b.landmarkKind === 'iceland_lighthouse') {
    // Rotating arctic lighthouse beam
    const cx = b.x + b.w / 2;
    const cy = b.y - h25 + 24;
    const beamAng = (timeMs / 1100) % (Math.PI * 2);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(beamAng);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(130, -34);
    ctx.lineTo(130, 34);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.fill();
  } else if (b.landmarkKind === 'pirate_shipwreck') {
    // Broken Wooden Galleon Hull & Pirate Flag Mast on Roof
    const cx = b.x + b.w / 2;
    const ry = b.y - h25;
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 25, ry + 18);
    ctx.lineTo(cx - 12, ry - 48);
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 12, ry - 42);
    ctx.quadraticCurveTo(cx + 46, ry - 26, cx + 32, ry + 4);
    ctx.lineTo(cx - 18, ry + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Jolly Roger black pennant
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(cx - 12, ry - 54, 34, 16);
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(cx + 5, ry - 46, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (b.landmarkKind === 'pirate_vault') {
    const cx = b.x + b.w / 2;
    const cy = b.y - h25 + b.h / 2 - 14;
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(cx - 32, cy, 10, 0, Math.PI * 2);
    ctx.arc(cx + 32, cy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy - 8, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (b.landmarkKind === 'volcano_caldera') {
    // Glowing Volcano Magma Crater on roof
    const cx = b.x + b.w / 2;
    const cy = b.y - h25 + b.h / 2;
    const magmaPulse = 0.7 + 0.3 * Math.sin(timeMs / 180);
    ctx.fillStyle = '#292524';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 88, 52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(249, 115, 22, ${magmaPulse})`;
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 62, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (b.landmarkKind === 'santorini_dome') {
    // Twin Iconic Aegean Blue Domes
    const ry = b.y - h25;
    for (const dx of [b.x + 62, b.x + b.w - 62]) {
      ctx.fillStyle = '#0284c7';
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(dx, ry + 34, 34, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (b.landmarkKind === 'coral_pavilion') {
    // Tropical Coral Clusters on Roof Terrace
    const coralCols = ['#fb7185', '#2dd4bf', '#facc15', '#c084fc'];
    coralCols.forEach((cc, i) => {
      ctx.fillStyle = cc;
      ctx.beginPath();
      ctx.arc(b.x + 38 + i * 48, b.y - h25 + 26, 12, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (b.landmarkKind === 'storm_lighthouse') {
    // Towering Rotating Storm Lighthouse Beam + Door Marker
    const cx = b.x + b.w / 2;
    const cy = b.y - h25 + 28;
    const beamAng = (timeMs / 950) % (Math.PI * 2);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(beamAng);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.34)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(175, -42);
    ctx.lineTo(175, 42);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.fill();
    if (b.doorX && b.doorY) {
      const pulse = 0.6 + 0.4 * Math.sin(timeMs / 220);
      ctx.fillStyle = `rgba(56, 189, 248, ${0.28 + 0.22 * pulse})`;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(b.doorX, b.doorY, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (b.landmarkKind === 'giant_windmill') {
    // 4 Spinning Wooden Windmill Sails above tower
    const cx = b.x + b.w / 2;
    const cy = b.y - h25 + 14;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(timeMs / 520);
    for (let sIdx = 0; sIdx < 4; sIdx++) {
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-3, 0, 6, 56);
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.6;
      ctx.fillRect(3, 12, 16, 40);
      ctx.strokeRect(3, 12, 16, 40);
    }
    ctx.restore();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Roof Label Signboard
  ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
  ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
  const labelW = Math.min(b.w - 10, Math.max(90, ctx.measureText(b.name).width + 24));
  ctx.beginPath();
  ctx.roundRect(b.x + b.w / 2 - labelW / 2, b.y - h25 + b.h / 2 - 14, labelW, 28, 6);
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(b.name, b.x + b.w / 2, b.y - h25 + b.h / 2);

  // Shop keeper mini badge on roof for Shops
  if (b.type === 'shop' && b.shopId) {
    const shop = SHOPS.find((s) => s.id === b.shopId);
    if (shop) {
      drawCountryball(ctx, {
        countryId: shop.keeperCountryId,
        x: b.x + b.w / 2,
        y: b.y - h25 + 22,
        radius: 14,
        hat: shop.keeperHat,
        sunglasses: shop.id === 'usa',
      });
    }
  }
}

export function renderGameWorld(ctx: CanvasRenderingContext2D, state: RenderState) {
  const { camX, camY, viewW, viewH, timeMs } = state;

  // Walkable House / Building Interior View
  if (state.activeHouse) {
    const h = state.activeHouse;
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, viewW, viewH);

    const cx = viewW / 2;
    const cy = viewH / 2;
    const roomW = 540;
    const roomH = 340;
    const rx = cx - roomW / 2;
    const ry = cy - roomH / 2;

    const palette: Record<
      typeof h.theme,
      { wall: string; floor: string; rug: string; accent: string; stationLabel: string }
    > = {
      cozy_house: { wall: '#475569', floor: '#78350f', rug: '#b91c1c', accent: '#facc15', stationLabel: 'Bàn Trà & Quà (+HP / +$)' },
      viet_hq: { wall: '#7f1d1d', floor: '#334155', rug: '#991b1b', accent: '#facc15', stationLabel: 'Trạm Quân Y (Hồi 100% Máu)' },
      bank: { wall: '#064e3b', floor: '#cbd5e1', rug: '#059669', accent: '#facc15', stationLabel: 'Két Sắt Đô La (+$1,200)' },
      cafe: { wall: '#78350f', floor: '#92400e', rug: '#d97706', accent: '#fef08a', stationLabel: 'Quầy Cà Phê (+HP & Tốc độ)' },
      garage: { wall: '#27272a', floor: '#3f3f46', rug: '#52525b', accent: '#38bdf8', stationLabel: 'Bàn Sửa Giáp (+50 Giáp · $100)' },
      police_station: { wall: '#1e3a8a', floor: '#475569', rug: '#1d4ed8', accent: '#38bdf8', stationLabel: 'Hồ Sơ Truy Nã (Xóa Sao · $80)' },
      palace: { wall: '#7f1d1d', floor: '#e2e8f0', rug: '#be123c', accent: '#facc15', stationLabel: 'Trà Chiều Hoàng Gia (+HP / +$350)' },
      museum: { wall: '#334155', floor: '#d6d3d1', rug: '#0369a1', accent: '#facc15', stationLabel: 'Tủ Cổ Vật Luân Đôn (+$300)' },
    };
    const pal = palette[h.theme];

    // Outer thick 2.5D walls
    ctx.fillStyle = pal.wall;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(rx - 18, ry - 48, roomW + 36, roomH + 66, 16);
    ctx.fill();
    ctx.stroke();

    // Floor surface
    ctx.fillStyle = pal.floor;
    ctx.fillRect(rx, ry, roomW, roomH);

    // Subtle floor tiles/planks
    ctx.strokeStyle = 'rgba(0,0,0,0.12)';
    ctx.lineWidth = 1;
    for (let fx = rx + 45; fx < rx + roomW; fx += 45) {
      ctx.beginPath();
      ctx.moveTo(fx, ry);
      ctx.lineTo(fx, ry + roomH);
      ctx.stroke();
    }
    for (let fy = ry + 45; fy < ry + roomH; fy += 45) {
      ctx.beginPath();
      ctx.moveTo(rx, fy);
      ctx.lineTo(rx + roomW, fy);
      ctx.stroke();
    }

    // Center decorative rug
    ctx.fillStyle = pal.rug;
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(cx - 110, cy - 46, 220, 112, 10);
    ctx.fill();
    ctx.stroke();

    // Windows on top wall
    for (const wx of [cx - 175, cx + 125]) {
      ctx.fillStyle = '#bae6fd';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.fillRect(wx, ry - 36, 52, 26);
      ctx.strokeRect(wx, ry - 36, 52, 26);
    }

    // Interactive Table / Vault / Counter at top-center of room (0, -78)
    const sx = cx;
    const sy = cy - 78;
    if (!h.actionUsed) {
      const pulse = 0.5 + 0.5 * Math.sin(timeMs / 200);
      ctx.fillStyle = `rgba(250, 204, 21, ${0.18 + 0.14 * pulse})`;
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx, sy + 18, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = h.theme === 'bank' ? '#334155' : '#92400e';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(sx - 54, sy - 20, 108, 38, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(h.actionUsed ? 'Đã sử dụng' : pal.stationLabel, sx, sy - 30);

    // Side Sofa & Plant props for lived-in feel
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(rx + 26, cy - 35, 36, 90, 8);
    ctx.fill();
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.arc(rx + roomW - 34, ry + 34, 16, 0, Math.PI * 2);
    ctx.fill();

    // Host NPC standing next to station
    drawCountryball(ctx, {
      countryId: h.hostCountryId,
      x: cx + 88,
      y: cy - 78,
      radius: 19,
      hat: h.hostHat,
      lookAngle: Math.atan2(h.py - -78, h.px - 88),
    });

    // Exit Mat at bottom of room (0, 134)
    ctx.fillStyle = 'rgba(34, 197, 94, 0.32)';
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(cx - 46, cy + 118, 92, 34, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#bbf7d0';
    ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('LỐI RA [E]', cx, cy + 139);

    // Walkable Player inside Room
    const squash = 1 + Math.sin(state.player.walkPhase) * 0.05;
    drawCountryball(ctx, {
      countryId: state.player.countryId,
      x: cx + h.px,
      y: cy + h.py,
      radius: 21,
      hat: state.player.hat,
      lookAngle: h.angle,
      squash,
    });

    // Room Header Banner
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`TRONG NHÀ: ${h.buildingName.toUpperCase()}`, cx, ry - 60);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Di chuyển tới bàn đồ để tương tác [E] hoặc đi xuống thảm xanh để ra ngoài', cx, ry + roomH + 34);
    return;
  }

  // Special Cutaway Interior View when inside London Underground Bunker ($12,000)
  if (state.missions.inBunker) {
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, viewW, viewH);

    const cx = viewW / 2;
    const cy = viewH / 2;
    const shakeX = state.missions.londonStage === 'SURVIVING' ? (Math.random() - 0.5) * 4 : 0;
    const shakeY = state.missions.londonStage === 'SURVIVING' ? (Math.random() - 0.5) * 4 : 0;

    ctx.save();
    ctx.translate(shakeX, shakeY);

    // Concrete Bunker Vault Room
    const roomW = Math.min(620, viewW - 40);
    const roomH = Math.min(400, viewH - 80);
    const rx = cx - roomW / 2;
    const ry = cy - roomH / 2;

    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.roundRect(rx, ry, roomW, roomH, 18);
    ctx.fill();
    ctx.stroke();

    // Floor concrete tiles
    ctx.fillStyle = '#334155';
    ctx.fillRect(rx + 18, ry + 18, roomW - 36, roomH - 36);

    // Sandbag barricades & supply crates
    ctx.fillStyle = '#92400e';
    ctx.fillRect(rx + 36, ry + 40, 90, 32);
    ctx.fillRect(rx + roomW - 126, ry + 40, 90, 32);
    ctx.fillStyle = '#475569';
    ctx.fillRect(rx + 42, ry + roomH - 82, 85, 38);

    // Warm yellow emergency shelter glow
    const glow = ctx.createRadialGradient(cx, cy, 30, cx, cy, roomW * 0.6);
    glow.addColorStop(0, 'rgba(251, 191, 36, 0.16)');
    glow.addColorStop(1, 'rgba(15, 23, 42, 0.45)');
    ctx.fillStyle = glow;
    ctx.fillRect(rx + 18, ry + 18, roomW - 36, roomH - 36);

    // Sheltering British Countryballs inside the bunker!
    const shelterUk = [
      { ox: -170, oy: -45, hat: 'top_hat' as const },
      { ox: 175, oy: -40, hat: 'none' as const },
      { ox: -135, oy: 85, hat: 'none' as const },
      { ox: 155, oy: 90, hat: 'top_hat' as const },
    ];
    shelterUk.forEach((su, i) => {
      drawCountryball(ctx, {
        countryId: 'uk',
        x: cx + su.ox,
        y: cy + su.oy + Math.sin(timeMs / 250 + i) * 3,
        radius: 19,
        hat: su.hat,
        lookAngle: Math.atan2(-su.oy, -su.ox),
      });
    });

    // Player safe inside Bunker
    drawCountryball(ctx, {
      countryId: state.player.countryId,
      x: cx,
      y: cy + 10,
      radius: 24,
      hat: state.player.hat,
      lookAngle: state.player.angle,
    });

    // Bunker Banner Text
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TẦNG HẦM TRÚ ẨN LUÂN ĐÔN (AN TOÀN TUYỆT ĐỐI)', cx, ry + 42);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Nhấn [E] để rời khỏi Tầng Hầm trở lại mặt đất', cx, ry + roomH - 28);

    ctx.restore();
    return;
  }

  ctx.clearRect(0, 0, viewW, viewH);
  ctx.save();
  ctx.translate(-camX, -camY);

  // 1. Arctic North Ocean + Atlantic South Ocean Backdrop + Landmasses
  ctx.fillStyle = '#0369a1';
  ctx.fillRect(0, WORLD_MIN_Y, WORLD_WIDTH, WORLD_HEIGHT - WORLD_MIN_Y);

  // Arctic North Sea Waves & Icebergs (between Mainland y=0 and Iceland Island y=-420)
  if (camY < 40) {
    ctx.fillStyle = '#0e7490';
    ctx.fillRect(0, NORTH_OCEAN_ZONE.y, WORLD_WIDTH, NORTH_OCEAN_ZONE.h);
    ctx.strokeStyle = 'rgba(165, 243, 252, 0.35)';
    ctx.lineWidth = 3;
    const waveShiftN = (timeMs / 28) % 80;
    for (let wy = NORTH_OCEAN_ZONE.y + 38; wy < NORTH_OCEAN_ZONE.y + NORTH_OCEAN_ZONE.h - 20; wy += 52) {
      ctx.beginPath();
      for (let wx = -80; wx < WORLD_WIDTH + 80; wx += 80) {
        const px = wx + waveShiftN;
        ctx.moveTo(px, wy);
        ctx.quadraticCurveTo(px + 20, wy - 7, px + 40, wy);
      }
      ctx.stroke();
    }

    // Floating Icebergs flanking the Steamship lane
    const icebergs = [
      { x: 640, y: -260, r: 34 },
      { x: 920, y: -150, r: 26 },
      { x: 1620, y: -230, r: 32 },
      { x: 1940, y: -140, r: 28 },
      { x: 2480, y: -280, r: 38 },
      { x: 3120, y: -190, r: 30 },
    ];
    for (const ice of icebergs) {
      ctx.fillStyle = '#cffafe';
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ice.x - ice.r, ice.y + 8);
      ctx.lineTo(ice.x - ice.r * 0.4, ice.y - ice.r * 0.7);
      ctx.lineTo(ice.x + ice.r * 0.5, ice.y - ice.r * 0.5);
      ctx.lineTo(ice.x + ice.r, ice.y + 10);
      ctx.lineTo(ice.x, ice.y + ice.r * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  // Mysterious Northern Island: Đảo Iceland (Basalt Moss Terrain + Glowing Aurora Rim)
  ctx.fillStyle = '#1b3a3a';
  ctx.beginPath();
  ctx.roundRect(ICELAND_ISLAND.x, ICELAND_ISLAND.y, ICELAND_ISLAND.w, ICELAND_ISLAND.h, 42);
  ctx.fill();
  ctx.strokeStyle = '#5eead4';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Subtle Northern Lights (Aurora Borealis) Shimmer over Đảo Iceland
  if (camY < -350) {
    const aurPulse = 0.08 + 0.05 * Math.sin(timeMs / 600);
    ctx.fillStyle = `rgba(45, 212, 191, ${aurPulse})`;
    ctx.beginPath();
    ctx.ellipse(1400, -1040, 620, 75, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(168, 85, 247, ${aurPulse * 0.85})`;
    ctx.beginPath();
    ctx.ellipse(1520, -1090, 480, 55, 0.05, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#99f6e4';
    ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ĐẢO BÍ ẨN ICELAND · TIỆM BÁNH HOTDOG HOÀN HẢO', ICELAND_ISLAND.x + ICELAND_ISLAND.w / 2, ICELAND_ISLAND.y + 34);
  }

  // Mainland Grass (x: 0..MAINLAND_WIDTH, keeping East Sea x: 4800..WORLD_WIDTH open ocean)
  ctx.fillStyle = '#2d4c2b';
  ctx.fillRect(0, 0, MAINLAND_WIDTH, MAINLAND_HEIGHT);

  // Eastern Tropical Sea Animated Waves (x: 4800..WORLD_WIDTH)
  if (camX + viewW > MAINLAND_WIDTH - 40) {
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.34)';
    ctx.lineWidth = 3;
    const waveShiftE = (timeMs / 26) % 80;
    for (let wy = WORLD_MIN_Y + 60; wy < WORLD_HEIGHT - 40; wy += 56) {
      ctx.beginPath();
      for (let wx = MAINLAND_WIDTH - 20; wx < WORLD_WIDTH + 80; wx += 80) {
        const px = wx + waveShiftE;
        ctx.moveTo(px, wy);
        ctx.quadraticCurveTo(px + 20, wy - 7, px + 40, wy);
      }
      ctx.stroke();
    }
  }

  // London Island Grass (surrounded by sea!)
  ctx.fillStyle = '#3f6212';
  ctx.beginPath();
  ctx.roundRect(LONDON_ISLAND.x, LONDON_ISLAND.y, LONDON_ISLAND.w, LONDON_ISLAND.h, 36);
  ctx.fill();
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Animated Ocean Waves in Atlantic Channel
  if (camY + viewH > OCEAN_ZONE.y - 40) {
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, OCEAN_ZONE.y, MAINLAND_WIDTH, OCEAN_ZONE.h);
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.36)';
    ctx.lineWidth = 3;
    const waveShift = (timeMs / 25) % 80;
    for (let wy = OCEAN_ZONE.y + 35; wy < OCEAN_ZONE.y + OCEAN_ZONE.h - 20; wy += 48) {
      ctx.beginPath();
      for (let wx = -80; wx < WORLD_WIDTH + 80; wx += 80) {
        const px = wx + waveShift;
        ctx.moveTo(px, wy);
        ctx.quadraticCurveTo(px + 20, wy - 7, px + 40, wy);
      }
      ctx.stroke();
    }
  }

  // --- UPDATE ISLANDS: 5 LARGE & SMALL ARCHIPELAGO ISLANDS ---
  for (const islId of ISLAND_ORDER) {
    const def = ISLANDS[islId];
    const b = def.bounds;
    // Turquoise Coral Lagoon Halo around Coral Island
    if (islId === 'coral_island') {
      ctx.fillStyle = 'rgba(45, 212, 191, 0.25)';
      ctx.beginPath();
      ctx.roundRect(b.x - 42, b.y - 42, b.w + 84, b.h + 84, 58);
      ctx.fill();
    }
    ctx.fillStyle = def.terrainColor;
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, def.size === 'large' ? 40 : 48);
    ctx.fill();
    ctx.strokeStyle = def.beachColor;
    ctx.lineWidth = 7;
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${def.name.toUpperCase()} (${def.sizeLabel.toUpperCase()})`, b.x + b.w / 2, b.y + 28);
  }

  // Wooden & Steel Piers (Titanic + Steamship + East Speedboat Ports + All 5 Update Island Piers)
  const allWoodenPiers = [
    MAINLAND_PIER,
    LONDON_PIER,
    NORTH_MAINLAND_PIER,
    ICELAND_PIER,
    ISLAND_PORT_NE,
    ISLAND_PORT_SE,
    ...ISLAND_ORDER.map((id) => ISLANDS[id].pier),
  ];
  for (const pier of allWoodenPiers) {
    ctx.fillStyle = '#78350f';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 3;
    ctx.fillRect(pier.x, pier.y, pier.w, pier.h);
    ctx.strokeRect(pier.x, pier.y, pier.w, pier.h);
    ctx.strokeStyle = '#92400e';
    for (let py = pier.y + 12; py < pier.y + pier.h; py += 14) {
      ctx.beginPath();
      ctx.moveTo(pier.x + 4, py);
      ctx.lineTo(pier.x + pier.w - 4, py);
      ctx.stroke();
    }
  }

  // Offshore Steel Catwalks over Sea for Brunei Oil Rigs & Timor Port
  for (const seaPier of [BRUNEI_SEA_PIER, TIMOR_SEA_PIER]) {
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.fillRect(seaPier.x, seaPier.y, seaPier.w, seaPier.h);
    ctx.strokeRect(seaPier.x, seaPier.y, seaPier.w, seaPier.h);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    for (let px = seaPier.x + 24; px < seaPier.x + seaPier.w; px += 36) {
      ctx.beginPath();
      ctx.moveTo(px, seaPier.y + 4);
      ctx.lineTo(px, seaPier.y + seaPier.h - 4);
      ctx.stroke();
    }
  }

  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BẾN TÀU TITANIC (ĐẤT LIỀN)', MAINLAND_PIER.x + MAINLAND_PIER.w / 2, MAINLAND_PIER.y - 10);
  ctx.fillText('CẢNG LUÂN ĐÔN (ĐẢO ANH)', LONDON_PIER.x + LONDON_PIER.w / 2, LONDON_PIER.y + LONDON_PIER.h + 18);
  ctx.fillStyle = '#99f6e4';
  ctx.fillText('BẾN TÀU HƠI NƯỚC (ĐI ĐẢO ICELAND)', NORTH_MAINLAND_PIER.x + NORTH_MAINLAND_PIER.w / 2, NORTH_MAINLAND_PIER.y + NORTH_MAINLAND_PIER.h + 16);
  ctx.fillText('CẢNG ĐẢO ICELAND', ICELAND_PIER.x + ICELAND_PIER.w / 2, ICELAND_PIER.y - 10);
  ctx.fillStyle = '#fde047';
  ctx.fillText('GIÀN KHOAN BIỂN BRUNEI (BẬT MÁY DẦU MỎ)', BRUNEI_SEA_PIER.x + BRUNEI_SEA_PIER.w / 2, BRUNEI_SEA_PIER.y + BRUNEI_SEA_PIER.h + 18);
  ctx.fillText('BẾN TÀU QUẦN ĐẢO ĐÔNG BẮC', ISLAND_PORT_NE.x - 10, ISLAND_PORT_NE.y - 10);
  ctx.fillText('BẾN TÀU QUẦN ĐẢO ĐÔNG NAM', ISLAND_PORT_SE.x - 10, ISLAND_PORT_SE.y - 10);
  for (const islId of ISLAND_ORDER) {
    const p = ISLANDS[islId].pier;
    ctx.fillStyle = '#fde047';
    ctx.fillText(p.label, p.x + p.w / 2, p.y - 10);
  }

  // Subtle tile grid texture on terrain
  ctx.strokeStyle = 'rgba(255,255,255,0.03)';
  ctx.lineWidth = 1;
  const startX = Math.floor(camX / 120) * 120;
  const startY = Math.floor(camY / 120) * 120;
  for (let gx = startX; gx < camX + viewW + 120; gx += 120) {
    ctx.beginPath();
    ctx.moveTo(gx, Math.max(WORLD_MIN_Y, camY));
    ctx.lineTo(gx, Math.min(WORLD_HEIGHT, camY + viewH));
    ctx.stroke();
  }
  for (let gy = startY; gy < camY + viewH + 120; gy += 120) {
    ctx.beginPath();
    ctx.moveTo(Math.max(0, camX), gy);
    ctx.lineTo(Math.min(WORLD_WIDTH, camX + viewW), gy);
    ctx.stroke();
  }

  // 2. Capitalist Fortress Concrete Compound
  ctx.fillStyle = '#334155';
  ctx.fillRect(CAPITALIST_BASE_ZONE.x, CAPITALIST_BASE_ZONE.y, CAPITALIST_BASE_ZONE.w, CAPITALIST_BASE_ZONE.h);
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 4;
  ctx.strokeRect(CAPITALIST_BASE_ZONE.x, CAPITALIST_BASE_ZONE.y, CAPITALIST_BASE_ZONE.w, CAPITALIST_BASE_ZONE.h);

  // 2b. Cambodia (Pol Pot) Compound
  ctx.fillStyle = '#3b2f2f';
  ctx.fillRect(CAMBODIA_ZONE.x - 16, CAMBODIA_ZONE.y - 16, CAMBODIA_ZONE.w + 32, CAMBODIA_ZONE.h + 32);
  ctx.fillStyle = 'rgba(220, 38, 38, 0.12)';
  ctx.fillRect(CAMBODIA_ZONE.x, CAMBODIA_ZONE.y, CAMBODIA_ZONE.w, CAMBODIA_ZONE.h);
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 3;
  ctx.strokeRect(CAMBODIA_ZONE.x, CAMBODIA_ZONE.y, CAMBODIA_ZONE.w, CAMBODIA_ZONE.h);

  // 2c. Mongolian Steppe (Thảo Nguyên Mông Cổ)
  ctx.fillStyle = '#655a2c';
  ctx.fillRect(MONGOLIA_STEPPE_ZONE.x, MONGOLIA_STEPPE_ZONE.y, MONGOLIA_STEPPE_ZONE.w, MONGOLIA_STEPPE_ZONE.h);
  ctx.strokeStyle = '#c084fc';
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 8]);
  ctx.strokeRect(MONGOLIA_STEPPE_ZONE.x, MONGOLIA_STEPPE_ZONE.y, MONGOLIA_STEPPE_ZONE.w, MONGOLIA_STEPPE_ZONE.h);
  ctx.setLineDash([]);
  ctx.fillStyle = '#f3e8ff';
  ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('THẢO NGUYÊN MÔNG CỔ', MONGOLIA_STEPPE_ZONE.x + MONGOLIA_STEPPE_ZONE.w / 2, MONGOLIA_STEPPE_ZONE.y + 24);

  // 2d. Expanded ASEAN District (Khu Đông Nam Á Mở Rộng)
  ctx.fillStyle = '#1f4d36';
  ctx.fillRect(ASEAN_PLAZA_ZONE.x, ASEAN_PLAZA_ZONE.y, ASEAN_PLAZA_ZONE.w, ASEAN_PLAZA_ZONE.h);
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 3;
  ctx.strokeRect(ASEAN_PLAZA_ZONE.x, ASEAN_PLAZA_ZONE.y, ASEAN_PLAZA_ZONE.w, ASEAN_PLAZA_ZONE.h);
  ctx.fillStyle = '#a7f3d0';
  ctx.font = 'bold 15px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('UPDATE ĐÔNG NAM Á · KHU VỰC ASEAN MỞ RỘNG', ASEAN_PLAZA_ZONE.x + ASEAN_PLAZA_ZONE.w / 2, ASEAN_PLAZA_ZONE.y + 26);

  // 3. Airfield Runway
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(AIRFIELD_RUNWAY.x, AIRFIELD_RUNWAY.y, AIRFIELD_RUNWAY.w, AIRFIELD_RUNWAY.h);
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 3;
  ctx.setLineDash([24, 18]);
  ctx.beginPath();
  ctx.moveTo(AIRFIELD_RUNWAY.x + 25, AIRFIELD_RUNWAY.y + AIRFIELD_RUNWAY.h / 2);
  ctx.lineTo(AIRFIELD_RUNWAY.x + AIRFIELD_RUNWAY.w - 25, AIRFIELD_RUNWAY.y + AIRFIELD_RUNWAY.h / 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // 4. Roads & Sidewalks
  for (const r of ROADS) {
    // Sidewalk border
    ctx.fillStyle = '#64748b';
    ctx.fillRect(r.x - 10, r.y - 10, r.w + 20, r.h + 20);
    // Asphalt
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(r.x, r.y, r.w, r.h);

    // Center dashed lane markings
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.setLineDash([28, 22]);
    ctx.beginPath();
    if (r.dir === 'h') {
      ctx.moveTo(r.x, r.y + r.h / 2);
      ctx.lineTo(r.x + r.w, r.y + r.h / 2);
    } else {
      ctx.moveTo(r.x + r.w / 2, r.y);
      ctx.lineTo(r.x + r.w / 2, r.y + r.h);
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // 5. Viet Nam HQ Safe Zone Circle
  ctx.fillStyle = 'rgba(220, 38, 38, 0.16)';
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(VIET_HQ_ZONE.x, VIET_HQ_ZONE.y, VIET_HQ_ZONE.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ĐIỂM HỒI QUÂN VIỆT NAM', VIET_HQ_ZONE.x, VIET_HQ_ZONE.y + 62);

  // 6. Noel Plaza Snow Circle & Christmas Tree Base
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.arc(NOEL_PLAZA.x + 30, NOEL_PLAZA.y + 15, 115, 0, Math.PI * 2);
  ctx.fill();

  // Giant Christmas Tree
  ctx.fillStyle = '#15803d';
  ctx.strokeStyle = '#052e16';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(NOEL_PLAZA.x, NOEL_PLAZA.y - 75);
  ctx.lineTo(NOEL_PLAZA.x - 40, NOEL_PLAZA.y + 15);
  ctx.lineTo(NOEL_PLAZA.x + 40, NOEL_PLAZA.y + 15);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Star on tree
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(NOEL_PLAZA.x, NOEL_PLAZA.y - 78, 8, 0, Math.PI * 2);
  ctx.fill();

  // 7. Loot Drops on ground
  for (const loot of state.loots) {
    const bob = Math.sin(timeMs / 180 + loot.x) * 3;
    ctx.save();
    ctx.translate(loot.x, loot.y + bob);
    if (loot.type === 'cash') {
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#052e16';
      ctx.lineWidth = 1.6;
      ctx.fillRect(-11, -7, 22, 14);
      ctx.strokeRect(-11, -7, 22, 14);
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('$', 0, 1);
    }
    ctx.restore();
  }

  // 7b. Interactive 2.5D Nation Machines ("Bật Máy" for Brunei offshore & 8 other nations)
  for (const m of state.machines) {
    const pulse = 0.65 + 0.35 * Math.sin(timeMs / 210 + m.x * 0.03);
    ctx.save();
    ctx.translate(m.x, m.y);

    // Base interaction halo
    ctx.fillStyle = m.activated
      ? `rgba(34, 197, 94, ${0.22 + 0.12 * pulse})`
      : `rgba(250, 204, 21, ${0.18 + 0.14 * pulse})`;
    ctx.strokeStyle = m.activated ? '#22c55e' : m.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 4, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Machine shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(3, 12, 20, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Steel Machine Pedestal
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-16, -12, 32, 24, 5);
    ctx.fill();
    ctx.stroke();

    // Kind-specific 2.5D machinery tops
    if (m.kind === 'oil_rig') {
      // Oil Derrick & Pumping Rocker Arm
      const rock = m.activated ? Math.sin(timeMs / 180) * 0.32 : -0.2;
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-10, -10);
      ctx.lineTo(0, -32);
      ctx.lineTo(10, -10);
      ctx.stroke();
      ctx.save();
      ctx.translate(0, -24);
      ctx.rotate(rock);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-16, -3, 32, 6);
      ctx.restore();
    } else if (m.kind === 'wind_gen') {
      // Wind Turbine Mast + 3 Spinning Blades
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-3, -36, 6, 30);
      ctx.save();
      ctx.translate(0, -36);
      ctx.rotate(m.activated ? timeMs / 160 : timeMs / 1600);
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 3;
      for (let b = 0; b < 3; b++) {
        ctx.rotate((Math.PI * 2) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -16);
        ctx.stroke();
      }
      ctx.restore();
    } else if (m.kind === 'radar') {
      // Rotating Radar Dish
      ctx.save();
      ctx.translate(0, -18);
      ctx.rotate(m.activated ? timeMs / 240 : 0.4);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(0, 0, 12, -Math.PI * 0.7, Math.PI * 0.7);
      ctx.fill();
      ctx.restore();
    } else if (m.kind === 'kitchen') {
      // Steam Cooker / Wok Boiler
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.arc(0, -14, 12, 0, Math.PI * 2);
      ctx.fill();
      if (m.activated) {
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(0, -14, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (m.kind === 'temple_light') {
      // Projector Tower
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-7, -24, 14, 14);
      if (m.activated) {
        ctx.fillStyle = 'rgba(250, 204, 21, 0.38)';
        ctx.beginPath();
        ctx.arc(0, -24, 22, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Turbine / Seismic / Port Crane Machine Core
      ctx.fillStyle = m.color;
      ctx.fillRect(-10, -20, 20, 14);
      if (m.activated) {
        const spin = (timeMs / 150) % (Math.PI * 2);
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -13, 8, spin, spin + Math.PI * 1.3);
        ctx.stroke();
      }
    }

    // Power LED indicator
    ctx.fillStyle = m.activated ? '#22c55e' : '#ef4444';
    ctx.beginPath();
    ctx.arc(10, -4, 4, 0, Math.PI * 2);
    ctx.fill();

    // Label Signboard
    const statusText = m.activated ? `✓ ${m.label} (BẬT)` : `[E] ${m.label}`;
    ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
    const lblW = Math.max(94, ctx.measureText(statusText).width + 14);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(-lblW / 2, -56, lblW, 16);
    ctx.fillStyle = m.activated ? '#4ade80' : '#fef08a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(statusText, 0, -48);
    ctx.restore();
  }

  // 7c. Update Islands Interactive Spots (Treasure X, Cryo Valves, Coral Nets, Air-Drop Crates)
  for (const sp of state.islandSpots) {
    const pulse = 0.65 + 0.35 * Math.sin(timeMs / 200 + sp.x * 0.02);
    ctx.save();
    ctx.translate(sp.x, sp.y);

    ctx.fillStyle = sp.completed
      ? 'rgba(34, 197, 94, 0.2)'
      : `rgba(250, 204, 21, ${0.2 + 0.14 * pulse})`;
    ctx.strokeStyle = sp.completed ? '#22c55e' : '#facc15';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (sp.kind === 'treasure_dig') {
      if (sp.completed) {
        // Open gold treasure chest
        ctx.fillStyle = '#92400e';
        ctx.fillRect(-14, -8, 28, 18);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-12, -12, 24, 8);
      } else {
        // Red Pirate X mark on ground
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-14, -14);
        ctx.lineTo(14, 14);
        ctx.moveTo(14, -14);
        ctx.lineTo(-14, 14);
        ctx.stroke();
      }
    } else if (sp.kind === 'cryo_valve') {
      ctx.fillStyle = sp.completed ? '#38bdf8' : '#f97316';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -4, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-10, -4);
      ctx.lineTo(10, -4);
      ctx.moveTo(0, -14);
      ctx.lineTo(0, 6);
      ctx.stroke();
    } else if (sp.kind === 'coral_trash') {
      if (sp.completed) {
        ctx.fillStyle = '#fb7185';
        ctx.beginPath();
        ctx.arc(-6, -2, 7, 0, Math.PI * 2);
        ctx.arc(6, 2, 7, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#64748b';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2;
        ctx.fillRect(-13, -8, 18, 14);
        ctx.strokeRect(-13, -8, 18, 14);
        ctx.strokeStyle = '#fef08a';
        ctx.beginPath();
        ctx.moveTo(-14, -10);
        ctx.lineTo(14, 10);
        ctx.stroke();
      }
    } else if (sp.kind === 'airdrop_crate') {
      ctx.fillStyle = sp.completed ? '#15803d' : '#a16207';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.fillRect(-15, -10, 30, 22);
      ctx.strokeRect(-15, -10, 30, 22);
      if (!sp.completed) {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(0, -20, 16, Math.PI, 0);
        ctx.fill();
      }
    }

    const spText = sp.completed ? `✓ ${sp.label}` : `[E] ${sp.label}`;
    ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
    const wTag = Math.max(96, ctx.measureText(spText).width + 14);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(-wTag / 2, -46, wTag, 16);
    ctx.fillStyle = sp.completed ? '#4ade80' : '#fef08a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(spText, 0, -38);
    ctx.restore();
  }

  // 8. Destructible Props
  for (const p of state.props) {
    if (p.destroyed) continue;
    ctx.save();
    if (p.type === 'crate') {
      ctx.fillStyle = '#a16207';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 2;
      ctx.fillRect(p.x, p.y - 10, p.w, p.h + 10);
      ctx.strokeRect(p.x, p.y - 10, p.w, p.h + 10);
      ctx.fillStyle = '#ca8a04';
      ctx.fillRect(p.x, p.y - 10, p.w, p.h - 4);
    } else if (p.type === 'barrel') {
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#450a0a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y - 12, p.w, p.h + 12, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('!', p.x + p.w / 2, p.y + 8);
    } else if (p.type === 'prison_gate') {
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2.5;
      ctx.fillRect(p.x, p.y - 18, p.w, p.h + 18);
      ctx.strokeRect(p.x, p.y - 18, p.w, p.h + 18);
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('CỔNG SẮT (PHÁ ĐỂ CỨU LÀO)', p.x + p.w / 2, p.y - 24);
    } else if (p.type === 'barricade') {
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2;
      ctx.fillRect(p.x, p.y - 8, p.w, p.h + 8);
      ctx.strokeRect(p.x, p.y - 8, p.w, p.h + 8);
    } else if (p.type === 'statue') {
      ctx.fillStyle = '#94a3b8';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.fillRect(p.x, p.y - 24, p.w, p.h + 24);
      ctx.strokeRect(p.x, p.y - 24, p.w, p.h + 24);
      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 22px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('$', p.x + p.w / 2, p.y + 2);
    } else if (p.type === 'border_gate') {
      // Toll Barrier across the Cambodia Border road
      ctx.fillStyle = '#18181b';
      ctx.fillRect(p.x + 8, p.y - 16, 28, p.h + 16);
      for (let sy = p.y; sy < p.y + p.h; sy += 24) {
        ctx.fillStyle = (Math.floor(sy / 24) % 2 === 0) ? '#ef4444' : '#f8fafc';
        ctx.fillRect(p.x + 12, sy - 6, 20, 14);
      }
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.fillRect(p.x - 66, p.y - 42, 176, 24);
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('CỬA KHẨU BIÊN GIỚI · $5,000', p.x + 22, p.y - 26);
    }
    ctx.restore();
  }

  // 9. Y-Sorted Drawables: Buildings, Ground Vehicles, NPCs, Player
  type SortItem = { y: number; draw: () => void };
  const drawList: SortItem[] = [];

  for (const b of state.buildings) {
    drawList.push({
      y: b.y + b.h,
      draw: () => drawBuilding25D(ctx, b, timeMs),
    });
  }

  for (const v of state.vehicles) {
    if (v.altitude > 10) continue; // Flying vehicles render above buildings
    drawList.push({
      y: v.y + 18,
      draw: () => drawVehicle25D(ctx, v),
    });
  }

  for (const npc of state.npcs) {
    drawList.push({
      y: npc.y + npc.radius,
      draw: () => {
        if ((npc.role === 'nation_envoy' && npc.missionCountryId) || (npc.role === 'island_guide' && npc.islandId)) {
          const isCompleted =
            npc.role === 'nation_envoy' && npc.missionCountryId
              ? state.missions.nationMissions[npc.missionCountryId]?.status === 'COMPLETED'
              : npc.islandId
                ? state.missions.islands[npc.islandId]?.status === 'COMPLETED'
                : true;
          const isInProg =
            npc.role === 'nation_envoy' && npc.missionCountryId
              ? state.missions.nationMissions[npc.missionCountryId]?.status === 'IN_PROGRESS'
              : npc.islandId
                ? state.missions.islands[npc.islandId]?.status === 'IN_PROGRESS'
                : false;
          if (!isCompleted) {
            const pulse = 0.5 + 0.5 * Math.sin(timeMs / 210);
            ctx.fillStyle = isInProg
              ? `rgba(56, 189, 248, ${0.2 + 0.14 * pulse})`
              : `rgba(250, 204, 21, ${0.2 + 0.14 * pulse})`;
            ctx.strokeStyle = isInProg ? '#38bdf8' : '#facc15';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(npc.x, npc.y + 4, npc.radius + 14, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }

        const bob = Math.abs(npc.vx) + Math.abs(npc.vy) > 5 ? 1 + Math.sin(timeMs / 90) * 0.06 : 1;
        drawCountryball(ctx, {
          countryId: npc.countryId,
          x: npc.x,
          y: npc.y,
          radius: npc.radius,
          lookAngle: npc.angle,
          hat: npc.hat,
          angry: npc.state === 'chase',
          hurt: npc.hurtTimer > 0,
          sunglasses: npc.role === 'fbi' || npc.role === 'capitalist_boss',
          beard: npc.role === 'santa_canada',
          squash: bob,
        });
        if (npc.weaponId && npc.state !== 'captured') {
          drawWeaponHeld(ctx, npc.x, npc.y, npc.angle, npc.weaponId, npc.radius);
        }
        // Nameplate for important NPCs, Envoys, Island Guides, Chef, or damaged enemies
        if (
          npc.role === 'laos_brother' ||
          npc.role === 'cambodia_brother' ||
          npc.role === 'santa_canada' ||
          npc.role === 'london_commander' ||
          npc.role === 'iceland_chef' ||
          npc.role === 'nation_envoy' ||
          npc.role === 'island_guide' ||
          npc.role === 'pirate_raider' ||
          npc.role === 'island_mercenary' ||
          npc.role === 'nation_enemy' ||
          npc.role === 'capitalist_boss' ||
          npc.role === 'polpot_commander' ||
          npc.hp < npc.maxHp
        ) {
          ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
          const tagW = Math.max(108, ctx.measureText(npc.name).width + 16);
          ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
          ctx.fillRect(npc.x - tagW / 2, npc.y - npc.radius - 26, tagW, 15);
          ctx.fillStyle =
            npc.role === 'laos_brother' ||
            npc.role === 'cambodia_brother' ||
            npc.role === 'london_commander' ||
            npc.role === 'iceland_chef' ||
            npc.role === 'nation_envoy' ||
            npc.role === 'island_guide'
              ? '#facc15'
              : npc.role === 'nation_enemy' || npc.role === 'pirate_raider' || npc.role === 'island_mercenary'
                ? '#fca5a5'
                : '#f8fafc';
          ctx.textAlign = 'center';
          ctx.fillText(npc.name, npc.x, npc.y - npc.radius - 15);

          if (npc.hp < npc.maxHp && npc.hp < 5000) {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(npc.x - 24, npc.y - npc.radius - 9, 48, 5);
            ctx.fillStyle =
              npc.role === 'laos_brother' || npc.role === 'cambodia_brother' ? '#22c55e' : '#ef4444';
            ctx.fillRect(npc.x - 24, npc.y - npc.radius - 9, 48 * Math.max(0, npc.hp / npc.maxHp), 5);
          }
        }
      },
    });
  }

  // Player (when on foot)
  if (!state.player.inVehicleId) {
    drawList.push({
      y: state.player.y + state.player.radius,
      draw: () => {
        const squash = 1 + Math.sin(state.player.walkPhase) * 0.06;
        drawCountryball(ctx, {
          countryId: state.player.countryId,
          x: state.player.x,
          y: state.player.y,
          radius: state.player.radius,
          lookAngle: state.player.angle,
          hat: state.player.hat,
          hurt: state.player.hurtTimer > 0,
          squash,
        });
        drawWeaponHeld(ctx, state.player.x, state.player.y, state.player.angle, state.player.weaponId, state.player.radius);
      },
    });
  }

  drawList.sort((a, b) => a.y - b.y);
  for (const item of drawList) item.draw();

  // 10. Flying Player Aircraft (above buildings)
  for (const v of state.vehicles) {
    if (v.altitude > 10) {
      drawVehicle25D(ctx, v);
    }
  }

  // 11. B-52 Bombers in the sky
  for (const b of state.b52s) {
    drawB52(ctx, b, timeMs);
  }

  // 12. Projectiles
  for (const proj of state.projectiles) {
    ctx.save();
    ctx.fillStyle = proj.color;
    ctx.beginPath();
    ctx.arc(proj.x, proj.y, proj.radius, 0, Math.PI * 2);
    ctx.fill();
    if (proj.isExplosive) {
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  }

  // 13. Particles
  for (const pt of state.particles) {
    ctx.save();
    ctx.globalAlpha = pt.alpha;
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y - pt.z, pt.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 14b. German Artillery Blitz Strikes & Volcano Magma Bombs
  for (const bs of state.blitzStrikes) {
    const prog = Math.max(0, 1 - bs.timer / bs.maxTimer);
    const isMagma = bs.kind === 'magma';
    ctx.save();
    ctx.fillStyle = isMagma
      ? `rgba(249, 115, 22, ${0.18 + prog * 0.28})`
      : `rgba(220, 38, 38, ${0.15 + prog * 0.28})`;
    ctx.strokeStyle = isMagma ? '#f97316' : '#ef4444';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(bs.x, bs.y, bs.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bs.x, bs.y, bs.radius * (1 - prog), 0, Math.PI * 2);
    ctx.stroke();

    const bombZ = (bs.timer / bs.maxTimer) * 260;
    ctx.fillStyle = isMagma ? '#ea580c' : '#1e293b';
    ctx.beginPath();
    if (isMagma) {
      ctx.arc(bs.x, bs.y - bombZ, 9, 0, Math.PI * 2);
    } else {
      ctx.ellipse(bs.x, bs.y - bombZ, 6, 12, 0, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.restore();
  }

  // 15. Floating Texts
  for (const ft of state.floatingTexts) {
    const alpha = Math.max(0, ft.life / ft.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 3;
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }

  ctx.restore();
}

export function renderMinimap(ctx: CanvasRenderingContext2D, state: RenderState, size: number) {
  ctx.clearRect(0, 0, size, size);
  const totalH = WORLD_HEIGHT - WORLD_MIN_Y;
  const sx = size / WORLD_WIDTH;
  const sy = size / totalH;
  const mapY = (y: number) => (y - WORLD_MIN_Y) * sy;

  // Oceans Backdrop + Landmasses
  ctx.fillStyle = '#0369a1';
  ctx.fillRect(0, 0, size, size);
  // Iceland Island (North)
  ctx.fillStyle = '#115e59';
  ctx.fillRect(ICELAND_ISLAND.x * sx, mapY(ICELAND_ISLAND.y), ICELAND_ISLAND.w * sx, ICELAND_ISLAND.h * sy);
  // Mainland base + Steppe + ASEAN + Cambodia + Airfield
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, mapY(0), MAINLAND_WIDTH * sx, MAINLAND_HEIGHT * sy);
  ctx.fillStyle = 'rgba(168, 85, 247, 0.2)';
  ctx.fillRect(
    MONGOLIA_STEPPE_ZONE.x * sx,
    mapY(MONGOLIA_STEPPE_ZONE.y),
    MONGOLIA_STEPPE_ZONE.w * sx,
    MONGOLIA_STEPPE_ZONE.h * sy
  );
  ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
  ctx.fillRect(
    ASEAN_PLAZA_ZONE.x * sx,
    mapY(ASEAN_PLAZA_ZONE.y),
    ASEAN_PLAZA_ZONE.w * sx,
    ASEAN_PLAZA_ZONE.h * sy
  );
  // Brunei & Timor Offshore Sea Piers
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(BRUNEI_SEA_PIER.x * sx, mapY(BRUNEI_SEA_PIER.y), BRUNEI_SEA_PIER.w * sx, Math.max(2, BRUNEI_SEA_PIER.h * sy));
  ctx.fillRect(TIMOR_SEA_PIER.x * sx, mapY(TIMOR_SEA_PIER.y), TIMOR_SEA_PIER.w * sx, Math.max(2, TIMOR_SEA_PIER.h * sy));
  // London Island (South)
  ctx.fillStyle = '#365314';
  ctx.fillRect(LONDON_ISLAND.x * sx, mapY(LONDON_ISLAND.y), LONDON_ISLAND.w * sx, LONDON_ISLAND.h * sy);

  // Update Islands (5 Large & Small Archipelago Islands)
  for (const islId of ISLAND_ORDER) {
    const def = ISLANDS[islId];
    ctx.fillStyle = def.terrainColor;
    ctx.fillRect(def.bounds.x * sx, mapY(def.bounds.y), Math.max(4, def.bounds.w * sx), Math.max(4, def.bounds.h * sy));
  }

  // Roads
  ctx.fillStyle = '#475569';
  for (const r of ROADS) {
    ctx.fillRect(r.x * sx, mapY(r.y), r.w * sx, Math.max(2, r.h * sy));
  }

  // Capitalist base
  ctx.fillStyle = 'rgba(16, 185, 129, 0.35)';
  ctx.fillRect(
    CAPITALIST_BASE_ZONE.x * sx,
    mapY(CAPITALIST_BASE_ZONE.y),
    CAPITALIST_BASE_ZONE.w * sx,
    CAPITALIST_BASE_ZONE.h * sy
  );

  // Airfield
  ctx.fillStyle = '#64748b';
  ctx.fillRect(AIRFIELD_RUNWAY.x * sx, mapY(AIRFIELD_RUNWAY.y), AIRFIELD_RUNWAY.w * sx, AIRFIELD_RUNWAY.h * sy);

  // Cambodia Zone on minimap
  ctx.fillStyle = 'rgba(220, 38, 38, 0.28)';
  ctx.fillRect(CAMBODIA_ZONE.x * sx, mapY(CAMBODIA_ZONE.y), CAMBODIA_ZONE.w * sx, CAMBODIA_ZONE.h * sy);

  // Buildings
  for (const b of state.buildings) {
    if (b.type === 'shop') {
      ctx.fillStyle = '#facc15';
    } else if (b.type === 'sports') {
      ctx.fillStyle = '#34d399';
    } else if (b.type === 'bunker') {
      ctx.fillStyle = '#f59e0b';
    } else if (b.type === 'hotdog_bakery') {
      ctx.fillStyle = '#fb923c';
    } else if (b.type === 'iceland_landmark') {
      ctx.fillStyle = '#2dd4bf';
    } else if (b.type === 'island_landmark') {
      ctx.fillStyle = b.trimColor ?? '#fbbf24';
    } else if (b.type === 'london_landmark') {
      ctx.fillStyle = '#38bdf8';
    } else if (b.type === 'asean_landmark') {
      ctx.fillStyle = '#2dd4bf';
    } else if (b.type === 'mongol_camp') {
      ctx.fillStyle = '#c084fc';
    } else if (b.isNoelHouse) {
      ctx.fillStyle = b.noelDelivered ? '#22c55e' : '#ef4444';
    } else if (b.type === 'hq') {
      ctx.fillStyle = '#dc2626';
    } else {
      ctx.fillStyle = '#94a3b8';
    }
    ctx.fillRect(b.x * sx, mapY(b.y), Math.max(3, b.w * sx), Math.max(3, b.h * sy));
  }

  // Nation Machines & Island Spots on minimap
  for (const m of state.machines) {
    ctx.fillStyle = m.activated ? '#22c55e' : '#f97316';
    ctx.beginPath();
    ctx.arc(m.x * sx, mapY(m.y), 2.1, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const sp of state.islandSpots) {
    ctx.fillStyle = sp.completed ? '#22c55e' : '#fbbf24';
    ctx.beginPath();
    ctx.arc(sp.x * sx, mapY(sp.y), 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ships (Titanic, Steamship, Speedboats)
  for (const v of state.vehicles) {
    if (v.type === 'titanic' || v.type === 'steamship' || v.type === 'speedboat') {
      ctx.fillStyle = v.type === 'steamship' ? '#5eead4' : v.type === 'speedboat' ? '#f59e0b' : '#fef08a';
      ctx.fillRect(v.x * sx - 3, mapY(v.y) - 2, 6, 4);
    }
  }

  // B-52s
  for (const b of state.b52s) {
    if (b.destroyed) continue;
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.arc(b.x * sx, mapY(b.y), 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Police / SWAT / FBI / Heroes / Envoys / Island Guides
  for (const n of state.npcs) {
    if (
      n.role === 'police' ||
      n.role === 'swat' ||
      n.role === 'fbi' ||
      n.role === 'german_raider' ||
      n.role === 'nation_enemy' ||
      n.role === 'pirate_raider' ||
      n.role === 'island_mercenary'
    ) {
      ctx.fillStyle =
        n.role === 'nation_enemy' || n.role === 'pirate_raider' || n.role === 'island_mercenary'
          ? '#f87171'
          : '#38bdf8';
      ctx.fillRect(n.x * sx - 1.5, mapY(n.y) - 1.5, 3, 3);
    } else if (
      n.role === 'laos_brother' ||
      n.role === 'cambodia_brother' ||
      n.role === 'london_commander' ||
      n.role === 'iceland_chef' ||
      n.role === 'island_guide'
    ) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(n.x * sx, mapY(n.y), 3.1, 0, Math.PI * 2);
      ctx.fill();
    } else if (n.role === 'nation_envoy' && n.missionCountryId) {
      const mState = state.missions.nationMissions[n.missionCountryId];
      if (mState?.status !== 'COMPLETED') {
        ctx.fillStyle = mState?.status === 'IN_PROGRESS' ? '#38bdf8' : '#facc15';
        ctx.beginPath();
        ctx.arc(n.x * sx, mapY(n.y), 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (n.role === 'santa_canada') {
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(n.x * sx, mapY(n.y), 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Player dot
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(state.player.x * sx, mapY(state.player.y), 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}
