export type JobType = 'prayers' | 'farmers' | 'miners' | 'scholars' | 'alchemists';

export interface WorkersState {
  prayers: number;
  farmers: number;
  miners: number;
  scholars: number;
  alchemists: number;
}

export interface UpgradeLevel {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category?: 'classic' | 'automation';
  level: number;
  maxLevel?: number;
  costDevotion: number;
  costKnowledge: number;
  costStone?: number;
  costBlood?: number;
  multiplierDevotionCost: number;
  multiplierKnowledgeCost: number;
  iconName: string;
  unlocked: boolean;
}

export interface BuildingState {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  count: number;
  costFood: number;
  costDevotion: number;
  costStone: number;
  costBlood?: number;
  multiplier: number;
  effectDescription: string;
  unlocked: boolean;
}

export interface CosmicOmen {
  id: string;
  title: string;
  description: string;
  rewardType: 'devotion' | 'knowledge' | 'food' | 'frenzy';
  rewardAmount: number;
  x: number;
  y: number;
  duration: number;
}

export interface ActiveBuff {
  id: string;
  name: string;
  type: 'all' | 'devotion' | 'food' | 'stone' | 'knowledge' | 'click';
  multiplier: number; // e.g. 1.5 = +50%
  timeLeft: number; // seconds remaining
  iconName?: string;
}

export interface Achievement {
  id: string;
  name: string;
  titleReward: string;
  category: 'clicks' | 'sacrifices' | 'production' | 'cultists' | 'knowledge' | 'ascension';
  description: string;
  target: number;
  unlocked: boolean;
  claimed: boolean;
  buffRewardDesc: string;
  buffType: ActiveBuff['type'];
  buffMultiplier: number;
  buffDuration: number;
}

export interface EventOption {
  label: string;
  description: string;
  requirements?: {
    food?: number;
    devotion?: number;
    stone?: number;
    knowledge?: number;
    cultists?: number;
  };
  outcomeText: string;
  consequence: (state: GameState, addBuff: (buff: ActiveBuff) => void) => Partial<GameState>;
}

export interface RandomEvent {
  id: string;
  title: string;
  category: 'omen' | 'crisis' | 'visitor' | 'astral';
  flavour: string;
  options: EventOption[];
}

export type OrbSkinId =
  | 'classic_violet'
  | 'crimson_bloodmoon'
  | 'spectral_cyan'
  | 'golden_eternity'
  | 'abyssal_singularity';

export interface OrbSkinDef {
  id: OrbSkinId;
  name: string;
  subtitle: string;
  reqAscensions: number;
  description: string;
  gradient: string;
  glowShadow: string;
  runeColor: string;
  accentTextColor: string;
  particleColors: string[];
  critColors: string[];
}

export type AbyssalWeatherType =
  | 'calm'
  | 'psionic_storm'
  | 'void_fog'
  | 'blood_rain'
  | 'astral_alignment'
  | 'magnetic_pulse';

export interface AbyssalWeather {
  id: AbyssalWeatherType;
  name: string;
  subtitle: string;
  description: string;
  duration: number;
  timeLeft: number;
  accentColor: string;
  effects: {
    clickMult?: number;
    devotionMult?: number;
    foodMult?: number;
    stoneMult?: number;
    knowledgeMult?: number;
    allMult?: number;
  };
}

export interface LogEntry {
  id: string;
  timestamp: string;
  text: string;
  type: 'info' | 'milestone' | 'warning' | 'frenzy' | 'ritual';
}

export interface GameState {
  // Core Resources
  devotion: number;
  totalDevotionGathered: number;
  cultists: number;
  maxCultists: number;
  food: number;
  stone: number;
  knowledge: number;
  blood: number;
  ascensionEchoes: number;

  // Stats
  clickCount: number;
  sacrificesCount: number;
  ascensionsCount: number;
  gameStartTime: number;

