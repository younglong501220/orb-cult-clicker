import { RandomEvent } from '../types/game';

export const RANDOM_EVENTS: RandomEvent[] = [
  {
    id: 'chasm_tremor',
    title: '【地底異動】黑石岩層大震顫',
    category: 'crisis',
    flavour: '祭壇深處突然傳來沉重的地殼碎裂聲，黑石採石場發生大範圍坍塌風險，粉塵如暴雪般傾瀉！',
    options: [
      {
        label: '【消耗黑石與信徒加固】',
        description: '消耗 30 黑石，修葺支撐岩柱保護礦脈。',
        requirements: { stone: 30 },
        outcomeText: '礦工們奮勇搶修，地脈穩固！黑石產量獲得「地脈穩固」增益 (+60% 持續 60 秒)。',
        consequence: (state, addBuff) => {
          addBuff({
            id: `buff-stone-${Date.now()}`,
            name: '地脈穩固',
            type: 'stone',
            multiplier: 1.6,
            timeLeft: 60
          });
          return { stone: Math.max(0, state.stone - 30) };
        }
      },
      {
        label: '【引導法球靈能平息震顫】',
        description: '消耗 50 信仰，以法球神聖紫炎鎮壓地脈。',
        requirements: { devotion: 50 },
        outcomeText: '法球光芒穿透裂縫，震懾了地底虛空！意外震出了古老星屑 (+60 禁忌知識)。',
        consequence: (state) => ({
          devotion: Math.max(0, state.devotion - 50),
          knowledge: state.knowledge + 60
        })
      },
      {
        label: '【任其坍塌，蒐集外露礦石】',
        description: '不消耗資源，任由部分坑道崩解，搜刮崩落物。',
        outcomeText: '部分採石坑道損毀，但搜刮到了外露的黑石精華 (+80 黑石，但信仰暫時波動 -20)。',
        consequence: (state) => ({
          stone: state.stone + 80,
          devotion: Math.max(0, state.devotion - 20)
        })
      }
    ]
  },
  {
    id: 'inquisition_patrol',
    title: '【審判危機】異端審判庭抵達荒原',
    category: 'crisis',
    flavour: '地表王國的聖火獵巫審判團探查到了幽暗地穴的紫光，一隊全副武裝的聖職者正在洞口外圍徘徊！',
    options: [
      {
        label: '【釋放深淵低語恐懼】',
        description: '消耗 60 信仰，將深淵幻象灌入審判官腦海。',
        requirements: { devotion: 60 },
        outcomeText: '審判官們在瘋狂狂亂中倒戈，其中 2 名迷途者跪求加入教團！(+2 信徒)',
        consequence: (state) => {
          const newCultists = Math.min(state.maxCultists, state.cultists + 2);
          return {
            devotion: Math.max(0, state.devotion - 60),
            cultists: newCultists
          };
        }
      },
      {
        label: '【誘敵深入，繳獲聖殿輜重】',
        description: '消耗 30 糧食佈置陷阱伏擊，掠奪其馬車物資。',
        requirements: { food: 30 },
        outcomeText: '伏擊大獲全勝！搜刮到聖殿採掘物與典籍 (+60 黑石，+40 禁忌知識)。',
        consequence: (state) => ({
          food: Math.max(0, state.food - 30),
          stone: state.stone + 60,
          knowledge: state.knowledge + 40
        })
      },
      {
        label: '【全體隱蔽，屏息靜默】',
        description: '熄滅祭壇燭火，全體靜默偽裝。',
        outcomeText: '審判團未有察覺而撤離，但教團因過度壓抑獲得了「深淵匿跡」增益 (+30% 全產量持續 45 秒)。',
        consequence: (_state, addBuff) => {
          addBuff({
            id: `buff-stealth-${Date.now()}`,
            name: '深淵匿跡',
            type: 'all',
            multiplier: 1.3,
            timeLeft: 45
          });
          return {};
        }
      }
    ]
  },
  {
    id: 'blood_moon_eclipse',
    title: '【血月天象】深淵血月大凌日',
    category: 'astral',
    flavour: '幽暗天空中的赤紅殘月升至中天，法球表面翻湧起如沸騰般的血浪，全體信徒體內的血液開始躁動狂歌！',
    options: [
      {
        label: '【舉行血月狂歡祭】',
        description: '耗費 40 糧食設宴供奉，引爆全體狂熱。',
        requirements: { food: 40 },
        outcomeText: '信徒們陷入狂喜，獲得「血月狂潮」增益 (所有信仰產量 +100% 持續 60 秒)！',
        consequence: (state, addBuff) => {
          addBuff({
            id: `buff-bloodmoon-${Date.now()}`,
            name: '血月狂潮',
            type: 'devotion',
            multiplier: 2.0,
            timeLeft: 60
          });
          return { food: Math.max(0, state.food - 40) };
        }
      },
      {
        label: '【血月通靈血祭儀式】',
        description: '消耗 1 名信徒向血月獻祭 (獲得巨大瞬間回報)。',
        requirements: { cultists: 2 },
        outcomeText: '血月的射線直接灌入祭台！獲得 +200 信仰與 +3 滴深淵之血！',
        consequence: (state) => ({
          cultists: Math.max(1, state.cultists - 1),
          devotion: state.devotion + 200,
          blood: state.blood + 3,
          sacrificesCount: state.sacrificesCount + 1
        })
      },
      {
        label: '【冷靜觀星抄錄符文】',
        description: '命令學者記錄血月引發的法球光譜。',
        outcomeText: '學者抄錄下了珍稀的星象幾何學 (+50 禁忌知識)。',
        consequence: (state) => ({
          knowledge: state.knowledge + 50
        })
      }
    ]
  },
  {
    id: 'wandering_heretic_scholar',
    title: '【盲目朝聖者】流亡的禁忌學者叩門',
    category: 'visitor',
    flavour: '一位雙眼蒙著黑布、懷揣著殘破古卷的老者倒在祭壇階梯前，他聲稱在夢中跟隨法球的嗡鳴跋涉了千里！',
    options: [
      {
        label: '【賜予聖水與糧食接納入教】',
        description: '消耗 20 糧食救治，使其成為信徒。',
        requirements: { food: 20 },
        outcomeText: '老者感激涕零，誓死侍奉！獲得 1 名高智慧信徒，並獲贈「先驅智識」增益 (知識產量 +80% 持續 60 秒)。',
        consequence: (state, addBuff) => {
          addBuff({
            id: `buff-scholar-${Date.now()}`,
            name: '先驅智識',
            type: 'knowledge',
            multiplier: 1.8,
            timeLeft: 60
          });
          const newCultists = Math.min(state.maxCultists, state.cultists + 1);
          return {
            food: Math.max(0, state.food - 20),
            cultists: newCultists
          };
        }
      },
      {
        label: '【搜身並奪取其隨身古卷】',
        description: '不施捨糧食，直接沒收其攜帶的星界典籍。',
        outcomeText: '奪取了泛黃的古卷，解讀出龐大深奧的禁忌符號 (+75 禁忌知識)。',
        consequence: (state) => ({
          knowledge: state.knowledge + 75
        })
      }
    ]
  },
  {
    id: 'orb_hungers',
    title: '【法球渴求】幽暗靈能的大飢渴',
    category: 'omen',
    flavour: '法球發出劇烈的心跳沉悶聲，周圍的空氣急遽降溫，深紫色的光暈正在強行吸食周圍的一切生機！',
    options: [
      {
        label: '【奉獻豐盛血肉貢品】',
        description: '消耗 50 糧食平息其飢餓。',
        requirements: { food: 50 },
        outcomeText: '法球得到滿足，歡欣震顫！賜予「法球恩寵」增益 (全局所有產量 +75% 持續 60 秒)！',
        consequence: (state, addBuff) => {
          addBuff({
            id: `buff-orbfavour-${Date.now()}`,
            name: '法球恩寵',
            type: 'all',
            multiplier: 1.75,
            timeLeft: 60
          });
          return { food: Math.max(0, state.food - 50) };
        }
      },
      {
        label: '【獻上純粹的黑石靈核】',
        description: '消耗 40 黑石投餵法球。',
        requirements: { stone: 40 },
        outcomeText: '黑石被法球瞬間同化，觸發了微型共鳴！立即獲得 +120 信仰！',
        consequence: (state) => ({
          stone: Math.max(0, state.stone - 40),
          devotion: state.devotion + 120
        })
      },
      {
        label: '【強行以意志抵禦吸吮】',
        description: '不交出物資，用信徒意志築起防線。',
        outcomeText: '雖然扛住了吸吮，但法球不悅地釋放反噬，信仰微損 (-25 信仰)。',
        consequence: (state) => ({
          devotion: Math.max(0, state.devotion - 25)
        })
      }
    ]
  }
];
