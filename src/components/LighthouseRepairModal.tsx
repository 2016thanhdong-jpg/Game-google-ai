import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Radio, Sparkles, X, Zap } from 'lucide-react';
import { HatId } from '../types/game';
import { soundFX } from '../utils/sound';
import { CountryballPreview } from './CountryballPreview';

interface Props {
  isOpen: boolean;
  currentCompletedSteps: number;
  playerCountryId: string;
  playerHat: HatId;
  onCompleteRepair: () => void;
  onClose: () => void;
}

const PHASES = [
  { name: 'Mạch Đèn Pha Chính', freq: '42 Hz', zoneStart: 36, zoneWidth: 28, speed: 78 },
  { name: 'Động Cơ Xoay 360°', freq: '68 Hz', zoneStart: 56, zoneWidth: 22, speed: 105 },
  { name: 'Tín Hiệu Phá Bão', freq: '26 Hz', zoneStart: 18, zoneWidth: 18, speed: 132 },
];

export const LighthouseRepairModal: React.FC<Props> = ({
  isOpen,
  currentCompletedSteps,
  playerCountryId,
  playerHat,
  onCompleteRepair,
  onClose,
}) => {
  const alreadyCompleted = currentCompletedSteps >= PHASES.length;
  const [lockedCount, setLockedCount] = useState(alreadyCompleted ? PHASES.length : 0);
  const [cursor, setCursor] = useState(50);
  const [feedback, setFeedback] = useState<string>('Căn kim vào vùng xanh lam rồi nhấn Khóa Tần Số (hoặc Space).');
  const dirRef = useRef(1);
  const posRef = useRef(50);
  const completedSentRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      setLockedCount(alreadyCompleted ? PHASES.length : 0);
      completedSentRef.current = alreadyCompleted;
      posRef.current = 50;
      setCursor(50);
      setFeedback(
        alreadyCompleted
          ? 'Hải Đăng Bão Tố đang chiếu sáng rực rỡ dẫn đường cho toàn bộ Quần Đảo!'
          : 'Căn kim vào vùng xanh lam rồi nhấn Khóa Tần Số (hoặc Space).'
      );
    }
  }, [isOpen, alreadyCompleted]);

  useEffect(() => {
    if (!isOpen || lockedCount >= PHASES.length) return;
    let raf = 0;
    let last = performance.now();
    const phase = PHASES[lockedCount];

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      posRef.current += dirRef.current * phase.speed * dt;
      if (posRef.current >= 100) {
        posRef.current = 100;
        dirRef.current = -1;
      } else if (posRef.current <= 0) {
        posRef.current = 0;
        dirRef.current = 1;
      }
      setCursor(posRef.current);
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isOpen, lockedCount]);

  const handleLock = () => {
    if (lockedCount >= PHASES.length) return;
    const phase = PHASES[lockedCount];
    const hit = posRef.current >= phase.zoneStart && posRef.current <= phase.zoneStart + phase.zoneWidth;
    if (hit) {
      soundFX.playCash();
      const next = lockedCount + 1;
      setLockedCount(next);
      if (next >= PHASES.length) {
        setFeedback('Hải Đăng Bão Tố đã bừng sáng! Bạn nhận +$5,200 & Mũ Thủy Thủ!');
        if (!completedSentRef.current) {
          completedSentRef.current = true;
          onCompleteRepair();
        }
      } else {
        setFeedback(`Đã khóa ${phase.name}! Tiếp tục cân chỉnh mạch ${next + 1}/3.`);
      }
    } else {
      soundFX.playShoot('melee');
      setFeedback('Lệch pha điện áp! Hãy căn đúng lúc kim đi qua vùng xanh lam.');
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleLock();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!isOpen) return null;

  const isDone = lockedCount >= PHASES.length;
  const activePhase = PHASES[Math.min(lockedCount, PHASES.length - 1)];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-sky-500/50 rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <CountryballPreview countryId={playerCountryId} hat={playerHat} size={46} />
            <div>
              <h2 className="text-lg font-extrabold text-sky-300 flex items-center gap-2">
                <Radio className="w-5 h-5" />
                Trạm Điều Khiển Hải Đăng Bão Tố
              </h2>
              <p className="text-xs text-slate-400">
                Thắp sáng 3 tần số tháp đèn để mở khóa +$5,200 &amp; Mũ Thủy Thủ
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* 3-Step Indicator */}
          <div className="grid grid-cols-3 gap-2.5">
            {PHASES.map((ph, idx) => {
              const done = idx < lockedCount;
              const active = idx === lockedCount && !isDone;
              return (
                <div
                  key={ph.name}
                  className={`p-3 rounded-xl border text-xs transition-colors ${
                    done
                      ? 'bg-emerald-950/45 border-emerald-500/60 text-emerald-300'
                      : active
                        ? 'bg-sky-950/45 border-sky-400 text-sky-200'
                        : 'bg-slate-950/70 border-slate-800 text-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="font-mono-num">Mạch #{idx + 1}</span>
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </div>
                  <div className="mt-1 font-semibold truncate">{ph.name}</div>
                  <div className="text-[11px] font-mono-num opacity-80 mt-0.5">{ph.freq}</div>
                </div>
              );
            })}
          </div>

          {/* Timing Waveform Gauge */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-200">
                {isDone ? 'Toàn bộ tháp đèn đã hoạt động' : `Đang căn: ${activePhase.name}`}
              </span>
              <span className="font-mono-num font-bold text-sky-400">
                {lockedCount}/{PHASES.length} Tần số
              </span>
            </div>

            <div className="relative h-10 rounded-lg bg-slate-900 border border-slate-700 overflow-hidden">
              {!isDone && (
                <div
                  className="absolute top-0 bottom-0 bg-sky-500/35 border-x-2 border-sky-400"
                  style={{
                    left: `${activePhase.zoneStart}%`,
                    width: `${activePhase.zoneWidth}%`,
                  }}
                />
              )}
              {isDone ? (
                <div className="absolute inset-0 bg-emerald-500/25 flex items-center justify-center text-emerald-300 font-bold text-xs gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  ĐÈN HẢI ĐĂNG SÁNG RỰC!
                </div>
              ) : (
                <div
                  className="absolute top-0 bottom-0 w-1.5 -ml-0.75 bg-amber-400 shadow-[0_0_12px_rgba(250,204,21,0.9)]"
                  style={{ left: `${cursor}%` }}
                />
              )}
            </div>

            <div className="text-xs text-amber-300 font-medium text-center min-h-[1.25rem]">
              {feedback}
            </div>
          </div>

          {!isDone ? (
            <button
              onClick={handleLock}
              className="w-full min-h-[46px] py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              Khóa Tần Số Ngọn Đèn ({lockedCount + 1}/3)
            </button>
          ) : (
            <button
              onClick={onClose}
              className="w-full min-h-[46px] py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm transition-colors cursor-pointer"
            >
              Hoàn Tất &amp; Quay Lại Đảo
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
