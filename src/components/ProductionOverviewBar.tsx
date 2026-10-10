import React, { useState } from 'react';
import { DetailedProductionRates, WorkersState, AbyssalWeather, ActiveTotemAura } from '../types/game';
import {
  Sparkles,
  Wheat,
  Mountain,
  BookOpen,
  Droplet,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  FileSpreadsheet,
  X,
  ChevronRight,
  ShieldCheck,
  Flame,
  Info
} from 'lucide-react';

interface ProductionOverviewBarProps {
  rates: DetailedProductionRates;
  workers: WorkersState;
  weather: AbyssalWeather;
  activeTotemAuras: ActiveTotemAura[];
  foodStock: number;
  stoneStock: number;
  prayerMultiplier: number;
  farmMultiplier: number;
  mineMultiplier: number;
  scholarMultiplier: number;
  globalEchoMultiplier: number;
  autoGatherPulsePerSec: number;
  clickPower: number;
}

export const ProductionOverviewBar: React.FC<ProductionOverviewBarProps> = ({
  rates,
  workers,
  weather,
  activeTotemAuras,
  foodStock,
  stoneStock,
  prayerMultiplier,
  farmMultiplier,
  mineMultiplier,
  scholarMultiplier,
  globalEchoMultiplier,
  autoGatherPulsePerSec,
  clickPower
}) => {
  const [isLedgerOpen, setIsLedgerOpen] = useState(false);

  const formatRate = (val: number, decimals = 1) => {
    const sign = val > 0 ? '+' : '';
    if (Math.abs(val) < 0.05 && val !== 0) {
      return `${sign}${val.toFixed(2)}/s`;
    }
    return `${sign}${val.toFixed(decimals)}/s`;
  };

  const isFoodDeficit = rates.foodNet < 0;
  const isStoneDeficit = rates.stoneNet < 0;

  // Time until exhaustion if negative
  const foodExhaustionSec = isFoodDeficit && foodStock > 0 ? Math.ceil(foodStock / Math.abs(rates.foodNet)) : null;
  const stoneExhaustionSec = isStoneDeficit && stoneStock > 0 ? Math.ceil(stoneStock / Math.abs(rates.stoneNet)) : null;

  return (
    <>
      {/* Sleek Sub-Header Strip */}
      <div className="bg-[#090b12] border-b border-[#1c1f2e] px-3 py-1 flex items-center justify-between flex-wrap gap-2 text-xs font-mono select-none z-10 shadow-inner">
        {/* Left Side: Real-time Net Rates Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#101322] border border-[#25283d] text-[10px] text-[#8d99ae] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>深淵淨產概況</span>
          </div>

          {/* Devotion Net */}
          <div
            title={`祈禱信仰: +${rates.devotionPrayers.toFixed(1)}/s | 自動虹吸: +${rates.devotionAuto.toFixed(1)}/s`}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-purple-950/40 border border-purple-500/30 text-purple-200"
          >
            <Sparkles className="w-3 h-3 text-[#c77dff]" />
            <span className="text-[10px] text-[#8d99ae]">信仰</span>
            <span className="font-bold text-[#e0aaff]">
              {formatRate(rates.devotionNet)}
            </span>
          </div>

          {/* Food Net (Highlighting alchemy drain) */}
          <div
            title={`農夫毛產量: +${rates.foodGross.toFixed(1)}/s | 靈魂煉金消耗: -${rates.foodDrain.toFixed(1)}/s`}
            className={`flex items-center gap-1 px-2 py-0.5 rounded border transition-colors ${
              isFoodDeficit
                ? 'bg-red-950/70 border-red-500/70 text-red-300 animate-pulse'
                : 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
            }`}
          >
            <Wheat className={`w-3 h-3 ${isFoodDeficit ? 'text-red-400' : 'text-emerald-400'}`} />
            <span className="text-[10px] text-[#8d99ae]">糧食淨產</span>
            <span className={`font-bold flex items-center gap-0.5 ${isFoodDeficit ? 'text-red-400 font-extrabold' : 'text-emerald-300'}`}>
              {isFoodDeficit ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
              {formatRate(rates.foodNet)}
            </span>
            {rates.foodDrain > 0 && (
              <span className="text-[9px] text-[#8d99ae] hidden sm:inline">
                (扣煉金 -{rates.foodDrain.toFixed(1)})
              </span>
            )}
            {isFoodDeficit && foodExhaustionSec && (
              <span className="text-[9px] bg-red-900/90 text-white px-1 rounded font-bold">
                ⚠️ {foodExhaustionSec}s後耗盡
              </span>
            )}
          </div>

          {/* Stone Net (Highlighting alchemy drain) */}
          <div
            title={`礦工毛產量: +${rates.stoneGross.toFixed(1)}/s | 靈魂煉金消耗: -${rates.stoneDrain.toFixed(1)}/s`}
            className={`flex items-center gap-1 px-2 py-0.5 rounded border transition-colors ${
              isStoneDeficit
                ? 'bg-red-950/70 border-red-500/70 text-red-300 animate-pulse'
                : 'bg-slate-900/70 border-slate-700/50 text-slate-200'
            }`}
          >
            <Mountain className={`w-3 h-3 ${isStoneDeficit ? 'text-red-400' : 'text-slate-300'}`} />
            <span className="text-[10px] text-[#8d99ae]">黑石淨產</span>
            <span className={`font-bold flex items-center gap-0.5 ${isStoneDeficit ? 'text-red-400 font-extrabold' : 'text-slate-200'}`}>
              {isStoneDeficit ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
              {formatRate(rates.stoneNet)}
            </span>
            {rates.stoneDrain > 0 && (
              <span className="text-[9px] text-[#8d99ae] hidden sm:inline">
                (扣煉金 -{rates.stoneDrain.toFixed(1)})
              </span>
            )}
            {isStoneDeficit && stoneExhaustionSec && (
              <span className="text-[9px] bg-red-900/90 text-white px-1 rounded font-bold">
                ⚠️ {stoneExhaustionSec}s後耗盡
              </span>
            )}
          </div>

          {/* Knowledge Net */}
          <div
            title={`學者抄寫知識: +${rates.knowledgeNet.toFixed(1)}/s`}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-500/30 text-cyan-200"
          >
            <BookOpen className="w-3 h-3 text-cyan-400" />
            <span className="text-[10px] text-[#8d99ae]">知識</span>
            <span className="font-bold text-cyan-300">
              {formatRate(rates.knowledgeNet)}
            </span>
          </div>

          {/* Abyssal Blood Net */}
          {workers.alchemists > 0 && (
            <div
              title={`靈魂煉金師提煉: +${rates.bloodNet.toFixed(2)}/s`}
              className="flex items-center gap-1 px-2 py-0.5 rounded bg-red-950/50 border border-red-600/40 text-red-200"
            >
              <Droplet className="w-3 h-3 text-red-400 animate-pulse" />
              <span className="text-[10px] text-red-300">黑血</span>
              <span className="font-bold text-red-300">
                {formatRate(rates.bloodNet, 2)}
              </span>
            </div>
          )}
        </div>

        {/* Right Side: Ledger Analysis Details Button */}
        <button
          onClick={() => setIsLedgerOpen(true)}
          className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#131625] hover:bg-[#1f233a] border border-[#2e334d] hover:border-cyan-400 text-cyan-300 hover:text-white transition-all cursor-pointer text-[11px]"
        >
          <FileSpreadsheet className="w-3.5 h-3.5 text-cyan-400" />
          <span>收支大帳明細</span>
          <ChevronRight className="w-3 h-3 text-[#555d78]" />
        </button>
      </div>

      {/* Economic Ledger Detail Modal */}
      {isLedgerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#121420] border-2 border-[#2b3048] rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.8)]">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#21263d] bg-[#0c0e17]">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-500/50 text-cyan-300">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-cinzel text-base font-bold text-white flex items-center gap-2">
                    <span>深淵教團經濟收支大帳 (Abyssal Ledger)</span>
                  </h3>
                  <p className="text-xs text-[#8d99ae]">
                    即時計算各項資源的毛產、煉金損耗、全域倍率與淨增長速率
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsLedgerOpen(false)}
                className="p-1.5 rounded-lg bg-[#181b28] hover:bg-[#252a3f] text-[#8d99ae] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 text-xs font-mono">
              {/* Alert Banner if any Deficit */}
              {(isFoodDeficit || isStoneDeficit) && (
                <div className="bg-red-950/80 border border-red-500/80 rounded-xl p-3 flex items-start gap-3 text-red-200">
                  <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5 animate-bounce" />
                  <div>
                    <h4 className="font-bold text-sm text-red-300">
                      警告：教團當前處於物資赤字狀態！
                    </h4>
                    <p className="text-[11px] text-red-200/90 mt-0.5 leading-relaxed">
                      {isFoodDeficit && (
                        <span>
                          • 糧食每秒淨減少 {Math.abs(rates.foodNet).toFixed(1)} 單位
                          {foodExhaustionSec ? `（將在約 ${foodExhaustionSec} 秒後庫存告罄）` : ''}。
                        </span>
                      )}
                      {isStoneDeficit && (
                        <span className="block mt-0.5">
                          • 黑石每秒淨減少 {Math.abs(rates.stoneNet).toFixed(1)} 單位
                          {stoneExhaustionSec ? `（將在約 ${stoneExhaustionSec} 秒後庫存告罄）` : ''}。
                        </span>
                      )}
                      <span className="block text-amber-300 font-sans mt-1">
                        💡 建議：暫時減少【靈魂煉金師】配額，或在信徒分配中增加農夫與礦工人數！
                      </span>
                    </p>
                  </div>
                </div>
              )}

              {/* Resource Ledger Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* 1. Devotion Ledger */}
                <div className="bg-[#151827] border border-purple-500/40 rounded-xl p-3.5 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#22273e] pb-2">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#c77dff]" />
                        <span className="font-cinzel font-bold text-white text-sm">信仰 (Devotion)</span>
                      </div>
                      <span className="font-bold text-[#e0aaff] text-sm">
                        {formatRate(rates.devotionNet)}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5 mt-2.5 text-[11px] text-[#cbd5e1]">
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">祈禱信徒 ({workers.prayers} 人):</span>
                        <span className="text-white">+{rates.devotionPrayers.toFixed(1)}/s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">自動虹吸脈衝 ({autoGatherPulsePerSec}/s):</span>
                        <span className="text-cyan-300">+{rates.devotionAuto.toFixed(1)}/s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">祈禱倍率 (祭壇/遺物/光環):</span>
                        <span className="text-purple-300">x{prayerMultiplier.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">全域覺醒與天象倍率:</span>
                        <span className="text-amber-300">x{globalEchoMultiplier.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#1e2338] text-[10px] text-[#8d99ae] flex justify-between">
                    <span>扣除項: 無消耗損耗</span>
                    <span className="text-emerald-400 font-bold">100% 盈餘收納</span>
                  </div>
                </div>

                {/* 2. Food Ledger */}
                <div className="bg-[#151827] border border-emerald-500/40 rounded-xl p-3.5 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#22273e] pb-2">
                      <div className="flex items-center gap-2">
                        <Wheat className="w-4 h-4 text-emerald-400" />
                        <span className="font-cinzel font-bold text-white text-sm">口糧 (Food)</span>
                      </div>
                      <span className={`font-bold text-sm ${isFoodDeficit ? 'text-red-400' : 'text-emerald-300'}`}>
                        {formatRate(rates.foodNet)}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5 mt-2.5 text-[11px] text-[#cbd5e1]">
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">農夫毛產出 ({workers.farmers} 人):</span>
                        <span className="text-emerald-300">+{rates.foodGross.toFixed(1)}/s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">靈魂煉金消耗 ({workers.alchemists} 術士):</span>
                        <span className={rates.foodDrain > 0 ? 'text-red-400 font-bold' : 'text-slate-400'}>
                          -{rates.foodDrain.toFixed(1)}/s
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">溫室與肥料倍率:</span>
                        <span className="text-emerald-400">x{farmMultiplier.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#1e2338] text-[10px] text-[#8d99ae] flex justify-between">
                    <span>當前糧倉存量: {Math.floor(foodStock)}</span>
                    <span className={isFoodDeficit ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>
                      {isFoodDeficit ? '⚠️ 赤字衰減中' : '✓ 糧食充盈積累'}
                    </span>
                  </div>
                </div>

                {/* 3. Stone Ledger */}
                <div className="bg-[#151827] border border-slate-600/50 rounded-xl p-3.5 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#22273e] pb-2">
                      <div className="flex items-center gap-2">
                        <Mountain className="w-4 h-4 text-slate-300" />
                        <span className="font-cinzel font-bold text-white text-sm">黑石 (Black Stone)</span>
                      </div>
                      <span className={`font-bold text-sm ${isStoneDeficit ? 'text-red-400' : 'text-slate-200'}`}>
                        {formatRate(rates.stoneNet)}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5 mt-2.5 text-[11px] text-[#cbd5e1]">
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">礦工毛產出 ({workers.miners} 人):</span>
                        <span className="text-slate-200">+{rates.stoneGross.toFixed(1)}/s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">靈魂煉金消耗 ({workers.alchemists} 術士):</span>
                        <span className={rates.stoneDrain > 0 ? 'text-red-400 font-bold' : 'text-slate-400'}>
                          -{rates.stoneDrain.toFixed(1)}/s
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">礦梯與共鳴倍率:</span>
                        <span className="text-cyan-300">x{mineMultiplier.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#1e2338] text-[10px] text-[#8d99ae] flex justify-between">
                    <span>當前黑石存量: {Math.floor(stoneStock)}</span>
                    <span className={isStoneDeficit ? 'text-red-400 font-bold' : 'text-slate-300 font-bold'}>
                      {isStoneDeficit ? '⚠️ 赤字衰減中' : '✓ 穩定增儲'}
                    </span>
                  </div>
                </div>

                {/* 4. Knowledge & Blood Ledger */}
                <div className="bg-[#151827] border border-cyan-500/40 rounded-xl p-3.5 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#22273e] pb-2">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-cyan-400" />
                        <span className="font-cinzel font-bold text-white text-sm">知識與黑血</span>
                      </div>
                      <span className="font-bold text-cyan-300 text-sm">
                        {formatRate(rates.knowledgeNet)}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5 mt-2.5 text-[11px] text-[#cbd5e1]">
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">學者抄寫 ({workers.scholars} 人):</span>
                        <span className="text-cyan-300">+{rates.knowledgeNet.toFixed(1)}/s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">學者智慧倍率:</span>
                        <span className="text-cyan-400">x{scholarMultiplier.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8d99ae]">黑血提煉 ({workers.alchemists} 術士):</span>
                        <span className="text-red-400 font-bold">+{rates.bloodNet.toFixed(2)}/s</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#1e2338] text-[10px] text-[#8d99ae] flex justify-between">
                    <span>煉金產出效率: 每人 0.15 血/s</span>
                    <span className="text-cyan-300 font-bold">極稀有高級媒介</span>
                  </div>
                </div>
              </div>

              {/* Alchemy Production Rule Reference */}
              <div className="bg-[#0e101a] border border-[#22263a] rounded-xl p-3.5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-amber-300 font-bold">
                  <Info className="w-4 h-4 text-amber-400" />
                  <span>深淵靈魂煉金機制法則 (Alchemy Mechanics)</span>
                </div>
                <p className="text-[11px] text-[#8d99ae] leading-relaxed">
                  每指派一名<strong>【靈魂煉金師】</strong>，每秒會固定消耗 <strong>1.0 糧食</strong> 與 <strong>1.0 黑石</strong>，提煉出 <strong>0.15 單位純粹深淵之血</strong>。
                  若糧食或黑石存量降至 0，煉金產能將暫時停滯。請確保農夫與礦工的毛產量大於煉金消耗，方能維持可持續的深淵黑血生產鏈。
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-3.5 border-t border-[#21263d] bg-[#0c0e17] flex justify-end">
              <button
                onClick={() => setIsLedgerOpen(false)}
                className="px-5 py-2 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-purple-400 text-white font-bold text-xs cursor-pointer transition-all"
              >
                關閉收支大帳
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
