import React, { useState } from 'react';
import { Achievement, GameState, ActiveBuff } from '../types/game';
import { Trophy, Award, CheckCircle, Zap, Sparkles, Filter, ChevronRight, Lock } from 'lucide-react';

interface AchievementsTabProps {
  achievements: Record<string, Achievement>;
  gameState: GameState;
  equippedTitle: string;
  onEquipTitle: (title: string) => void;
  onClaimAchievement: (achievement: Achievement) => void;
}

export const AchievementsTab: React.FC<AchievementsTabProps> = ({
  achievements,
  gameState,
  equippedTitle,
  onEquipTitle,
  onClaimAchievement
}) => {
  const [filter, setFilter] = useState<string>('all');

  const achievementList = Object.values(achievements);
  const totalCount = achievementList.length;
  const unlockedCount = achievementList.filter((a) => a.unlocked).length;
  const claimedCount = achievementList.filter((a) => a.claimed).length;

  const filteredList = achievementList.filter((a) => {
    if (filter === 'all') return true;
    return a.category === filter;
  });

  // Collect all unlocked titles
  const unlockedTitles = achievementList
    .filter((a) => a.unlocked)
    .map((a) => a.titleReward);

  // Helper to get progress for an achievement
  const getProgress = (ach: Achievement): { current: number; max: number; pct: number } => {
    let current = 0;
    if (ach.category === 'clicks') current = gameState.clickCount;
    else if (ach.category === 'sacrifices') current = gameState.sacrificesCount;
    else if (ach.category === 'production') current = Math.floor(gameState.totalDevotionGathered);
    else if (ach.category === 'cultists') current = gameState.cultists;
    else if (ach.category === 'knowledge') current = Math.floor(gameState.knowledge);
    else if (ach.category === 'ascension') current = gameState.ascensionsCount;

    const max = ach.target;
    const pct = Math.min(100, Math.floor((current / max) * 100));
    return { current, max, pct };
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Top Banner: Equipped Title & Overview */}
      <div className="bg-gradient-to-r from-amber-950/60 via-[#181528] to-purple-950/70 border border-amber-500/50 rounded-xl p-4 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-950/80 border border-amber-400 text-amber-300">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold text-amber-300 tracking-wider">
                當前裝備尊號 (EQUIPPED TITLE)
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="font-cinzel text-lg md:text-xl font-extrabold text-[#ffd166] drop-shadow-[0_0_10px_rgba(255,183,3,0.6)]">
                【{equippedTitle || '無名求道者'}】
              </span>
            </div>
            <p className="text-xs text-[#8d99ae] mt-0.5">
              解鎖並佩戴深淵成就頭銜，彰顯你在宇宙維度中的神秘威望。
            </p>
          </div>
        </div>

        {/* Title selector dropdown if player has unlocked titles */}
        {unlockedTitles.length > 0 && (
          <div className="flex items-center gap-2 bg-[#0c0d16] border border-[#2b2742] p-2 rounded-lg self-stretch md:self-auto">
            <Award className="w-4 h-4 text-amber-400 shrink-0" />
            <select
              value={equippedTitle}
              onChange={(e) => onEquipTitle(e.target.value)}
              className="bg-transparent text-xs text-amber-200 font-bold focus:outline-none cursor-pointer"
            >
              {unlockedTitles.map((t) => (
                <option key={t} value={t} className="bg-[#12141f] text-white">
                  佩戴: {t}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Stats Summary & Category Filter */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-[#8d99ae]">
            成就進度: <strong className="text-amber-300">{unlockedCount}</strong> / {totalCount}
          </span>
          <span className="text-[#8d99ae]">
            已領取獎勵: <strong className="text-emerald-400">{claimedCount}</strong>
          </span>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-1 overflow-x-auto py-1">
          {[
            { id: 'all', label: '全部' },
            { id: 'clicks', label: '點擊叩問' },
            { id: 'sacrifices', label: '禁忌血祭' },
            { id: 'production', label: '信仰累積' },
            { id: 'cultists', label: '教團人口' },
            { id: 'knowledge', label: '秘教知識' },
            { id: 'ascension', label: '宇宙覺醒' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                filter === cat.id
                  ? 'bg-purple-900 border border-purple-400 text-purple-100 shadow-[0_0_10px_rgba(157,78,221,0.4)]'
                  : 'bg-[#151824] border border-[#26293a] text-[#8d99ae] hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Achievements Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredList.map((ach) => {
          const { current, max, pct } = getProgress(ach);

          return (
            <div
              key={ach.id}
              className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition-all ${
                ach.claimed
                  ? 'bg-[#10131d]/90 border-emerald-900/60'
                  : ach.unlocked
                  ? 'bg-gradient-to-br from-[#1b172a] to-[#121422] border-amber-500/70 shadow-[0_0_15px_rgba(255,183,3,0.2)]'
                  : 'bg-[#12141f] border-[#222536] opacity-75'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div
                    className={`p-2 rounded-lg border shrink-0 ${
                      ach.unlocked
                        ? 'bg-amber-950/70 border-amber-400 text-amber-300'
                        : 'bg-[#0d0f17] border-[#252839] text-[#555d78]'
                    }`}
                  >
                    {ach.unlocked ? <Trophy className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-white text-xs md:text-sm">{ach.name}</h4>
                    </div>
                    <p className="text-[11px] text-[#8d99ae] mt-0.5">{ach.description}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950/70 text-purple-200 border border-purple-500/50 font-bold block">
                    【{ach.titleReward}】
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#8d99ae]">
                  <span>達成進度</span>
                  <span>
                    {current.toLocaleString()} / {max.toLocaleString()} ({pct}%)
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#0d0f17] rounded-full overflow-hidden border border-[#222538]">
                  <div
                    className={`h-full transition-all duration-300 ${
                      ach.unlocked
                        ? 'bg-gradient-to-r from-amber-400 to-purple-400'
                        : 'bg-purple-800'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {/* Reward & Claim Action */}
              <div className="flex items-center justify-between pt-2 border-t border-[#1b1e2c]">
                <div className="flex items-center gap-1.5 text-[10px] text-amber-300 font-mono">
                  <Zap className="w-3 h-3 text-amber-400" />
                  <span>獎勵: {ach.buffRewardDesc}</span>
                </div>

                {ach.claimed ? (
                  <span className="text-[10px] font-mono font-bold text-emerald-400 flex items-center gap-1 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-600/50">
                    <CheckCircle className="w-3 h-3" /> 已獲得
                  </span>
                ) : ach.unlocked ? (
                  <button
                    onClick={() => onClaimAchievement(ach)}
                    className="px-3 py-1 rounded-lg bg-gradient-to-r from-amber-600 to-purple-600 hover:from-amber-500 hover:to-purple-500 border border-amber-300 text-xs font-bold text-white shadow-[0_0_12px_rgba(255,183,3,0.5)] cursor-pointer flex items-center gap-1 transition-all"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>領取增益</span>
                  </button>
                ) : (
                  <span className="text-[10px] font-mono text-[#555d78] px-2 py-1">未解鎖</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
