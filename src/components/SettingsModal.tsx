import React, { useState } from 'react';
import { X, Volume2, Save, Download, Trash2, Palette, HelpCircle, Check, Lock, BookOpen } from 'lucide-react';
import { GameState, OrbSkinId } from '../types/game';
import { ORB_SKINS } from '../data/orbSkins';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameState: GameState;
  volume: number;
  onVolumeChange: (vol: number) => void;
  onSelectSkin: (skinId: OrbSkinId) => void;
  onSaveGame: () => void;
  onExportSave: () => string;
  onImportSave: (jsonString: string) => boolean;
  onResetGame: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  gameState,
  volume,
  onVolumeChange,
  onSelectSkin,
  onSaveGame,
  onExportSave,
  onImportSave,
  onResetGame
}) => {
  const [activeTab, setActiveTab] = useState<'skins' | 'guide' | 'settings'>('skins');
  const [saveString, setSaveString] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);
  const [importInput, setImportInput] = useState('');
  const [importStatus, setImportStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleExport = () => {
    const data = onExportSave();
    setSaveString(data);
    navigator.clipboard.writeText(data).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  const handleImport = () => {
    if (!importInput.trim()) return;
    const ok = onImportSave(importInput.trim());
    if (ok) {
      setImportStatus('存檔已成功載入！');
      setTimeout(() => {
        setImportStatus(null);
        onClose();
      }, 1200);
    } else {
      setImportStatus('存檔格式無效，請檢查 JSON 內容！');
    }
  };

  const playtimeMinutes = Math.floor((Date.now() - gameState.gameStartTime) / 60000);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#12141d] border-2 border-[#2a2d3e] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col text-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#222533] px-5 py-3.5 bg-[#0d0f17]">
          <div className="flex items-center gap-2">
            <h3 className="font-cinzel text-base font-bold text-[#e0aaff]">教團深淵法典與秘錄</h3>
            <span className="text-[10px] text-[#8d99ae] font-mono">SANCTUM ARCHIVE</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8d99ae] hover:text-white hover:bg-[#1f2233] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center border-b border-[#222533] bg-[#090b12] px-5 text-xs font-bold font-mono">
          <button
            onClick={() => setActiveTab('skins')}
            className={`py-2.5 px-4 flex items-center gap-1.5 border-b-2 transition-all cursor-pointer ${
              activeTab === 'skins'
                ? 'border-purple-400 text-purple-300 bg-[#141624]'
                : 'border-transparent text-[#8d99ae] hover:text-white'
            }`}
          >
            <Palette className="w-4 h-4 text-purple-400" />
            <span>法球外觀與特效 ({gameState.ascensionsCount}次覺醒)</span>
          </button>

          <button
            onClick={() => setActiveTab('guide')}
            className={`py-2.5 px-4 flex items-center gap-1.5 border-b-2 transition-all cursor-pointer ${
              activeTab === 'guide'
                ? 'border-amber-400 text-amber-300 bg-[#141624]'
                : 'border-transparent text-[#8d99ae] hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>教團玩法法典 (HOW TO PLAY)</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`py-2.5 px-4 flex items-center gap-1.5 border-b-2 transition-all cursor-pointer ${
              activeTab === 'settings'
                ? 'border-cyan-400 text-cyan-300 bg-[#141624]'
                : 'border-transparent text-[#8d99ae] hover:text-white'
            }`}
          >
            <Volume2 className="w-4 h-4 text-cyan-400" />
            <span>設置與存檔</span>
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {/* TAB 1: Orb Skins Customization */}
          {activeTab === 'skins' && (
            <div className="flex flex-col gap-3">
              <div className="bg-[#181a28] p-3 rounded-xl border border-purple-900/50 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-purple-300 block">✦ 累積深淵覺醒解鎖外觀 ✦</span>
                  <span className="text-[11px] text-[#8d99ae]">
                    當前覺醒輪迴次數：<strong className="text-amber-400 font-mono text-sm">{gameState.ascensionsCount}</strong> 次。
                    每次覺醒突破維度，解鎖更高階古神法球質態！
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Object.values(ORB_SKINS).map((skin) => {
                  const isUnlocked = gameState.ascensionsCount >= skin.reqAscensions;
                  const isEquipped = gameState.equippedSkin === skin.id;

                  return (
                    <div
                      key={skin.id}
                      className={`p-3.5 rounded-xl border flex flex-col justify-between gap-3 transition-all ${
                        isEquipped
                          ? 'bg-[#1b152d] border-purple-400 shadow-[0_0_15px_rgba(157,78,221,0.4)]'
                          : isUnlocked
                          ? 'bg-[#141624] border-[#2c3046] hover:border-purple-500/70'
                          : 'bg-[#0f111a] border-[#1d202e] opacity-50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Orb Micro Preview */}
                        <div
                          className="w-14 h-14 rounded-full shrink-0 shadow-lg relative flex items-center justify-center"
                          style={{
                            background: skin.gradient,
                            boxShadow: isUnlocked ? skin.glowShadow : 'none'
                          }}
                        >
                          <div
                            className="w-16 h-16 rounded-full border border-dashed pointer-events-none absolute"
                            style={{ borderColor: skin.runeColor }}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-white text-xs md:text-sm font-cinzel">
                              {skin.name}
                            </h4>
                            {isUnlocked ? (
                              <span className="text-[10px] font-mono text-emerald-400 font-bold">
                                {skin.reqAscensions === 0 ? '預設' : `解鎖 (${skin.reqAscensions}次覺醒)`}
                              </span>
                            ) : (
                              <span className="text-[10px] font-mono text-red-400 flex items-center gap-0.5">
                                <Lock className="w-3 h-3" /> 需{skin.reqAscensions}次覺醒
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] font-mono text-[#8d99ae] mt-0.5">{skin.subtitle}</p>
                          <p className="text-[11px] text-[#cbd5e1] mt-1 line-clamp-2">{skin.description}</p>
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="flex items-center justify-end pt-2 border-t border-[#1e2235]">
                        {isEquipped ? (
                          <span className="text-xs font-mono font-bold text-purple-300 flex items-center gap-1 bg-purple-950/80 px-3 py-1 rounded border border-purple-400/60">
                            <Check className="w-3.5 h-3.5" /> 裝備中
                          </span>
                        ) : isUnlocked ? (
                          <button
                            onClick={() => onSelectSkin(skin.id)}
                            className="px-3.5 py-1 rounded-lg bg-purple-900/80 hover:bg-purple-800 border border-purple-400 text-xs font-bold text-white cursor-pointer transition-colors shadow-sm"
                          >
                            套用此樣式
                          </button>
                        ) : (
                          <span className="text-xs font-mono text-[#555d78]">尚未解鎖</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: Comprehensive How to Play Guide */}
          {activeTab === 'guide' && (
            <div className="flex flex-col gap-4 text-xs leading-relaxed text-[#cbd5e1]">
              {/* Core Loop */}
              <div className="bg-[#161826] p-4 rounded-xl border border-[#262b42] flex flex-col gap-2">
                <h4 className="font-bold text-amber-300 text-sm font-cinzel flex items-center gap-1.5">
                  ✦ 一、核心放置循環與資源鏈 (Resource Economy)
                </h4>
                <p>
                  《秘球教團》是一款以宇宙克蘇魯秘教為背景的沉浸式點擊放置遊戲。你的目標是將一座渺小的幽暗祭壇逐步壯大為跨維度的古神教團。
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1 font-mono text-[11px]">
                  <div className="p-2 rounded bg-[#0e1017] border border-[#202436]">
                    <strong className="text-[#c77dff]">✦ 信仰 (Devotion)：</strong>
                    核心能量。點擊神秘法球或指派【祈禱者】產出，用於各項儀式、招募信徒與擴建。
                  </div>
                  <div className="p-2 rounded bg-[#0e1017] border border-[#202436]">
                    <strong className="text-emerald-400">✦ 貢品糧食 (Food)：</strong>
                    信徒口糧。指派【血肉農夫】培育暗黑菌菇，招募新信徒與應對隨機事件的關鍵。
                  </div>
                  <div className="p-2 rounded bg-[#0e1017] border border-[#202436]">
                    <strong className="text-slate-300">✦ 黑石 (Blackstone)：</strong>
                    建築基石。指派【黑石礦工】自地淵開採，用於擴建墓室容納更多信徒及建造設施。
                  </div>
                  <div className="p-2 rounded bg-[#0e1017] border border-[#202436]">
                    <strong className="text-cyan-400">✦ 禁忌知識 (Knowledge)：</strong>
                    科技核心。指派【深淵學者】抄寫法球符文，研習血之印契、暴擊與煉金科技。
                  </div>
                </div>
              </div>

              {/* Workforce & Facilities */}
              <div className="bg-[#161826] p-4 rounded-xl border border-[#262b42] flex flex-col gap-2">
                <h4 className="font-bold text-amber-300 text-sm font-cinzel flex items-center gap-1.5">
                  ✦ 二、信徒調配與設施擴建 (Workforce & Expansion)
                </h4>
                <ul className="list-disc pl-4 space-y-1 text-[11px] text-[#94a3b8]">
                  <li>
                    <strong>招募迷途者</strong>：消耗糧食與信仰引誘凡人入教。信徒可隨時在五大崗位自由調配。
                  </li>
                  <li>
                    <strong>拓展地下墓室</strong>：當信徒抵達上限時，需消耗黑石與信仰開鑿更多穴室（每次 +3 容量）。
                  </li>
                  <li>
                    <strong>深淵設施</strong>：深淵祭台提升祈禱效率、血肉溫室大幅增長糧食、幽暗礦梯加成黑石採掘。
                  </li>
                  <li>
                    <strong>禁忌血祭</strong>：陷入絕境或需要極速爆發時，可獻祭 1 名信徒換取瞬間巨量信仰與深淵之血！
                  </li>
                </ul>
              </div>

              {/* Weather & Random Events */}
              <div className="bg-[#161826] p-4 rounded-xl border border-[#262b42] flex flex-col gap-2">
                <h4 className="font-bold text-amber-300 text-sm font-cinzel flex items-center gap-1.5">
                  ✦ 三、深淵天氣與突發隨機事件 (Dynamic Hazards)
                </h4>
                <ul className="list-disc pl-4 space-y-1 text-[11px] text-[#94a3b8]">
                  <li>
                    <strong>深淵天氣</strong>：高空週期性流轉【靈能風暴（點擊信仰翻倍）】、【虛空迷霧（常規產量減緩但知識暴增）】、【血雨侵蝕（糧食翻倍）】等全域環境，需順應天象調整策略！
                  </li>
                  <li>
                    <strong>突發事件</strong>：地底震顫、審判團逼近、血月日食等事件將帶來關鍵抉擇，妥善平衡教團物資。
                  </li>
                  <li>
                    <strong>虛空流星與深淵之眼</strong>：法球祭壇隨機飄過的星象異象，點擊可即時獲得額外饋贈或免費狂熱！
                  </li>
                </ul>
              </div>

              {/* Ascension & Prestige */}
              <div className="bg-[#161826] p-4 rounded-xl border border-[#262b42] flex flex-col gap-2">
                <h4 className="font-bold text-amber-300 text-sm font-cinzel flex items-center gap-1.5">
                  ✦ 四、深淵覺醒與維度轉生 (Ascension Prestige)
                </h4>
                <p className="text-[11px] text-[#94a3b8]">
                  當累積龐大信仰後，可在【深淵覺醒】重構當前維度。這將獻祭凡人進度，換取永久的<strong>【深淵迴響】</strong>（每顆永久提升全產量 +5%），並根據累計覺醒次數解鎖<strong>【古神法球外觀】</strong>與專屬尊號！
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: Settings & Save */}
          {activeTab === 'settings' && (
            <div className="flex flex-col gap-4">
              {/* Audio Volume Controls */}
              <div className="bg-[#181b26] p-3 rounded-lg border border-[#262a3d] flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-purple-400" />
                    主音量調節
                  </span>
                  <span className="font-mono text-[#c77dff]">{Math.round(volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>

              {/* Game Stats */}
              <div className="bg-[#181b26] p-3 rounded-lg border border-[#262a3d] flex flex-col gap-1.5 text-xs">
                <h4 className="font-bold text-amber-300 text-xs font-mono mb-1">【教團數據統計】</h4>
                <div className="grid grid-cols-2 gap-2 text-[#8d99ae] font-mono text-[11px]">
                  <div>累計點擊次數: <span className="text-white font-bold">{gameState.clickCount}</span></div>
                  <div>累積採集信仰: <span className="text-[#c77dff] font-bold">{Math.floor(gameState.totalDevotionGathered)}</span></div>
                  <div>血祭信徒次數: <span className="text-red-400 font-bold">{gameState.sacrificesCount}</span></div>
                  <div>覺醒重塑次數: <span className="text-emerald-400 font-bold">{gameState.ascensionsCount}</span></div>
                  <div>遊玩時長: <span className="text-white font-bold">{playtimeMinutes} 分鐘</span></div>
                </div>
              </div>

              {/* Save & Export */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={onSaveGame}
                    className="flex-1 py-2 px-3 rounded-lg bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-600/60 text-xs font-bold text-emerald-300 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>立即本地存檔</span>
                  </button>
                  <button
                    onClick={handleExport}
                    className="flex-1 py-2 px-3 rounded-lg bg-purple-950/70 hover:bg-purple-900 border border-purple-600/60 text-xs font-bold text-purple-300 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{copySuccess ? '已複製存檔代碼!' : '匯出存檔代碼'}</span>
                  </button>
                </div>

                {saveString && (
                  <textarea
                    readOnly
                    value={saveString}
                    rows={3}
                    className="w-full bg-[#0b0c14] border border-[#252839] p-2 rounded text-[10px] font-mono text-slate-400 select-all"
                  />
                )}

                {/* Import save */}
                <div className="flex flex-col gap-1.5 mt-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="在此貼上存檔代碼進行讀取..."
                      value={importInput}
                      onChange={(e) => setImportInput(e.target.value)}
                      className="flex-1 bg-[#0b0c14] border border-[#252839] rounded px-3 py-1.5 text-xs text-white font-mono placeholder:text-[#525970]"
                    />
                    <button
                      onClick={handleImport}
                      className="px-3 py-1.5 rounded bg-[#1e2233] hover:bg-[#2c324a] border border-[#3b4260] text-xs font-bold text-slate-200 cursor-pointer"
                    >
                      匯入
                    </button>
                  </div>
                  {importStatus && (
                    <span className="text-xs text-amber-300 font-mono">{importStatus}</span>
                  )}
                </div>
              </div>

              {/* Hard Reset danger zone */}
              <div className="border-t border-red-950/80 pt-3 flex items-center justify-between">
                <div className="text-[11px] text-red-400">
                  清除所有本機資料並從頭開始
                </div>
                <button
                  onClick={() => {
                    if (window.confirm('確定要清除所有存檔並完全重新開始嗎？此操作無法撤銷！')) {
                      onResetGame();
                      onClose();
                    }
                  }}
                  className="px-3 py-1.5 rounded bg-red-950 hover:bg-red-900 border border-red-600 text-xs font-bold text-red-200 flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>重置所有進度</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
