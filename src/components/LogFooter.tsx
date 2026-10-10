import React, { useState } from 'react';
import { LogEntry } from '../types/game';
import { Scroll, ChevronUp, ChevronDown } from 'lucide-react';

interface LogFooterProps {
  logs: LogEntry[];
}

export const LogFooter: React.FC<LogFooterProps> = ({ logs }) => {
  const [expanded, setExpanded] = useState(false);
  const latestLog = logs[logs.length - 1] || { text: '法球緩緩旋轉，靜待第一位朝聖者...', type: 'info' };

  return (
    <>
      {/* Expanded History Drawer */}
      {expanded && (
        <div className="bg-[#0b0c14] border-t-2 border-[#262a3d] max-h-48 overflow-y-auto p-3 flex flex-col gap-1.5 shadow-2xl z-20">
          <div className="flex items-center justify-between border-b border-[#1b1e2c] pb-1 mb-1">
            <span className="text-xs font-bold font-cinzel text-amber-300">
              ✦ 教團編年史歷程 (Chronicles) ✦
            </span>
            <button
              onClick={() => setExpanded(false)}
              className="text-[10px] text-[#8d99ae] hover:text-white cursor-pointer"
            >
              收起
            </button>
          </div>
          <div className="flex flex-col-reverse gap-1 text-xs font-mono">
            {logs.slice(-30).map((l) => (
              <div key={l.id} className="flex items-start gap-2">
                <span className="text-[10px] text-[#555d78] shrink-0">[{l.timestamp}]</span>
                <span
                  className={
                    l.type === 'milestone'
                      ? 'text-[#ffb703] font-bold'
                      : l.type === 'frenzy'
                      ? 'text-red-400 font-bold'
                      : l.type === 'ritual'
                      ? 'text-[#c77dff] font-bold'
                      : 'text-[#b8c0d2]'
                  }
                >
                  {l.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Single-line Footer */}
      <footer className="h-12 bg-[#090b12] border-t-2 border-[#202334] px-4 flex items-center justify-between text-xs text-[#8d99ae] overflow-hidden select-none z-20">
        <div className="flex items-center gap-3 overflow-hidden flex-1 mr-2">
          <div className="flex items-center gap-1.5 font-bold text-[#ffb703] shrink-0 font-cinzel">
            <Scroll className="w-3.5 h-3.5" />
            <span>[教團日誌]</span>
          </div>

          <div
            className={`truncate font-mono transition-colors ${
              latestLog.type === 'frenzy'
                ? 'text-red-400 font-bold animate-pulse'
                : latestLog.type === 'milestone'
                ? 'text-amber-300'
                : latestLog.type === 'ritual'
                ? 'text-[#c77dff]'
                : 'text-[#b8c0d2]'
            }`}
          >
            {latestLog.text}
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-[11px] font-mono text-[#8d99ae] hover:text-white bg-[#141624] px-2 py-1 rounded border border-[#262a3d] shrink-0 cursor-pointer transition-colors"
        >
          <span>歷程 ({logs.length})</span>
          {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>
      </footer>
    </>
  );
};
