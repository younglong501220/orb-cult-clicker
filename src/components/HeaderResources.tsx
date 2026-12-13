import React from 'react';
import { Volume2, VolumeX, Sparkles, Users, Wheat, Mountain, BookOpen, Droplet, Settings, Music, Trophy, Zap, Clock } from 'lucide-react';
import { ProductionRates, ActiveBuff } from '../types/game';

interface HeaderResourcesProps {
  devotion: number;
  cultists: number;
  maxCultists: number;
  idleCultists: number;
  food: number;
  stone: number;
  knowledge: number;
  blood: number;
  rates: ProductionRates;
  resourceCaps?: {
    devotion: number;
    food: number;
    stone: number;
  };
  equippedTitle: string;
  activeBuffs: ActiveBuff[];
  activeTotemAuras?: import('../types/game').ActiveTotemAura[];
  unclaimedAchievementsCount: number;
  onOpenAchievements: () => void;
  audioMuted: boolean;
  ambientMuted: boolean;
  onToggleAudio: () => void;
  onToggleAmbient: () => void;
  onOpenSettings: () => void;
  saveIndicator: boolean;
}

export const HeaderResources: React.FC<HeaderResourcesProps> = ({
  devotion,
  cultists,
  maxCultists,
  idleCultists,
  food,
  stone,
  knowledge,
  blood,
  rates,
  resourceCaps,
  equippedTitle,
  activeBuffs,
  activeTotemAuras = [],
  unclaimedAchievementsCount,
  onOpenAchievements,
  audioMuted,
  ambientMuted,
  onToggleAudio,
  onToggleAmbient,
  onOpenSettings,
  saveIndicator
}) => {
  const formatNum = (val: number) => {
    if (val >= 1_000_000) return (val / 1_000_000).toFixed(2) + 'M';
    if (val >= 10_000) return (val / 1_000).toFixed(1) + 'k';
    return Math.floor(val).toLocaleString();
  };

  const formatRate = (rate: number) => {
    if (rate === 0) return '+0/秒';
    const sign = rate > 0 ? '+' : '';
    if (Math.abs(rate) >= 100) return `${sign}${rate.toFixed(0)}/秒`;
    return `${sign}${rate.toFixed(1)}/秒`;
  };

  return (
    <div className="flex flex-col z-30 select-none shadow-lg">
      <header className="bg-[#0b0d14] border-b-2 border-[#222533] px-3 py-2 flex items-center justify-between flex-wrap gap-2">
        {/* Brand logo & Equipped Title */}
        <div className="flex items-center gap-2.5 pl-1">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-800 to-violet-400 p-0.5 shadow-[0_0_12px_#9d4edd] flex items-center justify-center shrink-0">
            <div className="w-3 h-3 rounded-full bg-white animate-pulse" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-cinzel text-xs md:text-sm font-extrabold tracking-widest text-[#e0aaff]">
                秘球教團
              </span>
              {equippedTitle && (
                <span className="px-2 py-0.2 rounded-full bg-gradient-to-r from-amber-950/80 to-purple-950/80 border border-amber-400/60 text-[10px] font-bold text-amber-300 font-cinzel shadow-[0_0_8px_rgba(255,183,3,0.3)]">
                  【{equippedTitle}】
                </span>
              )}
            </div>
            <span className="text-[9px] text-[#8d99ae] tracking-wider uppercase font-sans">
              ORB CULT CLICKER
            </span>
          </div>
        </div>

        {/* Resource Badges */}
        <div className="flex items-center flex-wrap gap-2 md:gap-3.5 justify-center flex-1 mx-2">
          {/* Devotion (信仰) */}
          <div
            className={`border px-2.5 py-1 rounded-lg flex items-center gap-2 min-w-[110px] transition-all ${
              resourceCaps && devotion >= resourceCaps.devotion
                ? 'bg-[#181329] border-purple-500/60 shadow-[0_0_10px_rgba(168,85,247,0.2)]'
                : 'bg-[#141622] border-[#2c3045]'
            }`}
            title={
              resourceCaps && devotion >= resourceCaps.devotion
                ? '已達信仰儲存上限！溢出產量將自動轉化為極微量【深淵知識】'
                : undefined
            }
          >
            <div className="p-1 rounded bg-purple-950/70 text-purple-300">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] text-[#8d99ae] uppercase font-bold tracking-wider">信仰 Devotion</span>
                {resourceCaps && devotion >= resourceCaps.devotion && (
                  <span className="text-[8px] text-cyan-300 font-mono font-bold bg-cyan-950/90 border border-cyan-500/50 px-1 py-0.2 rounded animate-pulse">
                    溢出轉化
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-1">
                <span className={`text-sm md:text-base font-bold tracking-wide ${resourceCaps && devotion >= resourceCaps.devotion ? 'text-[#e0aaff]' : 'text-white'}`}>
                  {formatNum(devotion)}
                </span>
                {resourceCaps && (
                  <span className="text-[10px] text-[#8d99ae]">
                    /{formatNum(resourceCaps.devotion)}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-[#70e000] font-semibold">
                {formatRate(rates.devotion)}
              </span>
            </div>
          </div>

          {/* Cultists (信徒) */}
          <div className="bg-[#141622] border border-[#2c3045] px-2.5 py-1 rounded-lg flex items-center gap-2 min-w-[105px]">
            <div className="p-1 rounded bg-amber-950/70 text-amber-300">
              <Users className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-[#8d99ae] uppercase font-bold tracking-wider">信徒 Cultists</span>
              <span className="text-sm md:text-base font-bold text-white tracking-wide">
                {cultists} <span className="text-xs text-[#8d99ae]">/ {maxCultists}</span>
              </span>
              <span className={`text-[10px] font-semibold ${idleCultists > 0 ? 'text-[#ffb703]' : 'text-[#8d99ae]'}`}>
                閒置: {idleCultists}
              </span>
            </div>
          </div>

          {/* Food (糧食) */}
          <div
            className={`border px-2.5 py-1 rounded-lg flex items-center gap-2 min-w-[105px] transition-all ${
              resourceCaps && food >= resourceCaps.food
                ? 'bg-[#151c19] border-emerald-500/60 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                : 'bg-[#141622] border-[#2c3045]'
            }`}
            title={
              resourceCaps && food >= resourceCaps.food
                ? '已達糧食儲備上限！溢出產量將自動轉化為極微量【深淵知識】'
                : undefined
            }
          >
            <div className="p-1 rounded bg-emerald-950/70 text-emerald-300">
              <Wheat className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] text-[#8d99ae] uppercase font-bold tracking-wider">貢品 Food</span>
                {resourceCaps && food >= resourceCaps.food && (
                  <span className="text-[8px] text-cyan-300 font-mono font-bold bg-cyan-950/90 border border-cyan-500/50 px-1 py-0.2 rounded animate-pulse">
                    溢出轉化
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-1">
                <span className={`text-sm md:text-base font-bold tracking-wide ${resourceCaps && food >= resourceCaps.food ? 'text-emerald-300' : 'text-white'}`}>
                  {formatNum(food)}
                </span>
                {resourceCaps && (
                  <span className="text-[10px] text-[#8d99ae]">
                    /{formatNum(resourceCaps.food)}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-[#70e000] font-semibold">
                {formatRate(rates.food)}
              </span>
            </div>
          </div>

          {/* Blackstone (黑石) */}
          <div
            className={`border px-2.5 py-1 rounded-lg flex items-center gap-2 min-w-[105px] transition-all ${
              resourceCaps && stone >= resourceCaps.stone
                ? 'bg-[#191c26] border-slate-500/60 shadow-[0_0_10px_rgba(148,163,184,0.2)]'
                : 'bg-[#141622] border-[#2c3045]'
            }`}
            title={
              resourceCaps && stone >= resourceCaps.stone
                ? '已達黑石儲備上限！溢出產量將自動轉化為極微量【深淵知識】'
                : undefined
            }
          >
            <div className="p-1 rounded bg-slate-900 text-slate-300">
              <Mountain className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] text-[#8d99ae] uppercase font-bold tracking-wider">黑石 Stone</span>
                {resourceCaps && stone >= resourceCaps.stone && (
                  <span className="text-[8px] text-cyan-300 font-mono font-bold bg-cyan-950/90 border border-cyan-500/50 px-1 py-0.2 rounded animate-pulse">
                    溢出轉化
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-1">
                <span className={`text-sm md:text-base font-bold tracking-wide ${resourceCaps && stone >= resourceCaps.stone ? 'text-slate-200' : 'text-white'}`}>
                  {formatNum(stone)}
                </span>
                {resourceCaps && (
                  <span className="text-[10px] text-[#8d99ae]">
                    /{formatNum(resourceCaps.stone)}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-[#70e000] font-semibold">
                {formatRate(rates.stone)}
              </span>
            </div>
          </div>

          {/* Forbidden Knowledge (禁忌知識) */}
          <div
            className="bg-[#141622] border border-[#2c3045] px-2.5 py-1 rounded-lg flex items-center gap-2 min-w-[105px]"
            title="深淵禁忌知識：用於解鎖儀式與研究；當信仰、貢品或黑石滿載時，溢出部分將持續轉化為此知識！"
          >
            <div className="p-1 rounded bg-cyan-950/70 text-cyan-300">
              <BookOpen className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-[#8d99ae] uppercase font-bold tracking-wider">知識 Knowledge</span>
              <span className="text-sm md:text-base font-bold text-cyan-200 tracking-wide">
                {formatNum(knowledge)}
              </span>
              <span className="text-[10px] text-[#70e000] font-semibold">
                {formatRate(rates.knowledge)}
              </span>
            </div>
          </div>

          {/* Abyssal Blood (深淵之血) */}
          {(blood > 0 || knowledge >= 20) && (
            <div className="bg-[#1a1219] border border-red-950/80 px-2.5 py-1 rounded-lg flex items-center gap-2 min-w-[100px]">
              <div className="p-1 rounded bg-red-950 text-red-400">
                <Droplet className="w-3.5 h-3.5 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-red-400 uppercase font-bold tracking-wider">深淵之血 Blood</span>
                <span className="text-sm md:text-base font-bold text-red-200 tracking-wide">
                  {formatNum(blood)}
                </span>
                <span className="text-[10px] text-red-400 font-semibold">
                  {formatRate(rates.blood)}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 pr-1">
          {saveIndicator && (
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 animate-pulse mr-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              已存檔
            </span>
          )}

          {/* Achievements Fast Button */}
          <button
            onClick={onOpenAchievements}
            title="查看成就面板"
            className="relative p-2 rounded-lg border bg-gradient-to-r from-amber-950/60 to-purple-950/60 border-amber-500/50 text-amber-300 hover:scale-105 transition-all cursor-pointer"
          >
            <Trophy className="w-4 h-4" />
            {unclaimedAchievementsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[9px] font-bold flex items-center justify-center animate-bounce">
                {unclaimedAchievementsCount}
              </span>
            )}
          </button>

          <button
            onClick={onToggleAudio}
            title={audioMuted ? '開啟音效' : '靜音音效'}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              audioMuted
                ? 'bg-[#181b26] border-[#2a2d3e] text-[#8d99ae] hover:text-white'
                : 'bg-purple-950/50 border-purple-500/50 text-[#c77dff] hover:bg-purple-900/60'
            }`}
          >
            {audioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onToggleAmbient}
            title={ambientMuted ? '開啟深淵背景冥想音' : '關閉深淵冥想音'}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              ambientMuted
                ? 'bg-[#181b26] border-[#2a2d3e] text-[#8d99ae] hover:text-white'
                : 'bg-cyan-950/50 border-cyan-500/50 text-cyan-300 hover:bg-cyan-900/60'
            }`}
          >
            <Music className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenSettings}
            title="教團設置與記錄"
            className="p-2 rounded-lg border bg-[#181b26] border-[#2a2d3e] text-[#8d99ae] hover:text-white hover:bg-[#222533] transition-all cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Active Buffs & Totem Auras Bar */}
      {(activeBuffs.length > 0 || activeTotemAuras.length > 0) && (
        <div className="bg-gradient-to-r from-purple-950/90 via-[#18112d] to-amber-950/90 border-b border-purple-500/40 px-3 py-1 flex items-center gap-2 overflow-x-auto text-[11px] font-mono">
          <span className="text-amber-300 font-bold flex items-center gap-1 shrink-0">
            <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            深淵增益光環:
          </span>
          <div className="flex items-center gap-2 overflow-x-auto py-0.5">
            {activeBuffs.map((b) => (
              <span
                key={b.id}
                className="px-2 py-0.5 rounded-full bg-black/60 border border-purple-400/50 text-purple-200 flex items-center gap-1.5 whitespace-nowrap shadow-sm"
              >
                <span className="text-amber-300 font-bold">{b.name}</span>
                <span className="text-emerald-400 font-bold">
                  +{Math.round((b.multiplier - 1) * 100)}%
                </span>
                <span className="text-[10px] text-[#8d99ae] flex items-center gap-0.5">
                  <Clock className="w-2.5 h-2.5" />
                  {Math.ceil(b.timeLeft)}s
                </span>
              </span>
            ))}
            {activeTotemAuras.map((ta) => (
              <span
                key={ta.id}
                className="px-2 py-0.5 rounded-full bg-amber-950/80 border border-amber-400/60 text-amber-200 flex items-center gap-1.5 whitespace-nowrap shadow-sm"
              >
                <span className="text-white font-bold">【{ta.name}】</span>
                <span className="text-[10px] text-amber-300 flex items-center gap-0.5">
                  <Clock className="w-2.5 h-2.5" />
                  {Math.ceil(ta.timeLeft)}s
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
