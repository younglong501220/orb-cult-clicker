import React from 'react';
import { WorkersState, JobType } from '../types/game';
import { Sparkles, Wheat, Mountain, BookOpen, FlaskConical, Plus, Minus, UserCheck } from 'lucide-react';

interface WorkTabProps {
  workers: WorkersState;
  idleCultists: number;
  onAdjustWorker: (job: JobType, delta: number) => void;
  onAssignAllIdle: (job: JobType) => void;
  onResetWorkers: () => void;
  farmMultiplier: number;
  prayerMultiplier: number;
  mineMultiplier: number;
  scholarMultiplier: number;
  alchemistUnlocked: boolean;
}

interface JobDef {
  key: JobType;
  title: string;
  enTitle: string;
  icon: React.ReactNode;
  desc: string;
  rateDesc: string;
  accentColor: string;
  unlocked: boolean;
}

export const WorkTab: React.FC<WorkTabProps> = ({
  workers,
  idleCultists,
  onAdjustWorker,
  onAssignAllIdle,
  onResetWorkers,
  farmMultiplier,
  prayerMultiplier,
  mineMultiplier,
  scholarMultiplier,
  alchemistUnlocked
}) => {
  const jobs: JobDef[] = [
    {
      key: 'prayers',
      title: '靜思祈禱者',
      enTitle: 'Prayers',
      icon: <Sparkles className="w-4 h-4 text-[#c77dff]" />,
      desc: '跪伏於法球周圍低語禱告，產出信仰',
      rateDesc: `每位每秒產出 +${(1.0 * prayerMultiplier).toFixed(1)} 信仰`,
      accentColor: 'border-purple-900/50 hover:border-purple-600/70',
      unlocked: true
    },
    {
      key: 'farmers',
      title: '血肉農夫',
      enTitle: 'Farmers',
      icon: <Wheat className="w-4 h-4 text-emerald-400" />,
      desc: '在地下溫室培植發光菌菇與血肉供品',
      rateDesc: `每位每秒產出 +${(0.8 * farmMultiplier).toFixed(1)} 糧食`,
      accentColor: 'border-emerald-950/60 hover:border-emerald-600/70',
      unlocked: true
    },
    {
      key: 'miners',
      title: '黑石礦工',
      enTitle: 'Miners',
      icon: <Mountain className="w-4 h-4 text-slate-300" />,
      desc: '深入幽暗地淵挖掘深淵黑石，用於擴建與加固',
      rateDesc: `每位每秒產出 +${(0.5 * mineMultiplier).toFixed(1)} 黑石`,
      accentColor: 'border-slate-800/80 hover:border-slate-500/70',
      unlocked: true
    },
    {
      key: 'scholars',
      title: '深淵學者',
      enTitle: 'Scholars',
      icon: <BookOpen className="w-4 h-4 text-cyan-400" />,
      desc: '解析法球表面符文，抄寫禁忌典籍',
      rateDesc: `每位每秒產出 +${(0.3 * scholarMultiplier).toFixed(2)} 禁忌知識`,
      accentColor: 'border-cyan-950/60 hover:border-cyan-600/70',
      unlocked: true
    },
    {
      key: 'alchemists',
      title: '靈魂煉金師',
      enTitle: 'Alchemists',
      icon: <FlaskConical className="w-4 h-4 text-red-400" />,
      desc: '提煉深淵之血，用於頂級禁忌儀式',
      rateDesc: '每位每秒消耗 1 糧食 + 1 黑石，產出 +0.15 深淵之血',
      accentColor: 'border-red-950/60 hover:border-red-600/70',
      unlocked: alchemistUnlocked
    }
  ];

  return (
    <div className="flex flex-col gap-3">
      {/* Top action helper */}
      <div className="flex items-center justify-between bg-[#12141f] border border-[#222536] px-3 py-2 rounded-lg text-xs">
        <div className="flex items-center gap-2 text-[#8d99ae]">
          <UserCheck className="w-4 h-4 text-[#ffb703]" />
          <span>
            當前閒置信徒: <strong className="text-[#ffb703] text-sm">{idleCultists}</strong> 位
          </span>
        </div>
        {Object.values(workers).some((v) => v > 0) && (
          <button
            onClick={onResetWorkers}
            className="text-[11px] text-[#8d99ae] hover:text-red-300 underline cursor-pointer"
          >
            一鍵召回所有崗位
          </button>
        )}
      </div>

      {/* Workforce rows */}
      {jobs.filter((j) => j.unlocked).map((job) => {
        const count = workers[job.key];
        return (
          <div
            key={job.key}
            className={`bg-[#151824] border ${job.accentColor} rounded-xl p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-colors`}
          >
            {/* Info */}
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#0e1017] border border-[#232738]">
                {job.icon}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-white text-sm">{job.title}</h4>
                  <span className="text-[10px] text-[#8d99ae] font-mono uppercase tracking-wide">
                    {job.enTitle}
                  </span>
                </div>
                <p className="text-xs text-[#8d99ae] mt-0.5">{job.desc}</p>
                <p className="text-[11px] text-[#70e000] font-mono mt-0.5">{job.rateDesc}</p>
              </div>
            </div>

            {/* Stepper Controls */}
            <div className="flex items-center gap-1.5 self-end sm:self-center bg-[#0d0f17] border border-[#24283b] p-1 rounded-lg">
              {/* -5 */}
              <button
                onClick={() => onAdjustWorker(job.key, -5)}
                disabled={count < 5}
                title="減少 5 位"
                className="w-7 h-7 rounded bg-[#1e2233] hover:bg-[#2c324a] disabled:opacity-30 disabled:cursor-not-allowed text-xs font-mono font-bold text-slate-300 flex items-center justify-center cursor-pointer transition-colors"
              >
                -5
              </button>

              {/* -1 */}
              <button
                onClick={() => onAdjustWorker(job.key, -1)}
                disabled={count < 1}
                title="減少 1 位"
                className="w-7 h-7 rounded bg-[#1e2233] hover:bg-[#2c324a] disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 flex items-center justify-center cursor-pointer transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>

              {/* Current Count */}
              <div className="min-w-[38px] text-center font-mono font-bold text-base text-[#ffb703]">
                {count}
              </div>

              {/* +1 */}
              <button
                onClick={() => onAdjustWorker(job.key, 1)}
                disabled={idleCultists < 1}
                title="增加 1 位"
                className="w-7 h-7 rounded bg-[#1e2233] hover:bg-[#2c324a] disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 flex items-center justify-center cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>

              {/* +5 */}
              <button
                onClick={() => onAdjustWorker(job.key, 5)}
                disabled={idleCultists < 5}
                title="增加 5 位"
                className="w-7 h-7 rounded bg-[#1e2233] hover:bg-[#2c324a] disabled:opacity-30 disabled:cursor-not-allowed text-xs font-mono font-bold text-slate-300 flex items-center justify-center cursor-pointer transition-colors"
              >
                +5
              </button>

              {/* Assign Max Idle */}
              {idleCultists > 0 && (
                <button
                  onClick={() => onAssignAllIdle(job.key)}
                  title="將所有閒置信徒指派到此處"
                  className="px-2 h-7 rounded bg-purple-950/70 hover:bg-purple-900 border border-purple-500/50 text-[10px] font-bold text-[#e0aaff] flex items-center justify-center cursor-pointer transition-colors ml-1"
                >
                  全指派
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
