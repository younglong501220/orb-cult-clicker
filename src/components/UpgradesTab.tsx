import React, { useState } from 'react';
import { UpgradeLevel } from '../types/game';
import { Zap, Sparkles, BookOpen, Flame, Compass, Crosshair, Atom, Cpu, Radio, Orbit, Activity } from 'lucide-react';

interface UpgradesTabProps {
  devotion: number;
  knowledge: number;
  stone: number;
  blood: number;
  upgrades: Record<string, UpgradeLevel>;
  frenzyActive: boolean;
  frenzyTimeLeft: number;
  frenzyCost: number;
  autoGatherPulsePerSec: number;
  autoCritEnabled: boolean;
  autoAbsorbOmens: boolean;
  clickPower: number;
  onBuyUpgrade: (upgradeId: string) => void;
  onTriggerFrenzy: () => void;
}

export const UpgradesTab: React.FC<UpgradesTabProps> = ({
  devotion,
  knowledge,
  stone,
  blood,
  upgrades,
  frenzyActive,
  frenzyTimeLeft,
  frenzyCost,
  autoGatherPulsePerSec,
  autoCritEnabled,
  autoAbsorbOmens,
  clickPower,
  onBuyUpgrade,
  onTriggerFrenzy
}) => {
  const [activeBranch, setActiveBranch] = useState<'all' | 'classic' | 'automation'>('all');

  const iconMap: Record<string, React.ReactNode> = {
    clicker: <Sparkles className="w-5 h-5 text-purple-400" />,
    farming: <SproutIcon className="w-5 h-5 text-emerald-400" />,
    mining: <Compass className="w-5 h-5 text-slate-300" />,
    wisdom: <BookOpen className="w-5 h-5 text-cyan-400" />,
    crit: <Crosshair className="w-5 h-5 text-amber-400" />,
    alchemy: <Atom className="w-5 h-5 text-red-400" />,
    auto_siphon: <Cpu className="w-5 h-5 text-cyan-300 animate-pulse" />,
    auto_golem: <Activity className="w-5 h-5 text-purple-300" />,
    auto_omen_net: <Orbit className="w-5 h-5 text-amber-300 animate-spin" />,
    auto_overload: <Radio className="w-5 h-5 text-pink-400 animate-pulse" />
  };

  const allUpgradeList = Object.values(upgrades);
  const filteredList = allUpgradeList.filter((up) => {
    if (activeBranch === 'all') return true;
    if (activeBranch === 'automation') return up.category === 'automation';
    return up.category !== 'automation';
  });

  const estimatedAutoDps = autoGatherPulsePerSec * clickPower;

  return (
    <div className="flex flex-col gap-4">
      {/* Active Ritual Spotlight: Frenzy Whispers */}
      <div className="bg-gradient-to-r from-purple-950/70 via-[#181329] to-red-950/70 border border-purple-500/50 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-lg bg-red-950/80 border border-red-500 text-red-400">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-white text-base">【狂熱爆發】法球低語</h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-red-950/80 text-red-300 border border-red-500/60 font-bold">
                15 秒 3倍產量
              </span>
            </div>
            <p className="text-xs text-[#8d99ae] mt-1">
              喚起法球深層靈能，所有信仰產量暴增 3 倍，考驗全體教徒的意志。
            </p>
            <div className="text-xs font-mono text-amber-400 mt-1">
              消耗: {frenzyCost} 信仰
            </div>
          </div>
        </div>

        <button
          onClick={onTriggerFrenzy}
          disabled={frenzyActive || devotion < frenzyCost}
          className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap self-end sm:self-center ${
            frenzyActive
              ? 'bg-red-950 border border-red-500 text-red-300 opacity-80 cursor-not-allowed animate-pulse'
              : devotion >= frenzyCost
              ? 'bg-gradient-to-r from-red-800 to-purple-800 hover:from-red-700 hover:to-purple-700 border border-amber-400/80 text-amber-200 shadow-[0_0_15px_rgba(255,183,3,0.4)]'
              : 'bg-[#181b26] border border-[#2a2d3e] text-[#8d99ae] opacity-40 cursor-not-allowed'
          }`}
        >
          {frenzyActive ? `爆發中 (${Math.ceil(frenzyTimeLeft)}s)` : '啟動狂熱'}
        </button>
      </div>

      {/* Automation Status Card (If player has any automation unlocked) */}
      <div className="bg-[#121624] border border-cyan-500/40 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-500/60 text-cyan-300">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-xs md:text-sm font-cinzel">
                深淵自動化核心狀態
              </span>
              <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-400/50">
                AUTOMATION ACTIVE
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-mono text-[#8d99ae] mt-0.5">
              <span>
                自動脈衝: <strong className="text-cyan-300">{autoGatherPulsePerSec} 次/秒</strong>
              </span>
              <span>
                估算自動產率: <strong className="text-emerald-400">+{estimatedAutoDps}/秒 信仰</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-mono">
          <span className={`px-2 py-0.5 rounded border ${autoCritEnabled ? 'bg-purple-950/80 text-purple-300 border-purple-500/50' : 'bg-[#10121c] text-[#555d78] border-[#222536]'}`}>
            {autoCritEnabled ? '✦ 自動暴擊已激活' : '✧ 未解鎖自動暴擊'}
          </span>
          <span className={`px-2 py-0.5 rounded border ${autoAbsorbOmens ? 'bg-amber-950/80 text-amber-300 border-amber-500/50' : 'bg-[#10121c] text-[#555d78] border-[#222536]'}`}>
            {autoAbsorbOmens ? '✦ 自動牽引異象' : '✧ 未解鎖自動牽引'}
          </span>
        </div>
      </div>

      {/* Branch Tabs Filter */}
      <div className="flex items-center justify-between flex-wrap gap-2 pt-1">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveBranch('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              activeBranch === 'all'
                ? 'bg-purple-900 border border-purple-400 text-purple-100 shadow-[0_0_10px_rgba(157,78,221,0.4)]'
                : 'bg-[#151824] border border-[#26293a] text-[#8d99ae] hover:text-white'
            }`}
          >
            全部儀式科技
          </button>

          <button
            onClick={() => setActiveBranch('automation')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
              activeBranch === 'automation'
                ? 'bg-cyan-900 border border-cyan-400 text-cyan-100 shadow-[0_0_12px_rgba(76,201,240,0.5)]'
                : 'bg-[#151824] border border-[#26293a] text-cyan-300/80 hover:text-cyan-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>自動化與深淵研究 (知識分支)</span>
          </button>

          <button
            onClick={() => setActiveBranch('classic')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              activeBranch === 'classic'
                ? 'bg-purple-900 border border-purple-400 text-purple-100 shadow-[0_0_10px_rgba(157,78,221,0.4)]'
                : 'bg-[#151824] border border-[#26293a] text-[#8d99ae] hover:text-white'
            }`}
          >
            經典教團儀式
          </button>
        </div>
      </div>

      {/* Rituals & Technology List */}
      <div className="flex flex-col gap-2.5">
        {filteredList.map((up) => {
          const canAfford =
            devotion >= up.costDevotion &&
            knowledge >= up.costKnowledge &&
            (!up.costStone || stone >= up.costStone) &&
            (!up.costBlood || blood >= up.costBlood);

          const isMaxed = up.maxLevel !== undefined && up.level >= up.maxLevel;
          const isAutomation = up.category === 'automation';

          return (
            <div
              key={up.id}
              className={`border rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-colors ${
                isAutomation
                  ? canAfford
                    ? 'bg-gradient-to-r from-[#111928] to-[#141624] border-cyan-500/50 hover:border-cyan-400 shadow-[0_0_10px_rgba(76,201,240,0.15)]'
                    : 'bg-[#101420] border-[#1f283d]'
                  : canAfford
                  ? 'bg-[#151824] border-[#383d57] hover:border-purple-500/70'
                  : 'bg-[#151824] border-[#222536]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg border ${isAutomation ? 'bg-[#0b101c] border-cyan-500/40 text-cyan-300' : 'bg-[#0e1017] border-[#232738]'}`}>
                  {iconMap[up.id] || <Zap className="w-5 h-5 text-purple-400" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-sm">{up.name}</h4>
                    {isAutomation && (
                      <span className="text-[10px] font-mono font-bold text-cyan-300 px-1.5 py-0.2 rounded bg-cyan-950/80 border border-cyan-500/50">
                        自動化設施
                      </span>
                    )}
                    <span className="text-xs font-mono font-bold text-[#c77dff] px-1.5 py-0.5 rounded bg-purple-950/60 border border-purple-800">
                      Lv. {up.level} {up.maxLevel ? `/ ${up.maxLevel}` : ''}
                    </span>
                  </div>
                  <p className="text-xs text-[#8d99ae] mt-0.5">{up.description}</p>
                  <p className="text-[11px] text-[#70e000] font-mono mt-0.5">{up.subtitle}</p>
                </div>
              </div>

              {/* Price & Action */}
              <div className="flex flex-col sm:items-end gap-1.5 self-end sm:self-center w-full sm:w-auto">
                {!isMaxed ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                      {up.costDevotion > 0 && (
                        <span className={devotion >= up.costDevotion ? 'text-[#c77dff]' : 'text-red-400'}>
                          信仰: {up.costDevotion}
                        </span>
                      )}
                      {up.costKnowledge > 0 && (
                        <span className={knowledge >= up.costKnowledge ? 'text-cyan-400 font-bold' : 'text-red-400 font-bold'}>
                          知識: {up.costKnowledge}
                        </span>
                      )}
                      {up.costStone && up.costStone > 0 && (
                        <span className={stone >= up.costStone ? 'text-slate-300' : 'text-red-400'}>
                          黑石: {up.costStone}
                        </span>
                      )}
                      {up.costBlood && up.costBlood > 0 && (
                        <span className={blood >= up.costBlood ? 'text-red-400' : 'text-red-600'}>
                          血: {up.costBlood}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => onBuyUpgrade(up.id)}
                      disabled={!canAfford}
                      className={`w-full sm:w-auto px-4 py-1.5 rounded-lg border disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold transition-all cursor-pointer ${
                        isAutomation
                          ? 'bg-cyan-900/80 hover:bg-cyan-800 border-cyan-400 text-cyan-100 shadow-[0_0_10px_rgba(76,201,240,0.4)]'
                          : 'bg-purple-900/70 hover:bg-purple-800 border-purple-500/50 text-purple-100'
                      }`}
                    >
                      研習升級
                    </button>
                  </>
                ) : (
                  <span className="text-xs font-mono font-bold text-emerald-400 px-3 py-1 bg-emerald-950/60 border border-emerald-500/40 rounded">
                    已達極限
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

function SproutIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4.1.9-4.9 2z" />
    </svg>
  );
}
