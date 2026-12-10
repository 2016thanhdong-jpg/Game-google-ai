import React, { useEffect, useRef, useState } from 'react';
import { Award, Shield, Swords, Trophy, X, Zap } from 'lucide-react';
import { getCountryName } from '../data/countries';
import { HatId, SportsGameType } from '../types/game';
import { soundFX } from '../utils/sound';
import { CountryballPreview } from './CountryballPreview';

interface Props {
  sport: SportsGameType | null;
  playerCountryId: string;
  playerHat: HatId;
  cash: number;
  onEarnCash: (amount: number, reason: string) => void;
  onSwitchSport: (sport: SportsGameType) => void;
  onClose: () => void;
}

const SOCCER_ZONES = [
  { id: 0, label: 'Góc Trái Trên', x: 20, y: 24 },
  { id: 1, label: 'Giữa Khung Thành', x: 50, y: 24 },
  { id: 2, label: 'Góc Phải Trên', x: 80, y: 24 },
  { id: 3, label: 'Góc Trái Thấp', x: 22, y: 72 },
  { id: 4, label: 'Góc Phải Thấp', x: 78, y: 72 },
];

const SOCCER_KEEPERS = ['brazil', 'germany', 'uk', 'france', 'japan'];

const BOXING_OPPONENTS = [
  { id: 'thailand', name: 'Võ Sĩ Thái Lan', hp: 100, reward: 900, speedMs: 1600 },
  { id: 'uk', name: 'Nhà Vô Địch Anh', hp: 135, reward: 1300, speedMs: 1350 },
  { id: 'usa', name: 'Siêu Sao Mỹ', hp: 170, reward: 1800, speedMs: 1150 },
];

