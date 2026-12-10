import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Flame, RotateCcw, Sparkles, UtensilsCrossed, X } from 'lucide-react';
import { HatId } from '../types/game';
import { soundFX } from '../utils/sound';
import { CountryballPreview } from './CountryballPreview';

interface Props {
  isOpen: boolean;
  perfectHotdogs: number;
  hotdogTarget: number;
  playerCountryId: string;
  playerHat: HatId;
  onCraftPerfectHotdog: () => void;
  onClose: () => void;
}

const TOPPINGS = [
  { id: 'bun', label: '1. Bánh Mì Nướng Giòn', color: '#f59e0b' },
  { id: 'onion', label: '2. Hành Phi & Bắp Cải', color: '#84cc16' },
  { id: 'sausage', label: '3. Xúc Xích Cừu Vàng', color: '#dc2626' },
  { id: 'sauce', label: '4. Sốt Mật Ong & Remoulade', color: '#facc15' },
] as const;

export const HotdogBakeryModal: React.FC<Props> = ({
  isOpen,
  perfectHotdogs,
  hotdogTarget,
  playerCountryId,
  playerHat,
  onCraftPerfectHotdog,
  onClose,
}) => {
  const [phase, setPhase] = useState<'GRILL' | 'TOPPING' | 'DONE_ONE'>('GRILL');
  const [needlePos, setNeedlePos] = useState(50);
  const [grillFeedback, setGrillFeedback] = useState<string | null>(null);
  const [toppingStep, setToppingStep] = useState(0);
  const needleRef = useRef(50);
  const dirRef = useRef(1);

  const allCompleted = perfectHotdogs >= hotdogTarget;

  // Reset mini-round state whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setPhase('GRILL');
      setToppingStep(0);
      setGrillFeedback(null);
      needleRef.current = 20;
      dirRef.current = 1;
    }
  }, [isOpen]);

  // Smooth RAF needle animation during GRILL phase
  useEffect(() => {
    if (!isOpen || allCompleted || phase !== 'GRILL') return;
    let last = performance.now();
    let raf = 0;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // Slightly faster per hotdog crafted, still very approachable
      const speed = 105 + perfectHotdogs * 14;
      let next = needleRef.current + dirRef.current * speed * dt;
      if (next >= 98) {
        next = 98;
        dirRef.current = -1;
      } else if (next <= 2) {
        next = 2;
        dirRef.current = 1;
      }
      needleRef.current = next;
      setNeedlePos(next);
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isOpen, allCompleted, phase, perfectHotdogs]);

  const handleStopGrill = () => {
    if (phase !== 'GRILL' || allCompleted) return;
    const pos = needleRef.current;
    if (pos >= 30 && pos <= 70) {
      soundFX.playCash();
      setGrillFeedback('Chín vàng hoàn hảo! Phủ 4 lớp topping theo thứ tự bên dưới.');
      setToppingStep(0);
      setPhase('TOPPING');
    } else {
      soundFX.playShoot('melee');
      setGrillFeedback(
        pos < 30 ? 'Xúc xích còn tái quá — canh kim vào vùng xanh nhé!' : 'Lửa hơi quá tay — nhấn Dừng Lửa vào vùng xanh nhé!'
      );
    }
  };

  const handleTapTopping = (idx: number) => {
    if (phase !== 'TOPPING' || allCompleted) return;
    if (idx !== toppingStep) {
      soundFX.playShoot('melee');
      setGrillFeedback(`Hãy chọn đúng bước tiếp theo: ${TOPPINGS[toppingStep].label}!`);
      return;
    }
    soundFX.playCash();
    const nextStep = toppingStep + 1;
    setToppingStep(nextStep);
    setGrillFeedback(null);

    if (nextStep >= TOPPINGS.length) {
      setPhase('DONE_ONE');
      onCraftPerfectHotdog();
    }
  };

  const handleNextHotdog = () => {
    setPhase('GRILL');
    setToppingStep(0);
    setGrillFeedback(null);
    needleRef.current = 15;
    dirRef.current = 1;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/82 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-amber-500/45 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <CountryballPreview countryId={playerCountryId} hat={playerHat} size={42} />
              <CountryballPreview countryId="iceland" hat="chef_hat" size={44} />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-amber-300 flex items-center gap-2">
                <UtensilsCrossed className="w-5 h-5 text-orange-400" />
                Tiệm Bánh Hotdog Đảo Iceland
              </h2>
              <p className="text-xs text-slate-400">
                Làm {hotdogTarget} chiếc Hotdog Hoàn Hảo nhất · Thưởng +$12,000 &amp; Mũ Đầu Bếp
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Slots */}
        <div className="px-6 py-3 bg-slate-950/50 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="text-xs font-bold text-slate-200">
            Tiến độ: <span className="font-mono-num text-amber-400">{perfectHotdogs}/{hotdogTarget}</span> chiếc hoàn hảo
          </div>
          <div className="flex items-center gap-2">
            {Array.from({ length: hotdogTarget }).map((_, i) => {
              const filled = i < perfectHotdogs;
              return (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-lg border flex items-center justify-center text-xs font-bold transition-colors ${
                    filled
                      ? 'bg-emerald-600/30 border-emerald-400 text-emerald-300'
                      : 'bg-slate-800 border-slate-700 text-slate-500'
                  }`}
                >
                  {filled ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                </div>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {allCompleted ? (
            <div className="text-center py-4 space-y-4">
              <div className="flex items-center justify-center gap-4">
                <CountryballPreview countryId={playerCountryId} hat="chef_hat" size={82} />
                <CountryballPreview countryId="iceland" hat="chef_hat" size={72} />
              </div>
              <div className="text-2xl font-extrabold text-emerald-400">
                TUYỆT ĐỈNH ĐẦU BẾP HOTDOG ICELAND!
              </div>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Bạn đã hoàn thành cả 5 chiếc Hotdog Bæjarins Hoàn Hảo nhất trên Đảo Bí Ẩn Iceland!
                Phần thưởng: <strong className="text-emerald-400 font-mono-num">+$12,000</strong> &amp;{' '}
                <strong className="text-amber-300">Mũ Đầu Bếp Hotdog</strong>.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Quay Lại Đảo Iceland
              </button>
            </div>
          ) : (
            <>
              {/* Live SVG Hotdog Assembly Preview */}
              <div className="bg-slate-950/75 border border-slate-800 rounded-xl p-4 flex flex-col items-center">
                <svg viewBox="0 0 280 110" className="w-full max-w-[280px] h-28">
                  {/* Plate */}
                  <ellipse cx="140" cy="86" rx="116" ry="18" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
                  {/* Back Bun */}
                  {(phase !== 'GRILL' || toppingStep >= 1) && (
                    <rect x="46" y="42" width="188" height="36" rx="18" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
                  )}
                  {/* Crispy Onions & Relish */}
                  {toppingStep >= 2 && (
                    <g>
                      <circle cx="84" cy="56" r="6" fill="#84cc16" />
                      <circle cx="114" cy="54" r="7" fill="#a3e635" />
                      <circle cx="145" cy="56" r="6" fill="#84cc16" />
                      <circle cx="176" cy="54" r="7" fill="#a3e635" />
                      <circle cx="202" cy="56" r="6" fill="#84cc16" />
                    </g>
                  )}
                  {/* Grilled Icelandic Sausage */}
                  {(phase === 'GRILL' || toppingStep >= 3) && (
                    <g>
                      <rect
                        x="32"
                        y={phase === 'GRILL' ? 46 : 45}
                        width="216"
                        height="22"
                        rx="11"
                        fill={phase === 'GRILL' ? '#ef4444' : '#b91c1c'}
                        stroke="#7f1d1d"
                        strokeWidth="2.5"
                      />
                      {/* Grill sear marks */}
                      <line x1="70" y1="47" x2="78" y2="65" stroke="#450a0a" strokeWidth="2.5" />
                      <line x1="115" y1="47" x2="123" y2="65" stroke="#450a0a" strokeWidth="2.5" />
                      <line x1="160" y1="47" x2="168" y2="65" stroke="#450a0a" strokeWidth="2.5" />
                      <line x1="205" y1="47" x2="213" y2="65" stroke="#450a0a" strokeWidth="2.5" />
                    </g>
                  )}
                  {/* Front Bun Rim */}
                  {(phase !== 'GRILL' || toppingStep >= 1) && (
                    <path d="M52,62 Q140,76 228,62 L228,74 Q140,86 52,74 Z" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
                  )}
                  {/* Mustard + Remoulade Sauce Zigzag */}
                  {toppingStep >= 4 && (
                    <g fill="none" strokeLinecap="round">
                      <path
                        d="M52,54 Q70,44 88,54 T124,54 T160,54 T196,54 T228,54"
                        stroke="#facc15"
                        strokeWidth="4.5"
                      />
                      <path
                        d="M58,58 Q76,66 94,58 T130,58 T166,58 T202,58 T224,58"
                        stroke="#fef9c3"
                        strokeWidth="3"
                      />
                    </g>
                  )}
                </svg>
                <div className="text-xs font-semibold text-slate-300 mt-1">
                  {phase === 'GRILL'
                    ? `Đang nướng xúc xích chiếc #${perfectHotdogs + 1}`
                    : phase === 'TOPPING'
                      ? `Đang hoàn thiện chiếc #${perfectHotdogs + 1} (${toppingStep}/4 nguyên liệu)`
                      : `Chiếc Hotdog #${perfectHotdogs} đã ra lò hoàn hảo! (+$450)`}
                </div>
              </div>

              {/* Phase Controls */}
              {phase === 'GRILL' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                    <span className="flex items-center gap-1.5 text-orange-400">
                      <Flame className="w-4 h-4" />
                      Bước 1: Canh nhiệt độ nướng vào vùng xanh
                    </span>
                    <span className="font-mono-num text-emerald-400">30% – 70%</span>
                  </div>

                  {/* Temperature Bar */}
                  <div className="relative h-9 rounded-xl bg-slate-950 border border-slate-700 overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 bg-emerald-500/35 border-x-2 border-emerald-400"
                      style={{ left: '30%', width: '40%' }}
                    />
                    <div
                      className="absolute top-1 bottom-1 w-2.5 -translate-x-1/2 rounded-full bg-amber-300 shadow-lg shadow-amber-400/70"
                      style={{ left: `${needlePos}%` }}
                    />
                  </div>

                  {grillFeedback && (
                    <div className="text-xs text-amber-300 text-center font-medium">{grillFeedback}</div>
                  )}

                  <button
                    onClick={handleStopGrill}
                    className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 active:scale-[0.99] text-white font-extrabold text-sm transition-all cursor-pointer"
                  >
                    Dừng Lửa Nướng!
                  </button>
                </div>
              )}

              {phase === 'TOPPING' && (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    Bước 2: Chạm từng nguyên liệu theo đúng thứ tự 1 → 4
                  </div>

                  {grillFeedback && (
                    <div className="text-xs text-rose-300 font-medium">{grillFeedback}</div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {TOPPINGS.map((tp, idx) => {
                      const done = idx < toppingStep;
                      const current = idx === toppingStep;
                      return (
                        <button
                          key={tp.id}
                          onClick={() => handleTapTopping(idx)}
                          disabled={done}
                          className={`min-h-[48px] px-4 py-3 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between ${
                            done
                              ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300'
                              : current
                                ? 'bg-amber-500/20 border-amber-400 text-amber-200 hover:bg-amber-500/30 cursor-pointer'
                                : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800 cursor-pointer'
                          }`}
                        >
                          <span>{tp.label}</span>
                          {done && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {phase === 'DONE_ONE' && (
                <div className="flex items-center justify-between gap-4 bg-emerald-950/35 border border-emerald-500/50 rounded-xl p-4">
                  <div className="text-sm font-bold text-emerald-300">
                    Xuất sắc! Đã bán Hotdog Hoàn Hảo (+$450). Làm tiếp chiếc tiếp theo!
                  </div>
                  <button
                    onClick={handleNextHotdog}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Làm Chiếc Tiếp
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
