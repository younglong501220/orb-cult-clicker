import React from 'react';
import { OfflineEarnings } from '../types/game';
import { Sparkles, Users, Wheat, Mountain, BookOpen, Droplet, Clock, CheckCircle } from 'lucide-react';

interface OfflineProgressModalProps {
  earnings: OfflineEarnings | null;
  onClaim: () => void;
}

export const OfflineProgressModal: React.FC<OfflineProgressModalProps> = ({
  earnings,
  onClaim
}) => {
  if (!earnings) return null;

  const formatDuration = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);

    const parts = [];
    if (hours > 0) parts.push(`${hours} 小時`);
    if (minutes > 0 || hours > 0) parts.push(`${minutes} 分鐘`);
    parts.push(`${seconds} 秒`);
    return parts.join(' ');
  };

  const formatNum = (val: number) => {
    if (val >= 1_000_000) return (val / 1_000_000).toFixed(2) + 'M';
    if (val >= 10_000) return (val / 1_000).toFixed(1) + 'k';
    return Math.floor(val).toLocaleString();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-300 select-none">
      <div className="bg-gradient-to-b from-[#1b142d] via-[#121321] to-[#0a0b12] border-2 border-purple-500/80 rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-[0_0_60px_rgba(157,78,221,0.5)] flex flex-col gap-4 text-white">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-[#2d2448] pb-3">
          <div className="p-2.5 rounded-xl bg-purple-950/80 border border-purple-400/50 text-[#c77dff] shadow-[0_0_15px_rgba(157,78,221,0.4)]">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono font-bold text-amber-400 tracking-wider">
              ✦ 教團沉眠甦醒 (ASTRAL RETURN) ✦
            </div>
            <h3 className="font-cinzel text-base md:text-lg font-bold text-[#e0aaff]">
              在離線期間，教徒未曾停歇供奉
            </h3>
          </div>
        </div>

        {/* Flavour Text & Time Badge */}
        <div className="flex items-center justify-between bg-[#0e101a] border border-[#23273a] px-3.5 py-2.5 rounded-xl text-xs">
          <span className="text-[#8d99ae] flex items-center gap-1.5 font-mono">
            <Clock className="w-4 h-4 text-amber-400" />
            離線沉眠時長：
          </span>
          <span className="font-bold text-amber-300 font-mono text-sm">
            {formatDuration(earnings.elapsedSeconds)}
          </span>
        </div>

        <p className="text-xs text-[#cbd5e1] italic leading-relaxed px-1">
          "當你的意識漫遊於星界深處，地下祭壇的燭火依舊搖曳。信徒們虔誠地跪伏於法球周圍，為教團採集並囤積了豐厚的物資供品..."
        </p>

        {/* Resources Harvested Grid */}
        <div className="grid grid-cols-2 gap-2.5 my-1">
          {/* Devotion */}
          <div className="bg-[#151726] border border-purple-900/60 p-2.5 rounded-xl flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-purple-950 text-purple-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-[#8d99ae] uppercase font-mono block">累積信仰</span>
              <span className="text-sm font-bold text-white font-mono">
                +{formatNum(earnings.devotion)}
              </span>
            </div>
          </div>

          {/* Food */}
          <div className="bg-[#151726] border border-emerald-950/60 p-2.5 rounded-xl flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-950 text-emerald-300">
              <Wheat className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-[#8d99ae] uppercase font-mono block">收穫口糧</span>
              <span className="text-sm font-bold text-white font-mono">
                +{formatNum(earnings.food)}
              </span>
            </div>
          </div>

          {/* Stone */}
          <div className="bg-[#151726] border border-slate-800 p-2.5 rounded-xl flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-slate-900 text-slate-300">
              <Mountain className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-[#8d99ae] uppercase font-mono block">開採黑石</span>
              <span className="text-sm font-bold text-white font-mono">
                +{formatNum(earnings.stone)}
              </span>
            </div>
          </div>

          {/* Knowledge */}
          <div className="bg-[#151726] border border-cyan-950/60 p-2.5 rounded-xl flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-950 text-cyan-300">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-[#8d99ae] uppercase font-mono block">抄錄知識</span>
              <span className="text-sm font-bold text-white font-mono">
                +{formatNum(earnings.knowledge)}
              </span>
            </div>
          </div>

          {/* Blood if any */}
          {earnings.blood > 0 && (
            <div className="bg-[#1a111a] border border-red-950/80 p-2.5 rounded-xl flex items-center gap-2.5 col-span-2">
              <div className="p-2 rounded-lg bg-red-950 text-red-400">
                <Droplet className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] text-red-400 uppercase font-mono block">提煉深淵之血</span>
                <span className="text-sm font-bold text-red-200 font-mono">
                  +{earnings.blood.toFixed(1)}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Claim Action Button */}
        <button
          onClick={onClaim}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-700 via-indigo-600 to-purple-700 hover:from-purple-600 hover:to-indigo-500 border border-purple-400 text-white font-cinzel font-bold text-xs md:text-sm tracking-wider shadow-[0_0_25px_rgba(157,78,221,0.6)] cursor-pointer transition-all flex items-center justify-center gap-2"
        >
          <CheckCircle className="w-4 h-4" />
          <span>將供奉物資納入教團法庫</span>
        </button>
      </div>
    </div>
  );
};
