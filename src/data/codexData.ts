export interface CodexWeatherEntry {
  id: string;
  name: string;
  title: string;
  lore: string;
  phenomenon: string;
  advice: string;
  alignment: string;
}

export interface CodexEventEntry {
  id: string;
  name: string;
  categoryName: string;
  mythos: string;
  consequencesSummary: string;
}

export interface CodexOrbFormEntry {
  id: string;
  name: string;
  ascensionTier: number;
  originMyth: string;
  esotericProperties: string;
}

export const CODEX_WEATHERS: Record<string, CodexWeatherEntry> = {
  calm: {
    id: 'calm',
    name: '沉寂星空',
    title: 'Calm Void / 虛空凝滯期',
    lore: '當群星在各自的幽暗軌道上屏息時，深淵維度的靈能引力場呈現完美的鏡面平衡。沒有躁動，亦無紊亂，萬物在安謐中接受法球最初的洗禮。',
    phenomenon: '星空呈深青墨色，法球低頻共鳴，無劇烈能量逸散。',
    advice: '此時全資源產能平穩 (+10%)，適合梳理教團結構，穩健拓建墓室與積蓄口糧。',
    alignment: '中立虛空 ✦ 秩序'
  },
  psionic_storm: {
    id: 'psionic_storm',
    name: '靈能風暴',
    title: 'Psionic Storm / 狂躁天雷',
    lore: '深淵之眼在天穹裂隙中眨眼，撕裂了以太界限。高濃度的電漿靈能如暴瀑傾瀉，法球表面翻騰起耀眼紫白雷弧，信徒的觸覺被數千倍放大！',
    phenomenon: '天幕閃耀粉紫色靈能電弧，空氣中充滿臭氧與古神低語。',
    advice: '點擊信仰獲得 2.0x 翻倍加成！若解鎖了【脈衝超頻共振】，自動採集頻率亦同步翻倍，為全力爆發手動供奉的黃金期！',
    alignment: '狂熱深淵 ✦ 混沌'
  },
  void_fog: {
    id: 'void_fog',
    name: '虛空迷霧',
    title: 'Void Fog / 忘川之靄',
    lore: '來自零度維度的蒼白星雲冷凝下沉，遮蔽了凡人的凡胎肉眼。信徒們在迷霧中難辨方向，耕作與採礦效率銳減，唯有心靈脫離肉體的學者能在此刻洞悉宇宙全貌。',
    phenomenon: '青藍幽冷霧氣自地表瀰漫，視距縮減，光線折射出異次元倒影。',
    advice: '常規資源產量暫緩 -40%，但深淵學者的禁忌知識產量直接飆升 +100%！建議在迷霧降臨前將信徒主力指派為學者！',
    alignment: '以太沉眠 ✦ 智識'
  },
  blood_rain: {
    id: 'blood_rain',
    name: '血雨侵蝕',
    title: 'Blood Rain / 鮮血降靈',
    lore: '當古老的星體巨靈在外太空獵場受創，其滴落的靈能血液化作甘霖灑落凡間。濃稠的猩紅雨水滲入溫室土壤，深淵菌絲如活物般貪婪吮吸，繁衍出無窮血肉。',
    phenomenon: '赤紅黏稠的雨絲垂直垂落，伴隨芬芳的鐵鏽與腐植異香。',
    advice: '農夫糧食產量直接飆升 +100%！此時為教團儲備糧秣與大舉招募迷途信徒的最佳良機！',
    alignment: '血肉滋養 ✦ 狂喜'
  },
  astral_alignment: {
    id: 'astral_alignment',
    name: '群星連珠',
    title: 'Astral Alignment / 歲差神格',
    lore: '三千六百年方有一會的星辰連線。多重維度的重力透鏡精準對焦於祭壇中央，法球獲得了星宿幾何學的無盡靈力灌注，所有物理定律為之暫時臣服。',
    phenomenon: '夜幕上浮現出金色的星宿幾何連線，法球發出純淨天籟之音。',
    advice: '全資源產能暴增 +50%，點擊力提升 +30%！此時若配合開啟【狂熱爆發】，將迎來教團產出的巔峰奇蹟！',
    alignment: '至高星儀 ✦ 豐沛'
  },
  magnetic_pulse: {
    id: 'magnetic_pulse',
    name: '黑石磁暴',
    title: 'Magnetic Pulse / 地心逆脈',
    lore: '埋藏於地幔深處的古老黑石礦脈受到深淵引力波牽引，爆發出強烈的地底磁暴。岩壁在震動中自動剝離鬆解，黝黑的礦石如磁鐵般主動響應礦工的鑿具。',
    phenomenon: '空氣中漂浮微小的綠藍色磁極光斑，金屬與岩層發出蜂鳴共鳴。',
    advice: '黑石開採產量直接翻倍 (2.0x)！建議及時將閒置信徒指派為黑石礦工，為擴建地下宿舍打下雄厚基石！',
    alignment: '地心共振 ✦ 實體'
  }
};

