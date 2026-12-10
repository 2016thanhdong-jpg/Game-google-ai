import React, { useMemo, useState } from 'react';
import { X, Search, Check } from 'lucide-react';
import { COUNTRY_SKINS } from '../data/countries';
import { CountryCategory, HatId } from '../types/game';
import { CountryballPreview } from './CountryballPreview';

interface Props {
  isOpen: boolean;
  currentCountryId: string;
  currentHat: HatId;
  unlockedHats: HatId[];
  onSelectCountry: (id: string) => void;
  onSelectHat: (hat: HatId) => void;
  onClose: () => void;
}

const HAT_LABELS: Record<HatId, { name: string; req: string }> = {
  none: { name: 'Không đội mũ', req: 'Mặc định' },
  non_coi: { name: 'Nón Cối', req: 'Mặc định' },
  non_la: { name: 'Nón Lá Việt Nam', req: 'Update Đông Nam Á' },
  pilot_helmet: { name: 'Mũ Phi Công', req: 'Bắn hạ 3 B-52 Mỹ' },
  santa_hat: { name: 'Mũ Ông Già Noel', req: 'Hoàn thành nhiệm vụ Noel' },
  ushanka: { name: 'Mũ Lông Liên Xô', req: 'Mua ở Cửa hàng Liên Xô' },
  top_hat: { name: 'Mũ Phớt Anh', req: 'Sống sót Pháo kích Đức 2 phút' },
  chada: { name: 'Mũ Chada Thái Lan', req: 'Nhiệm vụ Thái Lan' },
  songkok: { name: 'Mũ Songkok', req: 'Nhiệm vụ Indonesia' },
  salakot: { name: 'Mũ Salakot', req: 'Nhiệm vụ Philippines' },
  mongol_malgai: { name: 'Mũ Thảo Nguyên Mông Cổ', req: 'Nhiệm vụ Mông Cổ' },
  chef_hat: { name: 'Mũ Đầu Bếp Hotdog', req: 'Làm 5 Hotdog Đảo Iceland' },
  pirate_hat: { name: 'Mũ Hải Tặc', req: 'Đảo Kho Báu Hải Tặc' },
  explorer_hat: { name: 'Mũ Thám Hiểm', req: 'Đảo Núi Lửa Santorini' },
  sailor_cap: { name: 'Mũ Thủy Thủ', req: 'Đảo Hải Đăng Bão Tố' },
  tropical_lei: { name: 'Vòng Hoa Nhiệt Đới', req: 'Đảo San Hô Maldives' },
};

export const CountrySelectorModal: React.FC<Props> = ({
  isOpen,
  currentCountryId,
  currentHat,
  unlockedHats,
  onSelectCountry,
  onSelectHat,
  onClose,
}) => {
  const [filter, setFilter] = useState<'all' | CountryCategory>('all');
  const [search, setSearch] = useState('');

  const filteredCountries = useMemo(() => {
    return COUNTRY_SKINS.filter((c) => {
      const matchCat = filter === 'all' || c.categories.includes(filter);
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase().trim());
      return matchCat && matchSearch;
    });
  }, [filter, search]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl max-h-[88vh] flex flex-col bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-slate-100">Đổi Quốc Gia & Trang Bị Mũ</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Bao gồm tất cả quốc gia Cộng sản cũ & hiện tại cùng 25 nền kinh tế giàu nhất thế giới
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hat Selector Strip */}
        <div className="px-6 py-3 bg-slate-950/50 border-b border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-300 mr-2">Mũ đang đội:</span>
          {(
            [
              'none',
              'non_coi',
              'non_la',
              'pilot_helmet',
              'santa_hat',
              'ushanka',
              'top_hat',
              'chada',
              'songkok',
              'salakot',
              'mongol_malgai',
              'chef_hat',
              'pirate_hat',
              'explorer_hat',
              'sailor_cap',
              'tropical_lei',
            ] as HatId[]
          ).map((hatId) => {
            const unlocked = unlockedHats.includes(hatId);
            const active = currentHat === hatId;
            return (
              <button
                key={hatId}
                disabled={!unlocked}
                onClick={() => unlocked && onSelectHat(hatId)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border whitespace-nowrap ${
                  active
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : unlocked
                      ? 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                      : 'bg-slate-900 text-slate-500 border-slate-800 cursor-not-allowed'
                }`}
                title={unlocked ? HAT_LABELS[hatId].name : `Mở khóa: ${HAT_LABELS[hatId].req}`}
              >
                {HAT_LABELS[hatId].name} {!unlocked && `(${HAT_LABELS[hatId].req})`}
              </button>
            );
          })}
        </div>

        {/* Filters & Search */}
        <div className="px-6 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-lg border border-slate-800">
            {[
              { id: 'all', label: `Tất cả (${COUNTRY_SKINS.length})` },
              { id: 'southeast_asia', label: 'Đông Nam Á & Mông Cổ' },
              { id: 'current_communist', label: 'Cộng sản hiện tại' },
              { id: 'former_communist', label: 'Cộng sản cũ' },
              { id: 'top_25_gdp', label: 'Top 25 Kinh tế' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as 'all' | CountryCategory)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-red-600 text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tên quốc gia..."
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-950 border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Grid of Countryballs */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filteredCountries.map((country) => {
            const isSelected = country.id === currentCountryId;
            return (
              <button
                key={country.id}
                onClick={() => onSelectCountry(country.id)}
                className={`relative flex flex-col items-center p-3 rounded-xl border text-center transition-all ${
                  isSelected
                    ? 'bg-red-950/50 border-amber-400 ring-1 ring-amber-400/60'
                    : 'bg-slate-800/50 border-slate-700/70 hover:bg-slate-800 hover:border-slate-500'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                )}
                <CountryballPreview countryId={country.id} hat={isSelected ? currentHat : 'none'} size={62} />
                <div className="mt-2 text-sm font-semibold text-slate-100 leading-tight">{country.name}</div>
                <div className="mt-1 text-[11px] text-slate-400 leading-snug">
                  {country.note || (country.gdpRank ? `Top ${country.gdpRank} GDP` : '')}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
