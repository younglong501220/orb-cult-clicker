import { AbyssalRelic, ExpeditionDestination } from '../types/game';

export const INITIAL_RELICS: Record<string, AbyssalRelic> = {
  eye_endless_night: {
    id: 'eye_endless_night',
    name: '永夜之眼',
    title: 'Eye of Endless Night',
    description: '從無光地溝的古神沉眠之所打撈起的黑色晶體，洞悉萬物靈能流動。',
    passiveEffect: '全資源產量 +15%',
    unlocked: false,
    tier: 'rare',
    iconName: 'eye',
    effects: {
      allMult: 1.15
    }
  },
  soul_devouring_tablet: {
    id: 'soul_devouring_tablet',
    name: '噬魂石板',
    title: 'Soul-Devouring Tablet',
    description: '鐫刻著無名星際文字的黑曜石殘碑，觸碰者能直接引導深淵潮汐。',
    passiveEffect: '信仰產量 +25%，基礎點擊力 +3',
    unlocked: false,
    tier: 'rare',
    iconName: 'tablet',
    effects: {
      devotionMult: 1.25,
      clickPowerAdd: 3
    }
  },
  evergrowth_core: {
    id: 'evergrowth_core',
    name: '生生不息之核',
    title: 'Evergrowth Core',
    description: '自腐爛星雲中凝結出的綠色搏動核心，菌絲以其為養料瘋狂增殖。',
    passiveEffect: '糧食產量 +35%，信徒招募費用 -15%',
    unlocked: false,
    tier: 'epic',
    iconName: 'sprout',
    effects: {
      foodMult: 1.35
    }
  },
  void_magnetic_cone: {
    id: 'void_magnetic_cone',
    name: '虛空磁化星錐',
    title: 'Void Magnetic Cone',
    description: '旋轉於地底重力斷層的奇異合金，能強行吸附深層黑石礦脈。',
    passiveEffect: '黑石開採 +40%，點擊暴擊傷害 +60%',
    unlocked: false,
    tier: 'epic',
    iconName: 'magnet',
    effects: {
      stoneMult: 1.4,
      critMultAdd: 0.6
    }
  },
  ancient_astrolabe: {
    id: 'ancient_astrolabe',
    name: '古神殘破星盤',
    title: 'Ancient Astrolabe',
    description: '記錄著三千世界歲差週期的青銅星盤，使學者得以窺視真理捷徑。',
    passiveEffect: '禁忌知識產量 +50%，遠征耗時 -25%',
    unlocked: false,
    tier: 'legendary',
    iconName: 'astrolabe',
    effects: {
      knowledgeMult: 1.5,
      expeditionSpeedMult: 0.75
    }
  },
  grail_immortal_blood: {
    id: 'grail_immortal_blood',
    name: '不朽黑血聖杯',
    title: 'Grail of Immortal Blood',
    description: '盛滿永不凝固的古神原初黑血，被奉為靈魂煉金術士的至高聖物。',
    passiveEffect: '深淵之血產量 +100%，暴擊率 +8%',
    unlocked: false,
    tier: 'cosmic',
    iconName: 'grail',
    effects: {
      bloodMult: 2.0,
      critChanceAdd: 0.08
    }
  }
};

export const EXPEDITION_DESTINATIONS: ExpeditionDestination[] = [
  {
    id: 'void_trench',
    name: '無光地溝',
    dimension: '物質界地底深度 12,000 米',
    description: '深入岩漿層下方的古代裂隙，探索被歲月埋葬的深淵遺跡。風險較低。',
    duration: 35,
    requiredCultists: 1,
    foodCost: 25,
    dropChance: 0.45,
    relicDropPool: ['eye_endless_night', 'soul_devouring_tablet'],
    baseResourceRewards: {
      devotion: 60,
      stone: 40,
      knowledge: 15
    }
  },
  {
    id: 'river_oblivion',
    name: '忘川冥河',
    dimension: '冥靈虛數次元',
    description: '派遣信徒靈魂沿著星界以太河流溯流而上，搜尋漂流的古神菌種與生機。',
    duration: 65,
    requiredCultists: 2,
    foodCost: 50,
    stoneCost: 20,
    dropChance: 0.4,
    relicDropPool: ['evergrowth_core', 'void_magnetic_cone'],
    baseResourceRewards: {
      devotion: 140,
      stone: 80,
      knowledge: 35
    }
  },
  {
    id: 'ossuary_nebula',
    name: '骸骨星雲',
    dimension: '破碎星體墓地',
    description: '穿越時空裂隙抵達死亡星系，打撈漂浮在星塵中的古代星盤與禁忌符印。',
    duration: 110,
    requiredCultists: 3,
    foodCost: 90,
    stoneCost: 50,
    dropChance: 0.35,
    relicDropPool: ['ancient_astrolabe', 'void_magnetic_cone'],
    baseResourceRewards: {
      devotion: 300,
      stone: 150,
      knowledge: 80,
      blood: 1
    }
  },
  {
    id: 'black_sun_sanctum',
    name: '黑日神殿',
    dimension: '終焉維度中心',
    description: '古神真身曾駐足的星域核心。此處時空極度扭曲，唯有最堅毅的探險隊方能生還。',
    duration: 180,
    requiredCultists: 4,
    foodCost: 160,
    stoneCost: 100,
    dropChance: 0.35,
    relicDropPool: ['grail_immortal_blood', 'ancient_astrolabe'],
    baseResourceRewards: {
      devotion: 700,
      stone: 300,
      knowledge: 200,
      blood: 3
    }
  }
];
