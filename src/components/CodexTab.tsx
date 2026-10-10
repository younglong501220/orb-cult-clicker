import React, { useState } from 'react';
import { BookOpen, CloudLightning, AlertCircle, Palette, Sparkles, Check, Lock, Compass, Eye, ShieldCheck } from 'lucide-react';
import { CODEX_WEATHERS, CODEX_EVENTS, CODEX_ORB_FORMS } from '../data/codexData';
import { ORB_SKINS } from '../data/orbSkins';

interface CodexTabProps {
  discoveredWeathers: string[];
  encounteredEvents: string[];
  ascensionsCount: number;
}

export const CodexTab: React.FC<CodexTabProps> = ({
  discoveredWeathers,
  encounteredEvents,
  ascensionsCount
}) => {
  const [subTab, setSubTab] = useState<'weathers' | 'events' | 'orbs' | 'mythos'>('weathers');

  const weatherList = Object.values(CODEX_WEATHERS);
  const eventList = Object.values(CODEX_EVENTS);
  const orbList = Object.values(CODEX_ORB_FORMS);

  return (
    <div className="flex flex-col gap-4">
      {/* Top Banner: Codex Overview */}
      <div className="bg-gradient-to-r from-purple-950/70 via-[#181229] to-indigo-950/70 border border-purple-500/50 rounded-xl p-4 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-950/80 border border-purple-400 text-[#e0aaff]">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold text-amber-300 tracking-wider">
                ✦ 深淵秘教編年史 (THE ABYSSAL CODEX) ✦
              </span>
            </div>
            <h3 className="font-cinzel text-base md:text-lg font-bold text-white tracking-wide mt-0.5">
              深淵法典 ✦ 萬物真理圖鑑
            </h3>
            <p className="text-xs text-[#8d99ae] mt-0.5">
              記載法球歷史、已目睹的深淵氣候、隨機異象歷程與古老維度傳承。
            </p>
          </div>
        </div>

        {/* Discovery counts pills */}
        <div className="flex items-center gap-2 text-[10px] font-mono bg-[#0c0d16] border border-[#26233a] p-2 rounded-lg">
          <span className="text-purple-300">
            天象: {discoveredWeathers.length}/{weatherList.length}
          </span>
          <span className="text-[#484d66]">|</span>
          <span className="text-amber-300">
            異事: {encounteredEvents.length}/{eventList.length}
          </span>
          <span className="text-[#484d66]">|</span>
          <span className="text-cyan-300">
            質態: {orbList.filter((o) => ascensionsCount >= o.ascensionTier).length}/{orbList.length}
          </span>
        </div>
      </div>

      {/* Sub Tabs Bar */}
      <div className="flex items-center gap-1.5 border-b border-[#222538] pb-1 overflow-x-auto text-xs font-mono font-bold">
        <button
          onClick={() => setSubTab('weathers')}
          className={`py-2 px-3.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
            subTab === 'weathers'
              ? 'bg-purple-900 border border-purple-400 text-purple-100 shadow-[0_0_12px_rgba(157,78,221,0.4)]'
              : 'bg-[#141624] border border-[#232738] text-[#8d99ae] hover:text-white'
          }`}
        >
          <CloudLightning className="w-3.5 h-3.5 text-purple-400" />
          <span>天象秘錄 ({discoveredWeathers.length}/{weatherList.length})</span>
        </button>

        <button
          onClick={() => setSubTab('events')}
          className={`py-2 px-3.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
            subTab === 'events'
              ? 'bg-amber-900 border border-amber-400 text-amber-100 shadow-[0_0_12px_rgba(255,183,3,0.4)]'
              : 'bg-[#141624] border border-[#232738] text-[#8d99ae] hover:text-white'
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
          <span>異事檔案 ({encounteredEvents.length}/{eventList.length})</span>
        </button>

        <button
          onClick={() => setSubTab('orbs')}
          className={`py-2 px-3.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
            subTab === 'orbs'
              ? 'bg-cyan-900 border border-cyan-400 text-cyan-100 shadow-[0_0_12px_rgba(76,201,240,0.4)]'
              : 'bg-[#141624] border border-[#232738] text-[#8d99ae] hover:text-white'
          }`}
        >
          <Palette className="w-3.5 h-3.5 text-cyan-400" />
          <span>法球質態圖鑑 ({orbList.length})</span>
        </button>

        <button
          onClick={() => setSubTab('mythos')}
          className={`py-2 px-3.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
            subTab === 'mythos'
              ? 'bg-indigo-900 border border-indigo-400 text-indigo-100 shadow-[0_0_12px_rgba(99,102,241,0.4)]'
              : 'bg-[#141624] border border-[#232738] text-[#8d99ae] hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>教團世界觀秘話</span>
        </button>
      </div>

      {/* Sub Tab 1: Weathers Codex */}
      {subTab === 'weathers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {weatherList.map((w) => {
            const isDiscovered = discoveredWeathers.includes(w.id);

            return (
              <div
                key={w.id}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-all ${
                  isDiscovered
                    ? 'bg-[#141624] border-[#2c3048] hover:border-purple-400/70'
                    : 'bg-[#10121c] border-[#1d202e] opacity-60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#1e2235] pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-cinzel font-bold text-white text-sm">
                        {w.name}
                      </span>
                      <span className="text-[10px] font-mono text-[#8d99ae]">
                        {w.title.split('/')[1] || w.title}
                      </span>
                    </div>
                    {isDiscovered ? (
                      <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
                        <Check className="w-3 h-3" /> 已親歷目睹
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1 bg-[#0b0d14] px-2 py-0.5 rounded border border-[#222538]">
                        <Lock className="w-3 h-3" /> 未曾親歷
                      </span>
                    )}
                  </div>

                  {isDiscovered ? (
                    <div className="flex flex-col gap-2 mt-2.5 text-xs text-[#cbd5e1] leading-relaxed">
                      <p className="italic text-[11px] text-[#94a3b8]">"{w.lore}"</p>
                      <div className="bg-[#0c0e18] p-2.5 rounded-lg border border-[#202438] flex flex-col gap-1 text-[11px] font-mono">
                        <div>
                          <strong className="text-purple-300">✦ 異象表現：</strong>
                          <span className="text-[#8d99ae]">{w.phenomenon}</span>
                        </div>
                        <div>
                          <strong className="text-emerald-400">✦ 教團策略：</strong>
                          <span className="text-[#8d99ae]">{w.advice}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-4 text-center text-xs font-mono text-[#555d78] italic">
                      「此星空異象尚未降臨過祭壇，靜待深淵天幕的週期更迭以解鎖完整秘錄...」
                    </div>
                  )}
                </div>

                <div className="text-[10px] font-mono text-[#8d99ae] pt-2 border-t border-[#1b1f2e] flex items-center justify-between">
                  <span>次元相位：{w.alignment}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sub Tab 2: Events Archive */}
      {subTab === 'events' && (
        <div className="grid grid-cols-1 gap-3">
          {eventList.map((evt) => {
            const isEncountered = encounteredEvents.includes(evt.id);

            return (
              <div
                key={evt.id}
                className={`rounded-xl border p-4 flex flex-col gap-2.5 transition-all ${
                  isEncountered
                    ? 'bg-[#151726] border-[#31364f]'
                    : 'bg-[#10121c] border-[#1d202e] opacity-60'
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#22273c] pb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-cinzel font-bold text-white text-sm">
                      {evt.name}
                    </span>
                    <span className="text-[10px] font-mono text-amber-300 px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/40">
                      {evt.categoryName}
                    </span>
                  </div>
                  {isEncountered ? (
                    <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" /> 已遭遇收錄
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-[#555d78] flex items-center gap-1">
                      <Lock className="w-3 h-3" /> 尚未遭遇
                    </span>
                  )}
                </div>

                {isEncountered ? (
                  <div className="flex flex-col gap-2 text-xs text-[#cbd5e1] leading-relaxed">
                    <p className="italic text-[11px] text-[#94a3b8]">"{evt.mythos}"</p>
                    <div className="bg-[#0d0f1a] p-2.5 rounded-lg border border-[#20253b] text-[11px] font-mono">
                      <strong className="text-amber-300">✦ 抉擇因果回顧：</strong>
                      <span className="text-[#8d99ae] ml-1">{evt.consequencesSummary}</span>
                    </div>
                  </div>
                ) : (
                  <div className="py-3 text-center text-xs font-mono text-[#555d78] italic">
                    「教團尚未在凡人或星界遭遇此突發異事，請在日常供奉中留意深淵低語...」
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Sub Tab 3: Orb Forms Compendium */}
      {subTab === 'orbs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {orbList.map((form) => {
            const isUnlocked = ascensionsCount >= form.ascensionTier;
            const skinData = ORB_SKINS[form.id as keyof typeof ORB_SKINS];

            return (
              <div
                key={form.id}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-all ${
                  isUnlocked
                    ? 'bg-[#151726] border-purple-500/50 shadow-[0_0_15px_rgba(157,78,221,0.2)]'
                    : 'bg-[#0f111a] border-[#1d202e] opacity-50'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 border-b border-[#202438] pb-2.5">
                    {/* Orb Mini Specimen */}
                    <div
                      className="w-12 h-12 rounded-full shrink-0 relative flex items-center justify-center shadow-lg"
                      style={{
                        background: skinData ? skinData.gradient : '#c77dff',
                        boxShadow: isUnlocked && skinData ? skinData.glowShadow : 'none'
                      }}
                    >
                      <div
                        className="w-14 h-14 rounded-full border border-dashed pointer-events-none absolute"
                        style={{ borderColor: skinData?.runeColor || '#c77dff' }}
                      />
                    </div>

                    <div>
                      <h4 className="font-cinzel font-bold text-white text-sm">
                        {form.name}
                      </h4>
                      <span className="text-[10px] font-mono text-purple-300 block">
                        解鎖門檻：{form.ascensionTier === 0 ? '最初原典' : `需 ${form.ascensionTier} 次深淵覺醒`}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 mt-2.5 text-xs text-[#cbd5e1] leading-relaxed">
                    <p className="italic text-[11px] text-[#94a3b8]">"{form.originMyth}"</p>
                    <div className="bg-[#0c0e18] p-2 rounded-lg border border-[#1f2438] text-[11px] font-mono">
                      <strong className="text-cyan-300">✦ 秘術性質：</strong>
                      <span className="text-[#8d99ae] ml-1">{form.esotericProperties}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#1d2133] flex items-center justify-between text-[10px] font-mono">
                  <span className={isUnlocked ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                    {isUnlocked ? '✦ 法相已覺醒具象' : '✧ 封印於更高維度'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sub Tab 4: Mythos & Genesis */}
      {subTab === 'mythos' && (
        <div className="bg-[#131522] border border-[#262b42] rounded-xl p-5 flex flex-col gap-4 text-xs leading-relaxed text-[#cbd5e1]">
          <div>
            <h4 className="font-cinzel text-base font-bold text-amber-300 border-b border-[#242940] pb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>《深淵原初之書》節選 (Genesis of the Orb)</span>
            </h4>
            <p className="mt-2 text-[#94a3b8] leading-relaxed">
              在凡人國度的地質記錄尚未開始之前，法球便已懸浮於此深穴之中。古代抄本記載，它並非來自已知的任何星系，而是一枚從高維度宇宙墜入物質世界的「星界晶核」。凡人的肉眼看見的是紫光與圓弧，而在學者以心靈窺探時，看見的卻是一座無始無終、不斷吞吐時空的宏大維度門扉。
            </p>
          </div>

          <div className="bg-[#0c0e18] p-3.5 rounded-xl border border-[#20253d] flex flex-col gap-2">
            <span className="font-bold text-purple-300 font-cinzel text-xs">
              ✦ 教團的三條無上戒律 (The Three Dogmas)
            </span>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-[#8d99ae] font-mono">
              <li>
                <strong>一、供奉不息</strong>：法球的光芒源於靈能的聚焦。唯有日夜虔誠叩問，深淵方能回以真理與繁榮。
              </li>
              <li>
                <strong>二、順天應變</strong>：深淵天象乃古神呼吸。風暴來時當振臂叩問，迷霧降時當靜思典籍，血雨沐時當充盈糧倉。
              </li>
              <li>
                <strong>三、捨凡入聖</strong>：當凡人教團的累積達到極限，切莫留戀肉體短暫的安寧。果斷啟動宇宙覺醒，於涅槃中迎娶更高神格！
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
