import React, { useState } from 'react';
import { Eye, Award, Sparkles, RefreshCw, AlertTriangle, ShieldCheck } from 'lucide-react';

interface AscensionTabProps {
  devotion: number;
  totalDevotion: number;
  ascensionEchoes: number;
  ascensionsCount: number;
  onAscend: () => void;
}

export const AscensionTab: React.FC<AscensionTabProps> = ({
  devotion,
  totalDevotion,
  ascensionEchoes,
  ascensionsCount,
  onAscend
}) => {
  const [showConfirm, setShowConfirm] = useState(false);

  // Echoes reward formula: based on total devotion gathered
  const potentialEchoes = Math.max(0, Math.floor(Math.sqrt(totalDevotion / 200)));
  const canAscend = potentialEchoes > 0;

  return (
    <div className="flex flex-col gap-4">
      {/* Overview Banner */}
      <div className="bg-gradient-to-br from-indigo-950 via-[#130f24] to-purple-950 border border-purple-500/60 rounded-xl p-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-900/60 border border-purple-400 text-[#e0aaff]">
            <Eye className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <h3 className="font-cinzel text-base md:text-lg font-bold text-white tracking-wide">
              深淵覺醒儀式 (Cosmic Ascension)
            </h3>
            <p className="text-xs text-[#8d99ae] mt-0.5">
              重啟凡人教團的時間線，向深淵更高維度獻祭一切，獲取永久的【深淵迴響】。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 pt-3 border-t border-purple-900/50">
          <div className="bg-[#0b0c14]/70 p-2.5 rounded-lg border border-purple-900/40">
            <span className="text-[10px] text-[#8d99ae] block uppercase">現存深淵迴響</span>
            <span className="text-lg font-bold text-[#ffd166] font-mono">
              {ascensionEchoes} 顆
            </span>
            <span className="text-[10px] text-emerald-400 block">
              +{(ascensionEchoes * 5)}% 全局產量
            </span>
          </div>

          <div className="bg-[#0b0c14]/70 p-2.5 rounded-lg border border-purple-900/40">
            <span className="text-[10px] text-[#8d99ae] block uppercase">本次覺醒可得</span>
            <span className="text-lg font-bold text-[#c77dff] font-mono">
              +{potentialEchoes} 顆
            </span>
            <span className="text-[10px] text-[#8d99ae] block">
              需累計更多信仰
            </span>
          </div>

          <div className="bg-[#0b0c14]/70 p-2.5 rounded-lg border border-purple-900/40 col-span-2 sm:col-span-1">
            <span className="text-[10px] text-[#8d99ae] block uppercase">覺醒輪迴次數</span>
            <span className="text-lg font-bold text-white font-mono">
              {ascensionsCount} 次
            </span>
            <span className="text-[10px] text-purple-300 block">
              深淵血統覺醒中
            </span>
          </div>
        </div>

        {/* Trigger Button */}
        <div className="mt-4 flex justify-end">
          <button
            onClick={() => setShowConfirm(true)}
            disabled={!canAscend}
            className={`px-5 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
              canAscend
                ? 'bg-gradient-to-r from-purple-700 to-indigo-600 hover:from-purple-600 hover:to-indigo-500 border border-purple-300 text-white shadow-[0_0_20px_rgba(157,78,221,0.5)]'
                : 'bg-[#181b26] border border-[#2a2d3e] text-[#8d99ae] cursor-not-allowed opacity-50'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            <span>執行深淵覺醒 (+{potentialEchoes} 迴響)</span>
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="p-4 rounded-xl bg-red-950/80 border-2 border-red-500 text-white flex flex-col gap-3 animate-in fade-in">
          <div className="flex items-center gap-2 text-amber-300 font-bold">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <span>警告：你即將重構凡人維度！</span>
          </div>
          <p className="text-xs text-slate-200">
            覺醒將重置：信仰、信徒、糧食、黑石、禁忌知識與常規建築。
            <br />
            你將永久保留：深淵迴響點數（每顆提供 +5% 全局所有資源增產加成）以及歷史成就！
          </p>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              onClick={() => setShowConfirm(false)}
              className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 cursor-pointer"
            >
              暫緩儀式
            </button>
            <button
              onClick={() => {
                setShowConfirm(false);
                onAscend();
              }}
              className="px-4 py-1.5 rounded bg-red-700 hover:bg-red-600 text-xs font-bold text-white shadow-lg cursor-pointer"
            >
              確認覺醒獻祭
            </button>
          </div>
        </div>
      )}

      {/* Cosmic Relics / Echo Perks description */}
      <div className="bg-[#12141f] border border-[#232738] rounded-xl p-4 flex flex-col gap-3">
        <h4 className="text-xs font-bold text-[#8d99ae] font-mono uppercase tracking-wider flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-purple-400" />
          <span>深淵印記永久加成 (Abyssal Perks)</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded bg-[#0e1017] border border-[#1f2334]">
            <span className="font-bold text-purple-300 block">✦ 宇宙共鳴倍率</span>
            <span className="text-[#8d99ae] text-[11px]">
              每顆迴響賦予全資源 +5% 產率。當前總加成：+{(ascensionEchoes * 5)}%
            </span>
          </div>
          <div className="p-2.5 rounded bg-[#0e1017] border border-[#1f2334]">
            <span className="font-bold text-amber-300 block">✦ 深淵信徒洗禮</span>
            <span className="text-[#8d99ae] text-[11px]">
              重生後保留深淵印記，基礎點擊力初始 +{ascensionsCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