export const SportsModal: React.FC<Props> = ({
  sport,
  playerCountryId,
  playerHat,
  cash,
  onEarnCash,
  onSwitchSport,
  onClose,
}) => {
  // --- SOCCER STATE ---
  const [keeperIdx, setKeeperIdx] = useState(0);
  const [shotCount, setShotCount] = useState(0);
  const [goals, setGoals] = useState(0);
  const [ballPos, setBallPos] = useState<{ x: number; y: number }>({ x: 50, y: 92 });
  const [keeperPos, setKeeperPos] = useState<{ x: number; y: number }>({ x: 50, y: 55 });
  const [soccerMsg, setSoccerMsg] = useState('Chọn góc sút để ghi bàn! Mỗi bàn +$350, thắng loạt 5 lượt +$850!');
  const [soccerLocked, setSoccerLocked] = useState(false);

  // --- BOXING STATE ---
  const [boxerTier, setBoxerTier] = useState(0);
  const [myHp, setMyHp] = useState(100);
  const [oppHp, setOppHp] = useState(100);
  const [oppTelegraph, setOppTelegraph] = useState(false);
  const [isDodging, setIsDodging] = useState(false);
  const [playerPunching, setPlayerPunching] = useState<'none' | 'jab' | 'hook'>('none');
  const [oppPunching, setOppPunching] = useState(false);
  const [counterWindow, setCounterWindow] = useState(false);
  const [boxMsg, setBoxMsg] = useState('Nhấn Đấm hoặc Né đúng lúc đối thủ chuẩn bị tung đòn!');
  const [boxResult, setBoxResult] = useState<'fighting' | 'won' | 'lost'>('fighting');

  const dodgingRef = useRef(false);
  dodgingRef.current = isDodging;
  const boxResultRef = useRef(boxResult);
  boxResultRef.current = boxResult;

  // Reset boxing round when tier changes or modal opens
  const startBoxingRound = (tier: number) => {
    const opp = BOXING_OPPONENTS[tier] ?? BOXING_OPPONENTS[0];
    setBoxerTier(tier);
    setMyHp(100);
    setOppHp(opp.hp);
    setOppTelegraph(false);
    setIsDodging(false);
    setCounterWindow(false);
    setOppPunching(false);
    setPlayerPunching('none');
    setBoxResult('fighting');
    setBoxMsg(`Đấu với ${opp.name} — Thắng nhận $${opp.reward.toLocaleString()}!`);
  };

  useEffect(() => {
    if (sport !== 'boxing' || boxResult !== 'fighting') return;
    const opp = BOXING_OPPONENTS[boxerTier] ?? BOXING_OPPONENTS[0];

    const interval = setInterval(() => {
      if (boxResultRef.current !== 'fighting') return;
      setOppTelegraph(true);
      setBoxMsg('Cảnh giác! Đối thủ chuẩn bị tung đòn — Bấm NÉ ngay!');

      setTimeout(() => {
        if (boxResultRef.current !== 'fighting') return;
        setOppTelegraph(false);
        setOppPunching(true);

        if (dodgingRef.current) {
          soundFX.playShoot('melee');
          setCounterWindow(true);
          setBoxMsg('Né tuyệt vời! Bấm ĐẤM MẠNH để phản công x2 sát thương!');
          setTimeout(() => setCounterWindow(false), 950);
        } else {
          soundFX.playExplosion();
          setMyHp((prev) => {
            const next = Math.max(0, prev - 22);
            if (next <= 0) {
              setBoxResult('lost');
              setBoxMsg('Bạn bị hạ đo ván! Bấm Đấu Lại để thử sức nhé.');
            } else {
              setBoxMsg('Trúng đòn (-22 HP)! Chú ý bấm NÉ khi thấy cảnh báo.');
            }
            return next;
          });
        }
        setTimeout(() => setOppPunching(false), 260);
      }, 620);
    }, opp.speedMs);

    return () => clearInterval(interval);
  }, [sport, boxerTier, boxResult]);

  if (!sport) return null;

  // --- SOCCER HANDLER ---
  const handleShoot = (zoneId: number) => {
    if (soccerLocked) return;
    setSoccerLocked(true);

    const target = SOCCER_ZONES[zoneId];
    const diveIdx = Math.floor(Math.random() * SOCCER_ZONES.length);
    const diveZone = SOCCER_ZONES[diveIdx];

    setBallPos({ x: target.x, y: target.y });
    setKeeperPos({ x: diveZone.x, y: diveZone.y + 8 });

    const isSaved = diveIdx === zoneId && Math.random() < 0.72;
    const nextShot = shotCount + 1;

    setTimeout(() => {
      if (isSaved) {
        soundFX.playShoot('melee');
        setSoccerMsg('Thủ môn cản phá được rồi! Thử góc khác nhé.');
      } else {
        soundFX.playCash();
        const nextGoals = goals + 1;
        setGoals(nextGoals);
        onEarnCash(350, 'Ghi bàn Penalty');
        setSoccerMsg(`VÀOOO! +$350 (${nextGoals} bàn sau ${nextShot}/5 lượt)`);
      }

      if (nextShot >= 5) {
        const finalGoals = isSaved ? goals : goals + 1;
        setTimeout(() => {
          if (finalGoals >= 3) {
            soundFX.playFanfare();
            onEarnCash(850, 'Thắng loạt Penalty');
            setSoccerMsg(`THẮNG LOẠT SÚT (${finalGoals}/5 bàn)! Thưởng thêm +$850!`);
          } else {
            setSoccerMsg(`Hết 5 lượt (${finalGoals}/5 bàn). Cần >= 3 bàn để nhận thưởng thắng $850!`);
          }
          setShotCount(0);
          setGoals(0);
          setKeeperIdx((k) => (k + 1) % SOCCER_KEEPERS.length);
          setBallPos({ x: 50, y: 92 });
          setKeeperPos({ x: 50, y: 55 });
          setSoccerLocked(false);
        }, 900);
      } else {
        setShotCount(nextShot);
        setTimeout(() => {
          setBallPos({ x: 50, y: 92 });
          setKeeperPos({ x: 50, y: 55 });
          setSoccerLocked(false);
        }, 650);
      }
    }, 320);
  };

  // --- BOXING HANDLERS ---
  const handleDodge = () => {
    if (boxResult !== 'fighting' || isDodging) return;
    setIsDodging(true);
    setTimeout(() => setIsDodging(false), 580);
  };

  const handlePunch = (type: 'jab' | 'hook') => {
    if (boxResult !== 'fighting' || playerPunching !== 'none') return;
    setPlayerPunching(type);
    soundFX.playShoot(type === 'hook' ? 'rpg' : 'melee');

    const opp = BOXING_OPPONENTS[boxerTier] ?? BOXING_OPPONENTS[0];
    let dmg = type === 'jab' ? 14 : 24;
    if (counterWindow) {
      dmg *= 2;
      setCounterWindow(false);
    }

    setOppHp((prev) => {
      const next = Math.max(0, prev - dmg);
      if (next <= 0) {
        setBoxResult('won');
        soundFX.playFanfare();
        onEarnCash(opp.reward, `Thắng Quyền Anh (${opp.name})`);
        setBoxMsg(`KNOCKOUT! Bạn hạ gục ${opp.name} và nhận +$${opp.reward.toLocaleString()}!`);
      } else {
        setBoxMsg(`Trúng đòn -${dmg} HP vào ${opp.name}!`);
      }
      return next;
    });

    setTimeout(() => setPlayerPunching('none'), type === 'jab' ? 200 : 320);
  };

  const keeperCountry = SOCCER_KEEPERS[keeperIdx];
  const currentOpp = BOXING_OPPONENTS[boxerTier] ?? BOXING_OPPONENTS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header + Sport Switch Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-slate-950/85 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onSwitchSport('soccer')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                sport === 'soccer'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Bóng Đá Penalty
            </button>
            <button
              onClick={() => {
                onSwitchSport('boxing');
                startBoxingRound(boxerTier);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                sport === 'boxing'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Quyền Anh Countryballs
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-num text-sm font-bold text-emerald-400">
              ${cash.toLocaleString()}
            </span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* SOCCER MINI-GAME */}
        {sport === 'soccer' && (
          <div className="p-5 overflow-y-auto space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <div>
                <span className="font-bold text-white">{getCountryName(playerCountryId)}</span> vs Thủ môn{' '}
                <span className="font-bold text-amber-400">{getCountryName(keeperCountry)}</span>
              </div>
              <div className="font-mono-num font-bold text-emerald-400">
                Lượt: {shotCount}/5 · Bàn thắng: {goals}
              </div>
            </div>

            {/* 2.5D Goal Pitch Box */}
            <div className="relative h-64 rounded-xl bg-gradient-to-b from-slate-800 via-emerald-900 to-emerald-800 border border-slate-700 overflow-hidden select-none">
              {/* Goal Frame */}
              <div className="absolute inset-x-[12%] top-5 bottom-[24%] border-4 border-white/90 border-b-0 rounded-t-md bg-slate-950/35">
                {/* Net Grid */}
                <div
                  className="w-full h-full opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
              </div>

              {/* Target Clickable Zones inside Goal */}
              {SOCCER_ZONES.map((z) => (
                <button
                  key={z.id}
                  disabled={soccerLocked}
                  onClick={() => handleShoot(z.id)}
                  style={{ left: `${z.x}%`, top: `${z.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2 border-dashed border-amber-300/75 bg-amber-400/15 hover:bg-amber-400/35 hover:scale-110 transition-all flex items-center justify-center text-[10px] font-bold text-amber-200 cursor-pointer"
                  title={z.label}
                >
                  Sút
                </button>
              ))}

              {/* Goalkeeper Countryball */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 pointer-events-none"
                style={{ left: `${keeperPos.x}%`, top: `${keeperPos.y}%` }}
              >
                <CountryballPreview countryId={keeperCountry} size={54} />
              </div>

              {/* Football */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-2 border-slate-900 shadow-lg transition-all duration-300 pointer-events-none flex items-center justify-center text-[10px]"
                style={{ left: `${ballPos.x}%`, top: `${ballPos.y}%` }}
              >
                ⚽
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center text-xs font-semibold text-amber-300">
              {soccerMsg}
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {SOCCER_ZONES.map((z) => (
                <button
                  key={z.id}
                  disabled={soccerLocked}
                  onClick={() => handleShoot(z.id)}
                  className="px-2.5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white font-bold text-xs transition-colors"
                >
                  {z.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* BOXING MINI-GAME */}
        {sport === 'boxing' && (
          <div className="p-5 overflow-y-auto space-y-4">
            {/* Opponent Tier Selector */}
            <div className="flex flex-wrap items-center gap-2">
              {BOXING_OPPONENTS.map((opp, idx) => (
                <button
                  key={opp.id}
                  onClick={() => startBoxingRound(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    boxerTier === idx
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {opp.name} (+${opp.reward.toLocaleString()})
                </button>
              ))}
            </div>

            {/* HP Bars */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-xl bg-slate-950/75 border border-slate-800">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-white">{getCountryName(playerCountryId)}</span>
                  <span className="font-mono-num text-emerald-400">{myHp}/100</span>
                </div>
                <div className="h-2.5 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full bg-emerald-500 transition-all" style={{ width: `${myHp}%` }} />
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/75 border border-slate-800">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-rose-300">{currentOpp.name}</span>
                  <span className="font-mono-num text-rose-400">
                    {oppHp}/{currentOpp.hp}
                  </span>
                </div>
                <div className="h-2.5 bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="h-full bg-rose-500 transition-all"
                    style={{ width: `${(oppHp / currentOpp.hp) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Boxing Ring Arena */}
            <div className="relative h-52 rounded-xl bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-amber-500/60 flex items-center justify-around px-8 overflow-hidden">
              {/* Ring ropes */}
              <div className="absolute inset-x-0 top-10 h-1 bg-red-600/70" />
              <div className="absolute inset-x-0 top-20 h-1 bg-white/60" />
              <div className="absolute inset-x-0 top-30 h-1 bg-blue-600/70" />

              {/* Player Boxer */}
              <div
                className={`relative z-10 transition-transform duration-150 ${
                  isDodging
                    ? '-translate-x-8 -rotate-12 opacity-75'
                    : playerPunching === 'hook'
                      ? 'translate-x-12 scale-110'
                      : playerPunching === 'jab'
                        ? 'translate-x-7'
                        : ''
                }`}
              >
                <CountryballPreview countryId={playerCountryId} hat={playerHat} size={86} />
                <div className="absolute -right-2 top-9 w-6 h-6 rounded-full bg-red-600 border-2 border-white shadow" />
              </div>

              {/* Telegraph Flash */}
              {oppTelegraph && (
                <div className="z-20 px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-extrabold text-xs animate-bounce flex items-center gap-1">
                  <Zap className="w-4 h-4" />
                  ĐỐI THỦ RA ĐÒN! NÉ!
                </div>
              )}

              {/* Opponent Boxer */}
              <div
                className={`relative z-10 transition-transform duration-150 ${
                  oppPunching ? '-translate-x-12 scale-110' : oppTelegraph ? 'scale-105' : ''
                }`}
              >
                <CountryballPreview countryId={currentOpp.id} size={86} />
                <div className="absolute -left-2 top-9 w-6 h-6 rounded-full bg-blue-600 border-2 border-white shadow" />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center text-xs font-semibold text-amber-300">
              {boxMsg}
            </div>

            {boxResult === 'fighting' ? (
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={handleDodge}
                  className="py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                  <Shield className="w-4 h-4" />
                  NÉ ĐÒN
                </button>
                <button
                  onClick={() => handlePunch('jab')}
                  className="py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                  <Swords className="w-4 h-4" />
                  ĐẤM NHANH
                </button>
                <button
                  onClick={() => handlePunch('hook')}
                  className={`py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform ${
                    counterWindow
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 animate-pulse'
                      : 'bg-rose-600 hover:bg-rose-500 text-white'
                  }`}
                >
                  <Award className="w-4 h-4" />
                  {counterWindow ? 'PHẢN ĐÒN x2!' : 'ĐẤM MẠNH'}
                </button>
              </div>
            ) : (
              <button
                onClick={() => startBoxingRound(boxerTier)}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2"
              >
                <Trophy className="w-4 h-4" />
                Đấu Trận Mới (+${currentOpp.reward.toLocaleString()})
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