export const CODEX_EVENTS: Record<string, CodexEventEntry> = {
  chasm_tremor: {
    id: 'chasm_tremor',
    name: '黑石岩層大震顫',
    categoryName: '地底危機 (CRISIS)',
    mythos: '祭壇深層的黑石地層不僅是建築原料，更是封印古代巨構的肋骨。當巨獸在沉睡中翻身，地脈的震顫考驗著教團的危機應對能力。',
    consequencesSummary: '加固坑道可獲得【地脈穩固】增益 (+60% 黑石)；引導法球紫炎可轉化為知識；搜刮碎石則有急難補貼。'
  },
  inquisition_patrol: {
    id: 'inquisition_patrol',
    name: '異端審判庭抵達荒原',
    categoryName: '審判威脅 (CRISIS)',
    mythos: '地表王國的聖堂獵巫騎士手持淨化火炬，試圖撲滅深淵的啟蒙之火。凡人的盲信在法球的宇宙真理面前脆弱如薄紙，唯待意志的博弈。',
    consequencesSummary: '可消耗信仰將審判官直接轉化為信徒 (+2 信徒)；設伏繳獲聖物輜重；或藉由深淵匿跡避其鋒芒。'
  },
  blood_moon_eclipse: {
    id: 'blood_moon_eclipse',
    name: '深淵血月大凌日',
    categoryName: '星象奇蹟 (ASTRAL)',
    mythos: '血月非凡間之月，而是深淵主宰隔著次元帷幕投下的一瞥眼眸。赤紅射線直擊法球，將信徒靈魂深處的凡胎枷鎖短暫熔解。',
    consequencesSummary: '舉行血月祭可獲【血月狂潮】增益 (+100% 信仰)；舉行通靈血祭獲取大量信仰與深淵之血；或抄錄稀有星象幾何。'
  },
  wandering_heretic_scholar: {
    id: 'wandering_heretic_scholar',
    name: '流亡的禁忌學者叩門',
    categoryName: '訪客降臨 (VISITOR)',
    mythos: '世間偶有被法球夢境選中的苦行者，他們割裂雙目以避凡塵擾攘，循著以太共振的低語跋涉荒野，懷揣被帝國焚毀的古代殘卷。',
    consequencesSummary: '接納老者可獲高智慧信徒與【先驅智識】(+80% 知識)；搜身沒收則可立即掠奪大批禁忌符號。'
  },
  orb_hungers: {
    id: 'orb_hungers',
    name: '幽暗靈能的大飢渴',
    categoryName: '法球神諭 (OMEN)',
    mythos: '法球並非死物，它是一顆有著心跳與脈動的星界心臟。每當它擴張意識節點，便會發出如深海巨獸般的飢渴咆哮，索求萬物精華。',
    consequencesSummary: '奉獻血肉可討得【法球恩寵】(+75% 全產量)；投餵黑石引發微型共鳴；抗拒則需承受靈能反噬。'
  }
};

export const CODEX_ORB_FORMS: Record<string, CodexOrbFormEntry> = {
  classic_violet: {
    id: 'classic_violet',
    name: '幽暗紫境 (Classic Void Violet)',
    ascensionTier: 0,
    originMyth: '誕生於初火未燃的無光深淵。最初的朝聖者在古老洞窟深處發現了這顆靜靜懸浮的紫晶球體，其表面流動著超越三維空間的幾何符文，引導著凡人走向覺醒。',
    esotericProperties: '基礎虛空同調質態，凝聚純粹的靈能微塵，散發溫和而恆久的紫色神聖光環。'
  },
  crimson_bloodmoon: {
    id: 'crimson_bloodmoon',
    name: '猩紅血月 (Crimson Bloodmoon)',
    ascensionTier: 1,
    originMyth: '經歷凡人維度的第一次徹底崩解與重塑，法球飲盡了整座教團的鮮血供奉。它的紫質核心轉化為燃燒的猩紅血精，如沸騰的恆星之核，宣告凡人教團已晉升為血肉祭儀。',
    esotericProperties: '血祭共鳴態，燃燒著赤紅烈焰與血滴粒子，對凡人信徒的狂熱具有不可抗拒的心靈支配力。'
  },
  spectral_cyan: {
    id: 'spectral_cyan',
    name: '幽冥極光 (Spectral Aurora)',
    ascensionTier: 2,
    originMyth: '二次覺醒後，法球破開幽冥冰川維度，汲取了絕對零度宇宙深處的幽靈極光。其色如深海冰魄，凝視它的人彷彿能看見億萬已逝信徒的靈魂在極光環中翩翩起舞。',
    esotericProperties: '零度極光質態，散發幽藍天光與冰霜星雲，超脫世俗溫度，精神力凝聚速度臻至化境。'
  },
  golden_eternity: {
    id: 'golden_eternity',
    name: '黃金永恆 (Golden Eternity)',
    ascensionTier: 3,
    originMyth: '三次輪迴終成正果，法球蛻去了深淵的幽暗外殼，顯現出古神最初的創世形態——純金的宇宙意志之日。群星跪拜，其耀眼光芒能驅散億萬光年的虛無長夜。',
    esotericProperties: '神格創生形態，金日烈焰奔騰，符文環化作太陽耀斑，象徵教團已躋身宇宙主宰之列。'
  },
  abyssal_singularity: {
    id: 'abyssal_singularity',
    name: '虛空奇點 (Abyssal Singularity)',
    ascensionTier: 5,
    originMyth: '終極五次覺醒的極致境界。法球坍縮為吞噬一切的宇宙黑洞奇點，重力在此失序，時間在此靜止。它不再僅是供奉之物，而是整個宇宙走向最終寂滅與新生的源頭。',
    esotericProperties: '超越維度極限的事件視界，伴隨全息霓虹引力波與空間扭曲裂紋，象徵萬物之終焉與原初。'
  }
};
