import React, { useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Car, Crosshair, Hand } from 'lucide-react';

interface Props {
  inVehicle: boolean;
  hasInteractable: boolean;
  onMove: (dx: number, dy: number) => void;
  onFireChange: (firing: boolean) => void;
  onInteract: () => void;
  onVehicleToggle: () => void;
}

export const MobileControls: React.FC<Props> = ({
  inVehicle,
  hasInteractable,
  onMove,
  onFireChange,
  onInteract,
  onVehicleToggle,
}) => {
  const padRef = useRef<HTMLDivElement | null>(null);
  const activePointerId = useRef<number | null>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const [firing, setFiring] = useState(false);

  const MAX_RADIUS = 44;

  const updateStickFromClient = (clientX: number, clientY: number) => {
    const el = padRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > MAX_RADIUS) {
      dx = (dx / dist) * MAX_RADIUS;
      dy = (dy / dist) * MAX_RADIUS;
    }
    setKnob({ x: dx, y: dy });
    onMove(dx / MAX_RADIUS, dy / MAX_RADIUS);
  };

  const resetStick = () => {
    activePointerId.current = null;
    setKnob({ x: 0, y: 0 });
    onMove(0, 0);
  };

  const handlePadPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    activePointerId.current = e.pointerId;
    updateStickFromClient(e.clientX, e.clientY);
  };

  const handlePadPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerId.current !== e.pointerId) return;
    e.stopPropagation();
    updateStickFromClient(e.clientX, e.clientY);
  };

  const handlePadPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerId.current !== e.pointerId) return;
    e.stopPropagation();
    resetStick();
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex items-end justify-between px-4 sm:px-6 select-none">
      {/* Bottom-Left: Virtual Analog Stick + Directional Arrows */}
      <div
        ref={padRef}
        onPointerDown={handlePadPointerDown}
        onPointerMove={handlePadPointerMove}
        onPointerUp={handlePadPointerUp}
        onPointerCancel={handlePadPointerUp}
        className="pointer-events-auto relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-slate-900/65 backdrop-blur-md border-2 border-slate-600/80 shadow-2xl touch-none flex items-center justify-center"
        aria-label="Cần điều khiển di chuyển"
      >
        <ArrowUp className="w-4 h-4 text-slate-400/80 absolute top-2 left-1/2 -translate-x-1/2 pointer-events-none" />
        <ArrowDown className="w-4 h-4 text-slate-400/80 absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-none" />
        <ArrowLeft className="w-4 h-4 text-slate-400/80 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
        <ArrowRight className="w-4 h-4 text-slate-400/80 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />

        {/* Movable Stick Knob */}
        <div
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-400/90 border-2 border-white shadow-lg pointer-events-none transition-transform duration-75"
          style={{
            transform: `translate(${knob.x}px, ${knob.y}px)`,
          }}
        />
      </div>

      {/* Bottom-Right: Interact, Vehicle, and Hold-to-Fire Buttons */}
      <div className="pointer-events-auto flex items-end gap-3 touch-none">
        <div className="flex flex-col gap-2.5 items-end">
          <button
            type="button"
            onPointerDown={(e) => {
              e.stopPropagation();
              onInteract();
            }}
            className={`flex items-center justify-center gap-1.5 w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 shadow-xl font-bold text-xs transition-transform active:scale-90 touch-none ${
              hasInteractable
                ? 'bg-amber-500 border-white text-slate-950 animate-pulse'
                : 'bg-slate-900/75 border-slate-600 text-slate-200'
            }`}
            aria-label="Tương tác"
          >
            <Hand className="w-5 h-5" />
          </button>

          <button
            type="button"
            onPointerDown={(e) => {
              e.stopPropagation();
              onVehicleToggle();
            }}
            className={`flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 shadow-xl transition-transform active:scale-90 touch-none ${
              inVehicle
                ? 'bg-sky-500 border-white text-slate-950'
                : 'bg-slate-900/75 border-slate-600 text-slate-200'
            }`}
            aria-label="Lên hoặc xuống xe"
          >
            <Car className="w-6 h-6" />
          </button>
        </div>

        <button
          type="button"
          onPointerDown={(e) => {
            e.stopPropagation();
            e.currentTarget.setPointerCapture(e.pointerId);
            setFiring(true);
            onFireChange(true);
          }}
          onPointerUp={(e) => {
            e.stopPropagation();
            setFiring(false);
            onFireChange(false);
          }}
          onPointerCancel={(e) => {
            e.stopPropagation();
            setFiring(false);
            onFireChange(false);
          }}
          className={`flex flex-col items-center justify-center w-20 h-20 sm:w-22 sm:h-22 rounded-full border-2 shadow-2xl font-bold text-xs transition-transform touch-none ${
            firing
              ? 'bg-red-500 border-white text-white scale-95'
              : 'bg-red-600/90 border-red-300/80 text-white'
          }`}
          aria-label="Bắn hoặc đánh"
        >
          <Crosshair className="w-7 h-7" />
          <span className="mt-0.5 text-[11px]">BẮN</span>
        </button>
      </div>
    </div>
  );
};
