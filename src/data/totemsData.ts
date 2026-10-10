import { TotemAuraDef } from '../types/game';

export const TOTEM_BUILDING_COST = {
  stone: 120,
  devotion: 150,
  knowledge: 40
};

export const TOTEM_AURAS: Record<string, TotemAuraDef> = {
  totem_flesh: {
    id: 'totem_flesh',
    name: '豐饒之血光環',
    subtitle: 'Flesh Abundance Aura',
    description: '焚燒大量貢品糧食祭祀圖騰，溫室菌絲超頻生長，並降低誘惑迷途者入教的口糧要求。',
    costResource: 'food',
    costAmount: 100,
    duration: 120,
    color: '#06d6a0',
    effects: {
      foodMult: 1.6,
      recruitCostDiscount: 0.3
    }
  },
  totem_aegis: {
    id: 'totem_aegis',
    name: '堅石壁壘光環',
    subtitle: 'Obsidian Aegis Aura',
    description: '以深層黑石原礦獻祭圖騰，激發防護力場，大幅提升礦脈開採並降低加固擴建墓室的損耗。',
    costResource: 'stone',
    costAmount: 120,
    duration: 120,
    color: '#94a3b8',
    effects: {
      stoneMult: 1.6,
      housingCostDiscount: 0.3
    }
  },
  totem_truth: {
    id: 'totem_truth',
    name: '全知狂瀾光環',
    subtitle: 'Whispering Truth Aura',
    description: '點燃浸透禁忌符號的古卷，圖騰投射出無數全知之眼，加速典籍抄寫並提升自動虹吸脈衝！',
    costResource: 'knowledge',
    costAmount: 80,
    duration: 90,
    color: '#4cc9f0',
    effects: {
      knowledgeMult: 1.8,
      autoPulseAdd: 2
    }
  },
  totem_void: {
    id: 'totem_void',
    name: '宇宙共振光環',
    subtitle: 'Cosmic Resonance Aura',
    description: '以精純信仰與一滴神聖深淵之血供奉圖騰之巔，激發究極光環，全資源產量翻倍並大幅提升暴擊！',
    costResource: 'devotion',
    costAmount: 300,
    extraCostBlood: 1,
    duration: 60,
    color: '#ff006e',
    effects: {
      allMult: 2.0,
      critChanceAdd: 0.15
    }
  }
};
