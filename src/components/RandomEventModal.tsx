import React from 'react';
import { RandomEvent, GameState, ActiveBuff, EventOption } from '../types/game';
import { AlertCircle, Flame, Moon, Sparkles, CheckCircle2 } from 'lucide-react';

interface RandomEventModalProps {
  event: RandomEvent | null;
  gameState: GameState;
  onSelectOption: (option: EventOption) => void;
  onClose: () => void;
}

export const RandomEventModal: React.FC<RandomEventModalProps> = ({
  event,
  gameState,
  onSelectOption
}) => {
  if (!event) return null;

  const categoryIcons = {
    crisis: <AlertCircle className="w-6 h-6 text-red-400 animate-pulse" />,
    astral: <Moon className="w-6 h-6 text-indigo-400 animate-pulse" />,
    visitor: <Sparkles className="w-6 h-6 text-amber-400 animate-pulse" />,
    omen: <Flame className="w-6 h-6 text-purple-400 animate-pulse" />
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-gradient-to-b from-[#161226] to-[#0c0d16] border-2 border-purple-500/80 rounded-2xl max-w-lg w-full p-5 shadow-[0_0_50px_rgba(157,78,221,0.5)] flex flex-col gap-4 text-white relative">
        {/* Glow badge header */}
        <div className="flex items-center gap-3 border-b border-[#2d2448] pb-3">
          <div className="p-2.5 rounded-xl bg-purple-950/80 border border-purple-400/50">
            {categoryIcons[event.category]}
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono font-bold text-amber-400 tracking-wider">
              ✦ 突發深淵異事 (UNEXPECTED EVENT) ✦
            </div>
            <h3 className="font-cinzel text-base md:text-lg font-bold text-[#e0aaff]">
              {event.title}
            </h3>
          </div>
        </div>

        {/* Narrative flavour */}
        <div className="p-3.5 rounded-xl bg-[#0a0b12]/90 border border-[#25283d] text-xs md:text-sm text-[#cbd5e1] leading-relaxed italic">
          "{event.flavour}"
        </div>

        {/* Options */}
        <div className="flex flex-col gap-2.5 mt-1">
          <div className="text-xs font-mono font-bold text-[#8d99ae] uppercase tracking-wide">
            教團抉擇 (DECISIONS):
          </div>

          {event.options.map((opt, idx) => {
            const req = opt.requirements;
            let canAfford = true;
            const unmetReqs: string[] = [];

            if (req) {
              if (req.food && gameState.food < req.food) {
                canAfford = false;
                unmetReqs.push(`糧食 ${req.food}`);
              }
              if (req.devotion && gameState.devotion < req.devotion) {
                canAfford = false;
                unmetReqs.push(`信仰 ${req.devotion}`);
              }
              if (req.stone && gameState.stone < req.stone) {
                canAfford = false;
                unmetReqs.push(`黑石 ${req.stone}`);
              }
              if (req.knowledge && gameState.knowledge < req.knowledge) {
                canAfford = false;
                unmetReqs.push(`知識 ${req.knowledge}`);
              }
              if (req.cultists && gameState.cultists < req.cultists) {
                canAfford = false;
                unmetReqs.push(`信徒 ${req.cultists}`);
              }
            }

            return (
              <button
                key={idx}
                disabled={!canAfford}
                onClick={() => onSelectOption(opt)}
                className={`p-3 rounded-xl border text-left transition-all flex flex-col gap-1 cursor-pointer ${
                  canAfford
                    ? 'bg-[#181a29] hover:bg-[#22253b] border-[#373d5c] hover:border-purple-400 hover:shadow-[0_0_15px_rgba(157,78,221,0.3)]'
                    : 'bg-[#10121c] border-[#1d202e] opacity-40 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs md:text-sm text-amber-200">
                    {opt.label}
                  </span>
                  {canAfford ? (
                    <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> 可執行
                    </span>
                  ) : (
                    <span className="text-[10px] text-red-400 font-mono">
                      缺少: {unmetReqs.join(', ')}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#94a3b8]">{opt.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
