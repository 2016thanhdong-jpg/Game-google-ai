import React from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { SHOPS } from '../data/weaponsAndShops';
import { HatId, ShopId, ShopItem, WeaponId } from '../types/game';
import { CountryballPreview } from './CountryballPreview';

interface Props {
  shopId: ShopId | null;
  cash: number;
  ownedWeapons: WeaponId[];
  unlockedHats: HatId[];
  onBuy: (shopId: ShopId, item: ShopItem) => void;
  onClose: () => void;
}

export const ShopModal: React.FC<Props> = ({
  shopId,
  cash,
  ownedWeapons,
  unlockedHats,
  onBuy,
  onClose,
}) => {
  if (!shopId) return null;
  const shop = SHOPS.find((s) => s.id === shopId);
  if (!shop) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden">
        {/* Shop Banner Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950/80 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <CountryballPreview
              countryId={shop.keeperCountryId}
              hat={shop.keeperHat}
              sunglasses={shop.id === 'usa'}
              size={60}
            />
            <div>
              <h2 className="text-xl font-bold text-slate-100">{shop.name}</h2>
              <p className="text-xs text-slate-400">{shop.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[11px] text-slate-400">Tiền hiện có</div>
              <div className="text-lg font-bold text-emerald-400 font-mono-num">${cash.toLocaleString()}</div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Đóng cửa hàng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Items List */}
        <div className="p-6 space-y-3 max-h-[65vh] overflow-y-auto">
          {shop.items.map((item) => {
            const canAfford = cash >= item.price;
            const alreadyOwnedHat = item.type === 'hat' && item.hatId && unlockedHats.includes(item.hatId);
            const alreadyOwnedWeapon = item.type === 'weapon' && item.weaponId && ownedWeapons.includes(item.weaponId);

            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-800/60 border border-slate-700/80"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-100 text-sm">{item.name}</span>
                    {alreadyOwnedWeapon && (
                      <span className="text-[11px] text-amber-400 font-medium">· Đã có (mua thêm đạn)</span>
                    )}
                    {alreadyOwnedHat && (
                      <span className="text-[11px] text-emerald-400 font-medium">· Đã sở hữu</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{item.description}</p>
                </div>

                <button
                  disabled={!canAfford || !!alreadyOwnedHat}
                  onClick={() => onBuy(shop.id, item)}
                  className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap font-mono-num ${
                    alreadyOwnedHat
                      ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                      : canAfford
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  {alreadyOwnedHat ? 'Đã mua' : `$${item.price.toLocaleString()}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