  // Mechanics
  clickPower: number;
  critChance: number;
  critMultiplier: number;
  frenzyActive: boolean;
  frenzyTimeLeft: number;
  frenzyMultiplier: number;
  frenzyCooldown: number;

  // Active Buffs
  activeBuffs: ActiveBuff[];

  // Equipped Title & Equipped Orb Skin
  equippedTitle: string;
  equippedSkin: OrbSkinId;

  // Weather System
  weather: AbyssalWeather;
  nextWeatherId: AbyssalWeatherType;

  // Automation & Research
  autoGatherPulsePerSec: number;
  autoCritEnabled: boolean;
  autoAbsorbOmens: boolean;

  // Achievements
  achievements: Record<string, Achievement>;

  // Workforce
  workers: WorkersState;

  // Buildings & Upgrades
  buildings: Record<string, BuildingState>;
  upgrades: Record<string, UpgradeLevel>;

  // Expeditions & Relics
  activeExpedition: ActiveExpedition | null;
  relics: Record<string, AbyssalRelic>;
  expeditionsCompleted: number;

  // Totems & Auras
  totemsCount: number;
  activeTotemAuras: ActiveTotemAura[];

  // Settings & Timestamps
  lastSavedTime: number;
  audioMuted: boolean;
  ambientMuted: boolean;
  volume: number;

  // Codex Discovery Tracking
  discoveredWeathers: string[];
  encounteredEvents: string[];
}

export interface AbyssalRelic {
  id: string;
  name: string;
  title: string;
  description: string;
  passiveEffect: string;
  unlocked: boolean;
  tier: 'rare' | 'epic' | 'legendary' | 'cosmic';
  iconName: string;
  effects: {
    allMult?: number;
    devotionMult?: number;
    foodMult?: number;
    stoneMult?: number;
    knowledgeMult?: number;
    bloodMult?: number;
    clickPowerAdd?: number;
    critChanceAdd?: number;
    critMultAdd?: number;
    expeditionSpeedMult?: number;
  };
}

export interface ExpeditionDestination {
  id: string;
  name: string;
  dimension: string;
  description: string;
  duration: number; // in seconds
  requiredCultists: number;
  foodCost: number;
  stoneCost?: number;
  relicDropPool: string[];
  dropChance: number;
  baseResourceRewards: {
    devotion: number;
    stone: number;
    knowledge: number;
    blood?: number;
  };
}

export interface ActiveExpedition {
  id: string;
  destinationId: string;
  destinationName: string;
  startTime: number;
  duration: number;
  timeLeft: number;
  cultistsSent: number;
}

export interface TotemAuraDef {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  costResource: 'food' | 'stone' | 'knowledge' | 'devotion';
  costAmount: number;
  extraCostBlood?: number;
  duration: number;
  color: string;
  effects: {
    allMult?: number;
    devotionMult?: number;
    foodMult?: number;
    stoneMult?: number;
    knowledgeMult?: number;
    clickMult?: number;
    critChanceAdd?: number;
    recruitCostDiscount?: number;
    housingCostDiscount?: number;
    autoPulseAdd?: number;
  };
}

export interface ActiveTotemAura {
  id: string;
  totemId: string;
  name: string;
  timeLeft: number;
  duration: number;
  color: string;
  effects: TotemAuraDef['effects'];
}

export interface OfflineEarnings {
  elapsedSeconds: number;
  devotion: number;
  food: number;
  stone: number;
  knowledge: number;
  blood: number;
}

export interface ProductionRates {
  devotion: number;
  food: number;
  stone: number;
  knowledge: number;
  blood: number;
}

export interface DetailedProductionRates {
  devotionNet: number;
  devotionPrayers: number;
  devotionAuto: number;
  foodGross: number;
  foodDrain: number;
  foodNet: number;
  stoneGross: number;
  stoneDrain: number;
  stoneNet: number;
  knowledgeNet: number;
  bloodNet: number;
}
