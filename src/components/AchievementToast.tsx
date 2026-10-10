import React from 'react';
import { Trophy, Sparkles } from 'lucide-react';
import { Achievement } from '../types/game';

interface AchievementToastProps {
  toast: Achievement | null;
  onClose: () => void;
  onOpenAchievements: () => void;
}

export const AchievementToast: React.FC<AchievementToastProps> = ({
  toast,
  onClose,
  onOpenAchievements
}) => {
  if (!toast) return null;

  return (
    <div
      onClick={() => {
        onOpenAchievements();
        onClose();
      }}
      className="fixed top-16 right-4 z-50 flex items-center gap-3 p-3.5 rounded-xl bg-gradient-to-r from-[#21163b] to-[#141224] border-2 border-amber-400/90 shadow-[0_0_30px_rgba(255,183,3,0.6)] cursor-pointer animate-in slide-in-from-top-4 duration-300 hover:scale-105 transition-transform"
    >
      <div className="p-2 rounded-lg bg-amber-950/80 border border-amber-400 text-amber-300">
        <Trophy className="w-5 h-5 animate-bounce" />
      </div>
      <div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-300 font-mono tracking-wider">
          <Sparkles className="w-3 h-3" />
          <span>成就達成！</span>
        </div>
        <div className="text-xs md:text-sm font-bold text-white font-cinzel">
          {toast.name}
        </div>
        <div className="text-[11px] text-[#c77dff] font-mono mt-0.5">
          獲得尊號: 【{toast.titleReward}】 (點擊查看與領取獎勵)
        </div>
      </div>
    </div>
  );
};
