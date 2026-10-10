import { UserPlus, Home, Landmark, Sprout, Pickaxe, Flame, Skull, Radio } from 'lucide-react';
import { BuildingState } from '../types/game';

interface RecruitTabProps {
  cultists: number;
  maxCultists: number;
  food: number;
  devotion: number;
  stone: number;
  blood?: number;
  recruitCostFood: number;
  recruitCostDevotion: number;
  housingCostStone: number;
  housingCostDevotion: number;
  buildings: Record<string, BuildingState>;
  totemsCount?: number;
  knowledge?: number;
  onRecruit: (count: number) => void;
  onUpgradeHousing: (count: number) => void;
  onBuyBuilding: (buildingId: string) => void;
  onSacrificeCultist: () => void;
  onBuildTotem?: () => void;
  onOpenTotemTab?: () => void;
}

export const RecruitTab: React.FC<RecruitTabProps> = ({
  cultists,
  maxCultists,
  food,
  devotion,
  stone,
  blood = 0,
  recruitCostFood,
  recruitCostDevotion,
  housingCostStone,
  housingCostDevotion,
  buildings,
  totemsCount = 0,
  knowledge = 0,
  onRecruit,
  onUpgradeHousing,
  onBuyBuilding,
  onSacrificeCultist,
  onBuildTotem,
  onOpenTotemTab
}) => {
  const canRecruitOne = food >= recruitCostFood && devotion >= recruitCostDevotion && cultists < maxCultists;
  const isHousingFull = cultists >= maxCultists;
  const canHousingOne = stone >= housingCostStone && devotion >= housingCostDevotion;

  return (
    <div className="flex flex-col gap-4">
      {/* Primary Section: Cultist Recruitment */}
      <div className="bg-[#151824] border border-[#2a2d3e] rounded-xl p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-amber-950/40 border border-amber-600/40 text-amber-300">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-base">招募受洗迷途者</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-950/60 text-purple-300 border border-purple-500/40">
                  +1 信徒
                </span>
              </div>
              <p className="text-xs text-[#8d99ae] mt-1">
                以法球的幻象與深淵的真理誘惑凡人，讓其入教侍奉法球。
              </p>
              <div className="flex items-center gap-3 mt-2 text-xs font-mono">
                <span className={food >= recruitCostFood ? 'text-emerald-400' : 'text-red-400'}>
                  消耗糧食: {recruitCostFood}
                </span>
                <span className={devotion >= recruitCostDevotion ? 'text-[#c77dff]' : 'text-red-400'}>
                  消耗信仰: {recruitCostDevotion}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recruitment Action Buttons */}
        <div className="flex items-center gap-2 mt-1">
          <button
            onClick={() => onRecruit(1)}
            disabled={!canRecruitOne}
            className="flex-1 py-2 px-3 rounded-lg bg-amber-900/60 hover:bg-amber-800/80 border border-amber-500/50 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold text-amber-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>{isHousingFull ? '墓室宿舍已滿' : '招募 1 位信徒'}</span>
          </button>

          <button
            onClick={() => onRecruit(5)}
            disabled={!canRecruitOne || cultists + 5 > maxCultists}
            className="py-2 px-3 rounded-lg bg-[#1e2233] hover:bg-[#2c324a] border border-[#3b4260] disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold text-slate-300 transition-all cursor-pointer font-mono"
            title="招募 5 位"
          >
            +5
          </button>
        </div>
      </div>

      {/* Primary Section: Expand Crypt Housing */}
      <div className="bg-[#151824] border border-[#2a2d3e] rounded-xl p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-base">擴建地下墓室宿舍</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-950/60 text-amber-300 border border-amber-500/40">
                  +3 上限
                </span>
              </div>
              <p className="text-xs text-[#8d99ae] mt-1">
                在法球下方挖掘更多幽暗石窟與安歇石棺，以容納更多狂熱信徒。
              </p>
              <div className="flex items-center gap-3 mt-2 text-xs font-mono">
                <span className={stone >= housingCostStone ? 'text-slate-300' : 'text-red-400'}>
                  消耗黑石: {housingCostStone}
                </span>
                <span className={devotion >= housingCostDevotion ? 'text-[#c77dff]' : 'text-red-400'}>
                  消耗信仰: {housingCostDevotion}
                </span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => onUpgradeHousing(1)}
          disabled={!canHousingOne}
          className="py-2 px-3 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-600/70 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold text-slate-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>擴建墓室 (+3 容量)</span>
        </button>
      </div>

      {/* Secondary Section: Infrastructure Buildings */}
      <div className="border-t border-[#222533] pt-3">
        <h4 className="text-xs uppercase font-mono font-bold text-[#8d99ae] tracking-wider mb-2.5">
          教團設施與建築 (Infrastructure)
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {Object.values(buildings).map((b) => {
            const canBlood = !b.costBlood || blood >= b.costBlood;
            const canAfford =
              food >= b.costFood && devotion >= b.costDevotion && stone >= b.costStone && canBlood;

            const iconMap: Record<string, React.ReactNode> = {
              altar: <Landmark className="w-4 h-4 text-purple-400" />,
              greenhouse: <Sprout className="w-4 h-4 text-emerald-400" />,
              mineShaft: <Pickaxe className="w-4 h-4 text-slate-300" />,
              psionicTower: <Radio className="w-4 h-4 text-rose-400 animate-pulse" />
            };

            const isPsionicTower = b.id === 'psionicTower';

            return (
              <div
                key={b.id}
                className={`rounded-lg p-3 flex flex-col justify-between gap-2 transition-all ${
                  isPsionicTower
                    ? 'bg-gradient-to-br from-[#1b101c] to-[#12141f] border border-rose-500/40 shadow-[0_0_12px_rgba(244,63,94,0.1)]'
                    : 'bg-[#12141f] border border-[#232738]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`p-1 rounded ${isPsionicTower ? 'bg-rose-950/70 text-rose-400' : 'bg-[#0b0d14]'}`}>
                        {iconMap[b.id] || <Landmark className="w-4 h-4" />}
                      </div>
                      <span className="font-bold text-white text-xs">{b.name}</span>
                    </div>
                    <span className="text-[11px] font-mono text-amber-400 font-bold">
                      x{b.count}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#8d99ae] mt-1">{b.description}</p>
                  <p className={`text-[10px] font-mono mt-0.5 ${isPsionicTower ? 'text-rose-300 font-bold' : 'text-[#70e000]'}`}>
                    {b.effectDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#1b1e2c]">
                  <div className="text-[10px] font-mono text-[#8d99ae] flex flex-col">
                    {b.costBlood && b.costBlood > 0 ? (
                      <span className={blood >= b.costBlood ? 'text-rose-400 font-bold' : 'text-red-400 font-bold'}>
                        深淵之血: {b.costBlood}
                      </span>
                    ) : null}
                    {b.costDevotion > 0 && (
                      <span className={devotion >= b.costDevotion ? 'text-[#c77dff]' : 'text-red-400'}>
                        信仰: {b.costDevotion}
                      </span>
                    )}
                    {b.costStone > 0 && (
                      <span className={stone >= b.costStone ? 'text-slate-300' : 'text-red-400'}>
                        黑石: {b.costStone}
                      </span>
                    )}
                    {b.costFood > 0 && (
                      <span className={food >= b.costFood ? 'text-emerald-400' : 'text-red-400'}>
                        糧食: {b.costFood}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => onBuyBuilding(b.id)}
                    disabled={!canAfford}
                    className={`px-2.5 py-1 rounded text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors ${
                      isPsionicTower
                        ? 'bg-rose-900/80 hover:bg-rose-800 border border-rose-500/70 text-rose-100 shadow-[0_0_8px_rgba(244,63,94,0.3)]'
                        : 'bg-[#1e2233] hover:bg-[#2b3149] border border-[#3b4260] text-white'
                    }`}
                  >
                    建造 +1
                  </button>
                </div>
              </div>
            );
          })}

          {/* Abyssal Totem Monolith Building Card */}
          <div
            className={`border rounded-lg p-3 flex flex-col justify-between gap-2 transition-all ${
              totemsCount > 0
                ? 'bg-gradient-to-r from-[#171424] to-[#121422] border-amber-500/50 shadow-[0_0_12px_rgba(255,183,3,0.15)]'
                : 'bg-[#141220] border-[#2c273d]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded bg-[#0b0d14] text-amber-400">
                    <Landmark className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-white text-xs">深淵遠古圖騰</span>
                </div>
                <span className="text-[11px] font-mono text-amber-400 font-bold">
                  {totemsCount > 0 ? `Lv.${totemsCount}` : '未建造'}
                </span>
              </div>
              <p className="text-[11px] text-[#8d99ae] mt-1">
                巍峨聳立的深淵圖騰巨柱，可焚燒多餘資源激活 4 大強大增益光環！
              </p>
              <p className="text-[10px] text-amber-300 font-mono mt-0.5">
                {totemsCount > 0 ? '✦ 解鎖供奉光環法陣' : '✦ 消耗 120 黑石、150 信仰、40 知識'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#1b1e2c]">
              <div className="text-[10px] font-mono text-[#8d99ae] flex flex-col">
                {totemsCount === 0 ? (
                  <span>黑石: 120 | 信仰: 150 | 知識: 40</span>
                ) : (
                  <span className="text-emerald-400 font-bold">✓ 巨柱屹立中</span>
                )}
              </div>
              {totemsCount === 0 ? (
                <button
                  onClick={() => (onBuildTotem ? onBuildTotem() : onOpenTotemTab ? onOpenTotemTab() : null)}
                  disabled={stone < 120 || devotion < 150 || knowledge < 40}
                  className="px-2.5 py-1 rounded bg-amber-900/80 hover:bg-amber-800 border border-amber-500/60 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold text-amber-100 cursor-pointer transition-colors shadow-sm"
                >
                  鑄造圖騰
                </button>
              ) : (
                <button
                  onClick={() => (onOpenTotemTab ? onOpenTotemTab() : null)}
                  className="px-2.5 py-1 rounded bg-purple-900/70 hover:bg-purple-800 border border-purple-400 text-xs font-bold text-white cursor-pointer transition-colors"
                >
                  管理光環 →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Dangerous Blood Sacrifice option (Late-early game) */}
      {cultists >= 2 && (
        <div className="bg-[#190e15] border border-red-900/60 rounded-xl p-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded bg-red-950 text-red-400">
              <Skull className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-red-200">禁忌血祭 (Sacrifice Cultist)</div>
              <div className="text-[10px] text-red-400/80">
                獻祭一名信徒以平息深淵渴望，瞬間獲得大量信仰與深淵之血。
              </div>
            </div>
          </div>
          <button
            onClick={onSacrificeCultist}
            className="px-3 py-1.5 rounded bg-red-900/80 hover:bg-red-800 border border-red-500 text-xs font-bold text-red-100 cursor-pointer shadow-[0_0_10px_rgba(230,57,70,0.4)]"
          >
            執行血祭
          </button>
        </div>
      )}
    </div>
  );
};
