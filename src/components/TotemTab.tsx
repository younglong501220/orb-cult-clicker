import React from 'react';
import { TotemAuraDef, ActiveTotemAura } from '../types/game';
import { TOTEM_AURAS, TOTEM_BUILDING_COST } from '../data/totemsData';
import { Landmark, Flame, Shield, BookOpen, Sparkles, Zap, Clock, CheckCircle2, ChevronRight, Gem } from 'lucide-react';

interface TotemTabProps {
  totemsCount: number;
  activeTotemAuras: ActiveTotemAura[];
  food: number;
  stone: number;
  knowledge: number;
  devotion: number;
  blood: number;
  onBuildTotem: () => void;
  onUpgradeTotem?: () => void;
  onActivateTotemAura: (aura: TotemAuraDef) => void;
  onSurplusOffering?: () => void;
}

export const TotemTab: React.FC<TotemTabProps> = ({
  totemsCount,
  activeTotemAuras,
  food,
  stone,
  knowledge,
  devotion,
  blood,
  onBuildTotem,
  onUpgradeTotem,
  onActivateTotemAura,
  onSurplusOffering
}) => {
  const canBuild =
    stone >= TOTEM_BUILDING_COST.stone &&
    devotion >= TOTEM_BUILDING_COST.devotion &&
    knowledge >= TOTEM_BUILDING_COST.knowledge;

  const upgradeCostStone = Math.floor(120 * Math.pow(1.4, totemsCount));
  const upgradeCostDevotion = Math.floor(150 * Math.pow(1.4, totemsCount));
  const upgradeCostKnowledge = Math.floor(40 * Math.pow(1.3, totemsCount));
  const canUpgrade =
    totemsCount > 0 &&
    stone >= upgradeCostStone &&
    devotion >= upgradeCostDevotion &&
    knowledge >= upgradeCostKnowledge;

  const surplusFoodCost = 300;
  const surplusStoneCost = 300;
  const surplusKnowledgeCost = 100;
  const canSurplusOffer =
    totemsCount > 0 &&
    food >= surplusFoodCost &&
    stone >= surplusStoneCost &&
    knowledge >= surplusKnowledgeCost;

  const aurasList = Object.values(TOTEM_AURAS);

  const getAuraIcon = (id: string) => {
    switch (id) {
      case 'totem_flesh':
        return <Flame className="w-5 h-5 text-emerald-400" />;
      case 'totem_aegis':
        return <Shield className="w-5 h-5 text-slate-300" />;
      case 'totem_truth':
        return <BookOpen className="w-5 h-5 text-cyan-400" />;
      case 'totem_void':
        return <Sparkles className="w-5 h-5 text-pink-400 animate-pulse" />;
      default:
        return <Zap className="w-5 h-5 text-amber-400" />;
    }
  };

  const getResourceValue = (resource: TotemAuraDef['costResource']) => {
    switch (resource) {
      case 'food':
        return food;
      case 'stone':
        return stone;
      case 'knowledge':
        return knowledge;
      case 'devotion':
        return devotion;
    }
  };

  const getResourceLabel = (resource: TotemAuraDef['costResource']) => {
    switch (resource) {
      case 'food':
        return '糧食';
      case 'stone':
        return '黑石';
      case 'knowledge':
        return '知識';
      case 'devotion':
        return '信仰';
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-950/70 via-[#191524] to-purple-950/70 border border-amber-500/50 rounded-xl p-4 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-950/80 border border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
            <Landmark className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold text-amber-300 tracking-wider">
                ✦ 深淵圖騰巨柱 (THE ABYSSAL TOTEM) ✦
              </span>
            </div>
            <h3 className="font-cinzel text-base md:text-lg font-bold text-white tracking-wide mt-0.5">
              深淵圖騰 ✦ 消耗過剩資源點燃增益光環
            </h3>
            <p className="text-xs text-[#8d99ae] mt-0.5">
              在中後期將龐大的物資供奉於圖騰之巔，換取強大的全域增益光環與擴建折扣。
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-mono bg-[#0c0d16] border border-[#262438] p-2.5 rounded-lg shrink-0">
          <span className="text-[#8d99ae]">
            圖騰共鳴階級: <strong className="text-amber-300">{totemsCount > 0 ? `Lv.${totemsCount}` : '未建造'}</strong>
          </span>
          <span className="text-[#484d66]">|</span>
          <span className="text-[#8d99ae]">
            運轉中光環: <strong className="text-emerald-400">{activeTotemAuras.length}</strong> / {aurasList.length}
          </span>
        </div>
      </div>

      {/* Monument Construction / Upgrade Card */}
      {totemsCount === 0 ? (
        <div className="bg-gradient-to-r from-[#171424] via-[#151726] to-[#1a1324] border-2 border-amber-500/60 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-xl bg-amber-950/90 border border-amber-400 text-amber-300 shrink-0">
              <Landmark className="w-8 h-8 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-cinzel font-bold text-white text-base">
                  鑄造【深淵遠古圖騰】 (Erect the Abyssal Totem)
                </h4>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-500/50">
                  前置核心建築
                </span>
              </div>
              <p className="text-xs text-[#cbd5e1] mt-1.5 leading-relaxed max-w-xl">
                以黑曜石與古神星鐵築起高聳入雲的深淵圖騰柱。建成後，教團便可藉由焚燒多餘的凡間糧食、黑石原礦或禁忌古卷，激發持續數分鐘的強烈神聖增益力場！
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-2.5 text-xs font-mono">
                <span className={stone >= TOTEM_BUILDING_COST.stone ? 'text-slate-300' : 'text-red-400'}>
                  黑石: {TOTEM_BUILDING_COST.stone}
                </span>
                <span className={devotion >= TOTEM_BUILDING_COST.devotion ? 'text-[#c77dff]' : 'text-red-400'}>
                  信仰: {TOTEM_BUILDING_COST.devotion}
                </span>
                <span className={knowledge >= TOTEM_BUILDING_COST.knowledge ? 'text-cyan-400' : 'text-red-400'}>
                  知識: {TOTEM_BUILDING_COST.knowledge}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onBuildTotem}
            disabled={!canBuild}
            className="w-full md:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-purple-800 hover:from-amber-600 hover:to-purple-700 border border-amber-400 text-white font-cinzel font-bold text-sm tracking-wide disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all shadow-[0_0_15px_rgba(245,158,11,0.35)] shrink-0"
          >
            建造深淵圖騰
          </button>
        </div>
      ) : (
        <div className="bg-[#121422] border border-amber-500/40 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <div>
              <span className="text-white font-bold block">
                ✦ 深淵圖騰已聳立於祭壇核心 (當前階級 Lv.{totemsCount})
              </span>
              <span className="text-[11px] text-amber-300">
                圖騰共鳴增益：全光環持續時間 +{Math.round((totemsCount - 1) * 15)}% | 效果 +{Math.round((totemsCount - 1) * 10)}%
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            <button
              onClick={() => (onUpgradeTotem ? onUpgradeTotem() : null)}
              disabled={!canUpgrade}
              className="px-3.5 py-1.5 rounded-lg bg-amber-900/70 hover:bg-amber-800 border border-amber-400 text-amber-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-xs font-bold transition-all shadow-sm"
              title={`升級費用: 黑石 ${upgradeCostStone} | 信仰 ${upgradeCostDevotion} | 知識 ${upgradeCostKnowledge}`}
            >
              加固升級巨柱 (Lv.{totemsCount + 1})
            </button>
          </div>
        </div>
      )}

      {/* Totem Auras List */}
      <div className="flex flex-col gap-2.5">
        <h4 className="text-xs uppercase font-mono font-bold text-[#8d99ae] tracking-wider flex items-center justify-between">
          <span>深淵供奉光環法陣 (TOTEMIC EMPOWERMENT AURAS)</span>
          {totemsCount === 0 && <span className="text-amber-400/80 font-normal">（需先建造圖騰巨柱以啟用）</span>}
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {aurasList.map((aura) => {
            const activeInstance = activeTotemAuras.find((a) => a.totemId === aura.id);
            const userResource = getResourceValue(aura.costResource);
            const canAffordMain = userResource >= aura.costAmount;
            const canAffordBlood = !aura.extraCostBlood || blood >= aura.extraCostBlood;
            const canActivate = totemsCount > 0 && canAffordMain && canAffordBlood;

            return (
              <div
                key={aura.id}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-all ${
                  activeInstance
                    ? 'bg-gradient-to-r from-[#17192b] to-[#121626] border-amber-400/80 shadow-[0_0_16px_rgba(255,183,3,0.2)]'
                    : totemsCount > 0
                    ? 'bg-[#151826] border-[#292e44] hover:border-amber-500/50'
                    : 'bg-[#10121c] border-[#1d202e] opacity-60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#21263c] pb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-[#0c0e18] border border-[#242940]">
                        {getAuraIcon(aura.id)}
                      </div>
                      <div>
                        <h4 className="font-cinzel font-bold text-white text-sm">
                          {aura.name}
                        </h4>
                        <span className="text-[10px] font-mono text-[#8d99ae] block">
                          {aura.subtitle}
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-mono font-bold text-[#ffd166] px-2 py-0.5 rounded bg-black/60 border border-amber-500/30">
                      ⏱ {aura.duration} 秒
                    </span>
                  </div>

                  <p className="text-xs text-[#8d99ae] mt-2.5 leading-relaxed">
                    {aura.description}
                  </p>

                  {/* Active Indicator & Countdown Bar */}
                  {activeInstance && (
                    <div className="mt-3 bg-amber-950/40 border border-amber-500/60 rounded-lg p-2.5 flex flex-col gap-1.5 animate-in fade-in">
                      <div className="flex items-center justify-between text-[11px] font-mono text-amber-300 font-bold">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 animate-spin-slow" />
                          光環熾熱燃燒中！
                        </span>
                        <span>剩餘 {Math.ceil(activeInstance.timeLeft)} 秒</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#0b0e18] rounded-full overflow-hidden border border-[#2b2438]">
                        <div
                          className="h-full bg-gradient-to-r from-amber-400 to-yellow-300 transition-all duration-300"
                          style={{
                            width: `${Math.max(0, Math.min(100, (activeInstance.timeLeft / aura.duration) * 100))}%`
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-2.5 border-t border-[#1d2235] flex items-center justify-between">
                  <div className="text-[11px] font-mono flex flex-wrap items-center gap-2">
                    <span className={canAffordMain ? 'text-emerald-400' : 'text-red-400'}>
                      消耗{getResourceLabel(aura.costResource)}: {aura.costAmount}
                    </span>
                    {aura.extraCostBlood && (
                      <span className={canAffordBlood ? 'text-red-400 font-bold' : 'text-red-600'}>
                        血液: {aura.extraCostBlood}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => onActivateTotemAura(aura)}
                    disabled={!canActivate}
                    className={`px-3.5 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                      activeInstance
                        ? 'bg-amber-900/80 hover:bg-amber-800 border-amber-400 text-amber-100 shadow-[0_0_10px_rgba(255,183,3,0.3)]'
                        : canActivate
                        ? 'bg-purple-900/80 hover:bg-purple-800 border-purple-400 text-purple-100'
                        : 'bg-[#181b28] border-[#272b3d] text-[#555d78] cursor-not-allowed opacity-40'
                    }`}
                  >
                    {activeInstance ? '添薪刷新光環' : '點燃光環'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Supreme Surplus Mass Offering Section (For Mid/Late Game Resource Sinks) */}
      <div className="bg-gradient-to-r from-[#1b1429] via-[#16182c] to-[#1e1325] border-2 border-purple-500/50 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xl">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-purple-950/90 border border-purple-400 text-purple-300 shrink-0">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-cinzel font-bold text-white text-sm md:text-base">
                【深淵至高狂瀾】過剩物資大獻祭 (Supreme Surplus Offering)
              </h4>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-500/40 font-bold">
                全境超頻狂潮
              </span>
            </div>
            <p className="text-xs text-[#cbd5e1] mt-1 leading-relaxed">
              將中後期累積的大量過剩口糧、黑石與典籍一次性焚燒供奉圖騰，引發 60 秒的維度狂瀾（全產量 +150%，基礎點擊力 +5，暴擊率 +10%），並瞬間湧入 +300 信仰！
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs font-mono">
              <span className={food >= surplusFoodCost ? 'text-emerald-400' : 'text-red-400'}>
                糧食: {surplusFoodCost}
              </span>
              <span className={stone >= surplusStoneCost ? 'text-slate-300' : 'text-red-400'}>
                黑石: {surplusStoneCost}
              </span>
              <span className={knowledge >= surplusKnowledgeCost ? 'text-cyan-400' : 'text-red-400'}>
                知識: {surplusKnowledgeCost}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => (onSurplusOffering ? onSurplusOffering() : null)}
          disabled={!canSurplusOffer}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-800 to-pink-800 hover:from-purple-700 hover:to-pink-700 border border-purple-400 text-white font-cinzel font-bold text-xs tracking-wider disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all shadow-[0_0_15px_rgba(157,78,221,0.4)] whitespace-nowrap self-end sm:self-center"
        >
          引發至高狂瀾
        </button>
      </div>
    </div>
  );
};
