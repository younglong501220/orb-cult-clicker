import React from 'react';
import { ActiveExpedition, AbyssalRelic, ExpeditionDestination } from '../types/game';
import { EXPEDITION_DESTINATIONS } from '../data/expeditionsData';
import { Compass, Users, Wheat, Mountain, ShieldCheck, Sparkles, Clock, CheckCircle2, Award, Gem, Lock } from 'lucide-react';

interface ExpeditionTabProps {
  activeExpedition: ActiveExpedition | null;
  idleCultists: number;
  food: number;
  stone: number;
  relics: Record<string, AbyssalRelic>;
  expeditionsCompleted: number;
  onLaunchExpedition: (destination: ExpeditionDestination) => void;
}

export const ExpeditionTab: React.FC<ExpeditionTabProps> = ({
  activeExpedition,
  idleCultists,
  food,
  stone,
  relics,
  expeditionsCompleted,
  onLaunchExpedition
}) => {
  const relicList = Object.values(relics);
  const unlockedRelicsCount = relicList.filter((r) => r.unlocked).length;

  const tierColors: Record<string, { badge: string; border: string; text: string }> = {
    rare: { badge: 'bg-blue-950/80 text-blue-300 border-blue-500/50', border: 'border-blue-500/40', text: 'text-blue-300' },
    epic: { badge: 'bg-purple-950/80 text-purple-300 border-purple-500/50', border: 'border-purple-500/50', text: 'text-purple-300' },
    legendary: { badge: 'bg-amber-950/80 text-amber-300 border-amber-500/50', border: 'border-amber-500/60', text: 'text-amber-300' },
    cosmic: { badge: 'bg-pink-950/80 text-pink-300 border-pink-500/60', border: 'border-pink-500/70', text: 'text-pink-300' }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-950/80 via-[#181329] to-teal-950/80 border border-teal-500/50 rounded-xl p-4 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-teal-950/80 border border-teal-400 text-teal-300 shadow-[0_0_15px_rgba(20,184,166,0.3)]">
            <Compass className="w-7 h-7 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold text-teal-300 tracking-wider">
                ✦ 深淵遠征航道 (DIMENSIONAL EXPEDITIONS) ✦
              </span>
            </div>
            <h3 className="font-cinzel text-base md:text-lg font-bold text-white tracking-wide mt-0.5">
              派遣信徒開拓異界 ✦ 搜尋失落遺物
            </h3>
            <p className="text-xs text-[#8d99ae] mt-0.5">
              耗費口糧裝備空閒信徒，深入地脈與星界廢墟，帶回珍奇資源與提供永久全域被動的【深淵遺物】。
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 text-xs font-mono bg-[#0c0d16] border border-[#212438] p-2.5 rounded-lg shrink-0">
          <span className="text-[#8d99ae]">
            已探索歸來: <strong className="text-teal-300">{expeditionsCompleted}</strong> 次
          </span>
          <span className="text-[#484d66]">|</span>
          <span className="text-[#8d99ae]">
            已收藏遺物: <strong className="text-amber-300">{unlockedRelicsCount}</strong> / {relicList.length}
          </span>
        </div>
      </div>

      {/* Active Expedition Progress Card (If an expedition is underway) */}
      {activeExpedition && (
        <div className="bg-gradient-to-r from-teal-950/90 via-[#121c29] to-[#121422] border-2 border-teal-400/80 rounded-xl p-4 flex flex-col gap-2.5 shadow-[0_0_20px_rgba(20,184,166,0.25)] animate-in fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-ping" />
              <span className="font-cinzel font-bold text-white text-sm">
                遠征隊正在前線探索：【{activeExpedition.destinationName}】
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="text-teal-300 font-bold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-teal-400" />
                預計剩餘：{Math.ceil(activeExpedition.timeLeft)} 秒
              </span>
            </div>
          </div>

          <div className="w-full h-2 bg-[#0c1017] rounded-full overflow-hidden border border-[#1e2a38]">
            <div
              className="h-full bg-gradient-to-r from-teal-400 to-cyan-400 transition-all duration-300"
              style={{
                width: `${Math.max(0, Math.min(100, ((activeExpedition.duration - activeExpedition.timeLeft) / activeExpedition.duration) * 100))}%`
              }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[#8d99ae]">
            <span>
              已指派信徒：<strong className="text-amber-300">{activeExpedition.cultistsSent} 位</strong>（探索期間專注執勤）
            </span>
            <span className="text-cyan-300">
              探險隊訊號暢通，靜待滿載歸來...
            </span>
          </div>
        </div>
      )}

      {/* Destination Grid */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h4 className="text-xs uppercase font-mono font-bold text-[#8d99ae] tracking-wider flex items-center gap-2">
            <span>探索星圖航道 (EXPEDITION DESTINATIONS)</span>
            <span className="text-[11px] text-[#ffb703] font-normal">
              (當前空閒信徒: {idleCultists} 位)
            </span>
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {EXPEDITION_DESTINATIONS.map((dest) => {
            const canAfford =
              idleCultists >= dest.requiredCultists &&
              food >= dest.foodCost &&
              (!dest.stoneCost || stone >= dest.stoneCost) &&
              !activeExpedition;

            const isOut = activeExpedition?.destinationId === dest.id;

            return (
              <div
                key={dest.id}
                className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 transition-all ${
                  isOut
                    ? 'bg-[#101b24] border-teal-400 shadow-md'
                    : canAfford
                    ? 'bg-[#151824] border-[#2c3248] hover:border-teal-500/70'
                    : 'bg-[#12141f] border-[#222536] opacity-70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#202538] pb-2">
                    <div>
                      <h4 className="font-cinzel font-bold text-white text-sm">
                        {dest.name}
                      </h4>
                      <span className="text-[10px] font-mono text-teal-300 block">
                        {dest.dimension}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#ffd166] px-2 py-0.5 rounded bg-black/50 border border-amber-500/30">
                      ⏱ {dest.duration} 秒
                    </span>
                  </div>

                  <p className="text-xs text-[#8d99ae] mt-2 leading-relaxed">
                    {dest.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 mt-2 text-[10px] font-mono">
                    <span className="text-purple-300 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-800">
                      基礎收穫: +{dest.baseResourceRewards.devotion} 信仰, +{dest.baseResourceRewards.stone} 黑石, +{dest.baseResourceRewards.knowledge} 知識
                      {dest.baseResourceRewards.blood ? `, +${dest.baseResourceRewards.blood} 血液` : ''}
                    </span>
                    <span className="text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800">
                      遺物掉落率: {Math.round(dest.dropChance * 100)}%
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#1e2335] flex items-center justify-between">
                  <div className="text-[11px] font-mono flex items-center gap-2 text-[#8d99ae]">
                    <span className={idleCultists >= dest.requiredCultists ? 'text-white' : 'text-red-400'}>
                      需求信徒: {dest.requiredCultists}
                    </span>
                    <span className={food >= dest.foodCost ? 'text-emerald-400' : 'text-red-400'}>
                      口糧: {dest.foodCost}
                    </span>
                    {dest.stoneCost && (
                      <span className={stone >= dest.stoneCost ? 'text-slate-300' : 'text-red-400'}>
                        黑石: {dest.stoneCost}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => onLaunchExpedition(dest)}
                    disabled={!canAfford}
                    className="px-4 py-1.5 rounded-lg bg-teal-900/80 hover:bg-teal-800 border border-teal-400 text-xs font-bold text-teal-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all shadow-sm"
                  >
                    {isOut ? '探索中...' : activeExpedition ? '遠征隊忙碌' : '出發遠征'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Relics Vault Section */}
      <div className="bg-[#12141d] border border-[#262a3d] rounded-xl p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-[#222538] pb-2">
          <div className="flex items-center gap-2">
            <Gem className="w-4 h-4 text-amber-400" />
            <h4 className="font-cinzel text-sm font-bold text-white tracking-wide">
              深淵遺物聖匣 (ABYSSAL RELICS VAULT)
            </h4>
          </div>
          <span className="text-xs font-mono text-emerald-400 font-bold">
            全域被動永久生效中
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {relicList.map((relic) => {
            const styling = tierColors[relic.tier] || tierColors.rare;

            return (
              <div
                key={relic.id}
                className={`rounded-xl border p-3 flex flex-col justify-between gap-2 transition-all ${
                  relic.unlocked
                    ? `bg-[#151826] ${styling.border} shadow-[0_0_12px_rgba(255,183,3,0.15)]`
                    : 'bg-[#0f111a] border-[#1d202e] opacity-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-cinzel font-bold text-xs md:text-sm text-white">
                      {relic.name}
                    </span>
                    <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded border font-bold ${styling.badge}`}>
                      {relic.tier.toUpperCase()}
                    </span>
                  </div>

                  {relic.unlocked ? (
                    <>
                      <p className="text-[11px] text-[#8d99ae] mt-1 line-clamp-2">
                        {relic.description}
                      </p>
                      <div className="mt-2 text-[11px] font-mono text-[#70e000] font-bold bg-[#0c0e18] p-1.5 rounded border border-[#1f2438]">
                        ✦ {relic.passiveEffect}
                      </div>
                    </>
                  ) : (
                    <div className="py-4 text-center text-xs font-mono text-[#555d78] flex flex-col items-center gap-1">
                      <Lock className="w-4 h-4" />
                      <span>探索未知維度以尋獲</span>
                    </div>
                  )}
                </div>

                <div className="pt-1.5 border-t border-[#1b1f2e] text-[10px] font-mono text-[#8d99ae] flex items-center justify-between">
                  <span>{relic.title}</span>
                  {relic.unlocked && <span className="text-emerald-400 font-bold">✓ 啟動中</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
