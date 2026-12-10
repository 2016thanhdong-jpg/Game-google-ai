import React from 'react';
import { CheckCircle2, Compass, Navigation, X } from 'lucide-react';
import { ISLAND_ORDER, ISLANDS } from '../data/islands';
import { IslandId, IslandMissionProgress } from '../types/game';
import { CountryballPreview } from './CountryballPreview';

interface Props {
  isOpen: boolean;
  islandMissions: Record<IslandId, IslandMissionProgress>;
  activeIslandMission: IslandId | null;
  onTrackIsland: (id: IslandId) => void;
  onClose: () => void;
}

export const IslandsModal: React.FC<Props> = ({
  isOpen,
  islandMissions,
  activeIslandMission,
  onTrackIsland,
  onClose,
}) => {
  if (!isOpen) return null;

  const completedCount = ISLAND_ORDER.filter(
    (id) => islandMissions[id]?.status === 'COMPLETED'
  ).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/82 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl bg-slate-900 border border-sky-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div>
            <h2 className="text-lg font-extrabold text-sky-300 flex items-center gap-2">
              <Compass className="w-5 h-5" />
              Update Islands · Quần Đảo Lớn Nhỏ ({completedCount}/{ISLAND_ORDER.length})
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Lấy Tàu Cao Tốc tại Bến Đông Bắc hoặc Đông Nam (hoặc Titanic / Tàu Hơi Nước) để chinh phục 5 hòn đảo!
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {ISLAND_ORDER.map((id) => {
            const def = ISLANDS[id];
            const state = islandMissions[id];
            const done = state?.status === 'COMPLETED';
            const tracked = activeIslandMission === id;

            return (
              <div
                key={id}
                className={`p-4 rounded-xl border transition-colors flex flex-col justify-between ${
                  done
                    ? 'bg-emerald-950/30 border-emerald-500/60'
                    : tracked
                      ? 'bg-sky-950/40 border-sky-400'
                      : 'bg-slate-950/75 border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-start gap-3">
                    <CountryballPreview countryId={def.countryId} hat={def.guideHat} size={54} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-bold text-slate-400">
                        {def.sizeLabel} · {def.locationHint}
                      </div>
                      <div className="font-extrabold text-sm text-white mt-0.5">{def.name}</div>
                      <div className="text-xs font-semibold text-amber-300 mt-0.5">{def.missionTitle}</div>
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs text-slate-300 leading-relaxed">{def.missionSummary}</p>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                  <div className="font-mono-num font-bold text-emerald-400">
                    +${def.rewardCash.toLocaleString()}
                    {def.rewardHatName ? ` · ${def.rewardHatName}` : ''}
                  </div>

                  {done ? (
                    <span className="flex items-center gap-1 font-bold text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      Hoàn thành ({state.progress}/{state.target})
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="font-mono-num font-bold text-slate-300">
                        {state?.progress ?? 0}/{def.target}
                      </span>
                      <button
                        onClick={() => {
                          onTrackIsland(id);
                          onClose();
                        }}
                        className={`min-h-[36px] px-3 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer ${
                          tracked
                            ? 'bg-sky-500 text-slate-950'
                            : 'bg-slate-800 hover:bg-slate-700 text-sky-300 border border-sky-500/40'
                        }`}
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        {tracked ? 'Đang dẫn đường' : 'Dẫn đường'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
