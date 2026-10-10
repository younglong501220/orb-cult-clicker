import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  GameState,
  ProductionRates,
  JobType,
  LogEntry,
  CosmicOmen,
  ActiveBuff,
  Achievement,
  RandomEvent,
  EventOption,
  OrbSkinId,
  AbyssalWeatherType,
  OfflineEarnings,
  DetailedProductionRates
} from './types/game';
import { INITIAL_ACHIEVEMENTS } from './data/achievements';
import { RANDOM_EVENTS } from './data/randomEvents';
import { ORB_SKINS } from './data/orbSkins';
import { WEATHER_POOL } from './data/weathers';
import { soundManager } from './utils/audio';
import { HeaderResources } from './components/HeaderResources';
import { ProductionOverviewBar } from './components/ProductionOverviewBar';
import { WeatherForecastBar } from './components/WeatherForecastBar';
import { OrbSanctuary } from './components/OrbSanctuary';
import { WorkTab } from './components/WorkTab';
import { RecruitTab } from './components/RecruitTab';
import { UpgradesTab } from './components/UpgradesTab';
import { ExpeditionTab } from './components/ExpeditionTab';
import { TotemTab } from './components/TotemTab';
import { AchievementsTab } from './components/AchievementsTab';
import { AscensionTab } from './components/AscensionTab';
import { CodexTab } from './components/CodexTab';
import { LogFooter } from './components/LogFooter';
import { SettingsModal } from './components/SettingsModal';
import { RandomEventModal } from './components/RandomEventModal';
import { AchievementToast } from './components/AchievementToast';
import { OfflineProgressModal } from './components/OfflineProgressModal';
import { Users, UserPlus, Flame, Eye, Trophy, BookOpen, Compass, Landmark } from 'lucide-react';
import { INITIAL_RELICS, EXPEDITION_DESTINATIONS } from './data/expeditionsData';
import { TOTEM_AURAS, TOTEM_BUILDING_COST } from './data/totemsData';
import { ExpeditionDestination, TotemAuraDef, ActiveTotemAura } from './types/game';

const STORAGE_KEY = 'ALL_HAIL_THE_ORB_V6';

export interface ResourceCaps {
  devotion: number;
  food: number;
  stone: number;
}

export const calculateResourceCaps = (gameState: GameState): ResourceCaps => {
  const echoBonus = 1 + (gameState.ascensionEchoes || 0) * 0.15;
  const farmBonus = 1 + (gameState.upgrades?.farming?.level || 0) * 0.25;
  const mineBonus = 1 + (gameState.upgrades?.mining?.level || 0) * 0.25;
  const wisdomBonus = 1 + (gameState.upgrades?.wisdom?.level || 0) * 0.20;

  const foodCap = Math.floor(
    (500 + gameState.maxCultists * 100 + (gameState.buildings?.greenhouse?.count || 0) * 350) * farmBonus * echoBonus
  );

  const stoneCap = Math.floor(
    (400 + gameState.maxCultists * 80 + (gameState.buildings?.mineShaft?.count || 0) * 300) * mineBonus * echoBonus
  );

  const devotionCap = Math.floor(
    (2500 + gameState.maxCultists * 300 + (gameState.buildings?.altar?.count || 0) * 600 + (gameState.buildings?.psionicTower?.count || 0) * 800) * wisdomBonus * echoBonus
  );

  return { food: foodCap, stone: stoneCap, devotion: devotionCap };
};

const INITIAL_STATE: GameState = {
  devotion: 0,
  totalDevotionGathered: 0,
  cultists: 0,
  maxCultists: 5,
  food: 20,
  stone: 0,
  knowledge: 0,
  blood: 0,
  ascensionEchoes: 0,

  clickCount: 0,
  sacrificesCount: 0,
  ascensionsCount: 0,
  gameStartTime: Date.now(),
  lastSavedTime: Date.now(),

  clickPower: 1,
  critChance: 0.05,
  critMultiplier: 2.0,
  frenzyActive: false,
  frenzyTimeLeft: 0,
  frenzyMultiplier: 3,
  frenzyCooldown: 0,

  activeBuffs: [],
  equippedTitle: '初叩法球者',
  equippedSkin: 'classic_violet',

  weather: {
    ...WEATHER_POOL.calm,
    timeLeft: WEATHER_POOL.calm.duration
  },
  nextWeatherId: 'psionic_storm',

  autoGatherPulsePerSec: 0,
  autoCritEnabled: false,
  autoAbsorbOmens: false,

  discoveredWeathers: ['calm'],
  encounteredEvents: [],

  achievements: INITIAL_ACHIEVEMENTS,

  workers: {
    prayers: 0,
    farmers: 0,
    miners: 0,
    scholars: 0,
    alchemists: 0
  },

  buildings: {
    altar: {
      id: 'altar',
      name: '深淵祭台',
      subtitle: 'Altar of the Void',
      description: '鐫刻符文石碑，大幅聚攏法球散逸的靈能',
      count: 0,
      costFood: 0,
      costDevotion: 60,
      costStone: 40,
      multiplier: 1.15,
      effectDescription: '祈禱者信仰產出 +15%',
      unlocked: true
    },
    greenhouse: {
      id: 'greenhouse',
      name: '血肉溫室圃',
      subtitle: 'Flesh Greenhouse',
      description: '以深淵熱能培育暗黑菌絲，餵養更多飢渴信徒',
      count: 0,
      costFood: 30,
      costDevotion: 80,
      costStone: 50,
      multiplier: 1.2,
      effectDescription: '農夫糧食產出 +20%',
      unlocked: true
    },
    mineShaft: {
      id: 'mineShaft',
      name: '幽暗深層礦梯',
      subtitle: 'Obsidian Shaft',
      description: '鑿穿地幔直通古老黑石礦脈',
      count: 0,
      costFood: 40,
      costDevotion: 100,
      costStone: 75,
      multiplier: 1.25,
      effectDescription: '礦工黑石產出 +25%',
      unlocked: true
    },
    psionicTower: {
      id: 'psionicTower',
      name: '靈能共鳴塔',
      subtitle: 'Psionic Resonance Tower',
      description: '引導深淵之血淬煉黑石巨塔，永久激發法球靈能共振，大幅強化全域點擊暴擊傷害倍率！',
      count: 0,
      costFood: 0,
      costDevotion: 160,
      costStone: 120,
      costBlood: 2,
      multiplier: 1.5,
      effectDescription: '全域點擊暴擊傷害倍率 +0.75x',
      unlocked: true
    }
  },

  upgrades: {
    clicker: {
      id: 'clicker',
      name: '血之印契 (Blood Inscription)',
      subtitle: '每次點擊法球產生的信仰 +1',
      description: '將鮮血印記烙印於法球表面，大幅強化手動供奉效能',
      category: 'classic',
      level: 0,
      costDevotion: 20,
      costKnowledge: 5,
      multiplierDevotionCost: 1.6,
      multiplierKnowledgeCost: 1.5,
      iconName: 'clicker',
      unlocked: true
    },
    farming: {
      id: 'farming',
      name: '異界肥料 (Eldritch Compost)',
      subtitle: '農夫產量提升 +50%',
      description: '將法球微塵滲入溫室泥土，使暗黑菌菇瘋狂滋長',
      category: 'classic',
      level: 0,
      costDevotion: 40,
      costKnowledge: 15,
      multiplierDevotionCost: 1.8,
      multiplierKnowledgeCost: 1.6,
      iconName: 'farming',
      unlocked: true
    },
    mining: {
      id: 'mining',
      name: '黑石共鳴 (Resonant Pickaxe)',
      subtitle: '礦工產量提升 +40%',
      description: '鎬具淬煉法球暗炎，黑石開採更加迅速',
      category: 'classic',
      level: 0,
      costDevotion: 50,
      costKnowledge: 20,
      multiplierDevotionCost: 1.7,
      multiplierKnowledgeCost: 1.6,
      iconName: 'mining',
      unlocked: true
    },
    wisdom: {
      id: 'wisdom',
      name: '深淵智慧印記 (Sigil of Deep Wisdom)',
      subtitle: '學者產出提升 +50%',
      description: '解析更高維度的古老幾何學，加速禁忌典籍抄寫',
      category: 'classic',
      level: 0,
      costDevotion: 80,
      costKnowledge: 30,
      multiplierDevotionCost: 1.9,
      multiplierKnowledgeCost: 1.7,
      iconName: 'wisdom',
      unlocked: true
    },
    crit: {
      id: 'crit',
      name: '星體穿刺 (Astral Pierce)',
      subtitle: '暴擊率 +5%，暴擊傷害 +100%',
      description: '直視法球核心深處，點擊偶爾引發靈能大爆發',
      category: 'classic',
      level: 0,
      maxLevel: 5,
      costDevotion: 150,
      costKnowledge: 50,
      multiplierDevotionCost: 2.2,
      multiplierKnowledgeCost: 2.0,
      iconName: 'crit',
      unlocked: true
    },
    alchemy: {
      id: 'alchemy',
      name: '深淵煉金術 (Abyssal Alchemy)',
      subtitle: '解鎖【靈魂煉金師】崗位',
      description: '以糧食與黑石提煉純粹的深淵之血，用於極致禁忌儀式',
      category: 'classic',
      level: 0,
      maxLevel: 1,
      costDevotion: 300,
      costKnowledge: 100,
      costStone: 150,
      multiplierDevotionCost: 1,
      multiplierKnowledgeCost: 1,
      iconName: 'alchemy',
      unlocked: true
    },

    // Automation & Abyssal Research Branch
    auto_siphon: {
      id: 'auto_siphon',
      name: '虛空虹吸核心 (Void Siphon Core)',
      subtitle: '自動採集頻率 +1 次/秒',
      description: '消耗禁忌知識構建靈能導管，永久自動汲取法球信仰，大幅降低手動點擊負擔！',
      category: 'automation',
      level: 0,
      maxLevel: 10,
      costDevotion: 40,
      costKnowledge: 20,
      multiplierDevotionCost: 1.6,
      multiplierKnowledgeCost: 1.7,
      iconName: 'auto_siphon',
      unlocked: true
    },
    auto_golem: {
      id: 'auto_golem',
      name: '幽冥靈偶共振 (Spectral Golem Sync)',
      subtitle: '自動採集激活暴擊判定',
      description: '將信徒靈能注入黑石魔偶，使自動虹吸脈衝也能觸發暴擊傷害判定！',
      category: 'automation',
      level: 0,
      maxLevel: 1,
      costDevotion: 120,
      costKnowledge: 60,
      costStone: 80,
      multiplierDevotionCost: 1,
      multiplierKnowledgeCost: 1,
      iconName: 'auto_golem',
      unlocked: true
    },
    auto_omen_net: {
      id: 'auto_omen_net',
      name: '星環引力牽引網 (Gravitational Omen Net)',
      subtitle: '自動吸收深淵之眼與虛空流星',
      description: '在祭壇上方張開微型引力場，自動牽引飄過的宇宙異象並汲取神諭饋贈！',
      category: 'automation',
      level: 0,
      maxLevel: 1,
      costDevotion: 250,
      costKnowledge: 100,
      multiplierDevotionCost: 1,
      multiplierKnowledgeCost: 1,
      iconName: 'auto_omen_net',
      unlocked: true
    },
    auto_overload: {
      id: 'auto_overload',
      name: '脈衝超頻共振 (Pulse Overload Coil)',
      subtitle: '狂熱與風暴期間自動採集頻率翻倍',
      description: '靈能線圈共振，在【狂熱爆發】或【靈能風暴】期間使自動採集頻率提升 100%！',
      category: 'automation',
      level: 0,
      maxLevel: 5,
      costDevotion: 150,
      costKnowledge: 75,
      multiplierDevotionCost: 1.8,
      multiplierKnowledgeCost: 1.7,
      iconName: 'auto_overload',
      unlocked: true
    }
  },

  activeExpedition: null,
  relics: INITIAL_RELICS,
  expeditionsCompleted: 0,
  totemsCount: 0,
  activeTotemAuras: [],

  audioMuted: false,
  ambientMuted: true,
  volume: 0.5
};

export default function App() {
  const [state, setState] = useState<GameState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_STATE,
          ...parsed,
          buildings: { ...INITIAL_STATE.buildings, ...(parsed.buildings || {}) },
          upgrades: { ...INITIAL_STATE.upgrades, ...(parsed.upgrades || {}) },
          workers: { ...INITIAL_STATE.workers, ...(parsed.workers || {}) },
          achievements: { ...INITIAL_ACHIEVEMENTS, ...(parsed.achievements || {}) },
          activeBuffs: parsed.activeBuffs || [],
          equippedSkin: parsed.equippedSkin || 'classic_violet',
          weather: parsed.weather || { ...WEATHER_POOL.calm, timeLeft: WEATHER_POOL.calm.duration },
          nextWeatherId: parsed.nextWeatherId || 'psionic_storm',
          autoGatherPulsePerSec: parsed.autoGatherPulsePerSec ?? 0,
          autoCritEnabled: parsed.autoCritEnabled ?? false,
          autoAbsorbOmens: parsed.autoAbsorbOmens ?? false,
          discoveredWeathers: parsed.discoveredWeathers || ['calm'],
          encounteredEvents: parsed.encounteredEvents || [],
          activeExpedition: parsed.activeExpedition || null,
          relics: { ...INITIAL_RELICS, ...(parsed.relics || {}) },
          expeditionsCompleted: parsed.expeditionsCompleted || 0,
          totemsCount: parsed.totemsCount || 0,
          activeTotemAuras: parsed.activeTotemAuras || [],
          lastSavedTime: parsed.lastSavedTime || Date.now()
        };
      }
    } catch {
      // fallback
    }
    return INITIAL_STATE;
  });

  const [activeTab, setActiveTab] = useState<'work' | 'recruit' | 'upgrades' | 'expedition' | 'totem' | 'achievements' | 'codex' | 'ascension'>('work');
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'init-1',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      text: '法球緩緩旋轉，幽暗光芒照亮石窟，靜待第一位朝聖者...',
      type: 'info'
    }
  ]);

  const [omens, setOmens] = useState<CosmicOmen[]>([]);
  const [saveIndicator, setSaveIndicator] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<RandomEvent | null>(null);
  const [achievementToast, setAchievementToast] = useState<Achievement | null>(null);
  const [offlineEarnings, setOfflineEarnings] = useState<OfflineEarnings | null>(null);

  const [recruitCosts, setRecruitCosts] = useState({ food: 10, devotion: 15 });
  const [housingCosts, setHousingCosts] = useState({ stone: 30, devotion: 50 });

  // Soul Devour ritual state & effect trigger
  const [soulDevourActive, setSoulDevourActive] = useState(false);
  const soulDevourTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastOverflowLogTimeRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (soulDevourTimeoutRef.current) clearTimeout(soulDevourTimeoutRef.current);
    };
  }, []);

  const currentResourceCaps = useMemo(() => calculateResourceCaps(state), [
    state.maxCultists,
    state.buildings,
    state.upgrades,
    state.ascensionEchoes
  ]);

  const addLog = useCallback((text: string, type: LogEntry['type'] = 'info') => {
    const entry: LogEntry = {
      id: `${Date.now()}-${Math.random()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      text,
      type
    };
    setLogs((prev) => [...prev.slice(-49), entry]);
  }, []);

  // Offline Progress Calculation on Mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const lastSaved = parsed.lastSavedTime || parsed.gameStartTime;
        if (lastSaved && typeof lastSaved === 'number') {
          const now = Date.now();
          const elapsedSec = Math.floor((now - lastSaved) / 1000);

          // Only show offline progress if gone for at least 15 seconds
          if (elapsedSec >= 15) {
            const cappedSec = Math.min(172800, elapsedSec); // Capped at 48 hours

            const altarCount = parsed.buildings?.altar?.count || 0;
            const greenhouseCount = parsed.buildings?.greenhouse?.count || 0;
            const mineShaftCount = parsed.buildings?.mineShaft?.count || 0;
            const farmLvl = parsed.upgrades?.farming?.level || 0;
            const mineLvl = parsed.upgrades?.mining?.level || 0;
            const wisdomLvl = parsed.upgrades?.wisdom?.level || 0;
            const echoCount = parsed.ascensionEchoes || 0;

            const prayerMult = Math.pow(1.15, altarCount);
            const farmMult = (1 + farmLvl * 0.5) * Math.pow(1.2, greenhouseCount);
            const mineMult = (1 + mineLvl * 0.4) * Math.pow(1.25, mineShaftCount);
            const scholarMult = 1 + wisdomLvl * 0.5;
            const echoMult = 1 + (echoCount * 0.05);

            const workers = parsed.workers || {};
            const prayers = workers.prayers || 0;
            const farmers = workers.farmers || 0;
            const miners = workers.miners || 0;
            const scholars = workers.scholars || 0;
            const alchemists = workers.alchemists || 0;

            const foodDrain = alchemists * 1.0;
            const stoneDrain = alchemists * 1.0;

            const devotionRate = prayers * 1.0 * prayerMult * echoMult;
            const foodRate = Math.max(0, farmers * 0.8 * farmMult - foodDrain);
            const stoneRate = Math.max(0, miners * 0.5 * mineMult - stoneDrain);
            const knowledgeRate = scholars * 0.3 * scholarMult;
            const bloodRate = alchemists * 0.15;

            // Auto-gather pulses calculation
            const autoPulses = parsed.autoGatherPulsePerSec || 0;
            const clickPower = parsed.clickPower || 1;
            const critBonus = parsed.autoCritEnabled ? (parsed.critChance || 0.05) * ((parsed.critMultiplier || 2) - 1) : 0;
            const clickYield = clickPower * (1 + critBonus);
            const autoDevotionRate = autoPulses * clickYield;

            const earnedDevotion = Math.floor((devotionRate + autoDevotionRate) * cappedSec);
            const earnedFood = Math.floor(foodRate * cappedSec);
            const earnedStone = Math.floor(stoneRate * cappedSec);
            const earnedKnowledge = Math.floor(knowledgeRate * cappedSec);
            const earnedBlood = Math.floor(bloodRate * cappedSec * 10) / 10;

            if (earnedDevotion > 0 || earnedFood > 0 || earnedStone > 0 || earnedKnowledge > 0) {
              setOfflineEarnings({
                elapsedSeconds: elapsedSec,
                devotion: earnedDevotion,
                food: earnedFood,
                stone: earnedStone,
                knowledge: earnedKnowledge,
                blood: earnedBlood
              });
            }
          }
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const handleClaimOfflineEarnings = () => {
    if (!offlineEarnings) return;
    if (!state.audioMuted) soundManager.playUpgrade(state.volume);

    setState((prev) => ({
      ...prev,
      devotion: prev.devotion + offlineEarnings.devotion,
      totalDevotionGathered: prev.totalDevotionGathered + offlineEarnings.devotion,
      food: prev.food + offlineEarnings.food,
      stone: prev.stone + offlineEarnings.stone,
      knowledge: prev.knowledge + offlineEarnings.knowledge,
      blood: prev.blood + offlineEarnings.blood
    }));

    addLog(`【沉眠甦醒】已將離線供奉 (+${offlineEarnings.devotion.toLocaleString()} 信仰等物資) 收納入庫！`, 'milestone');
    setOfflineEarnings(null);
  };

  // Totem discounts
  const totemRecruitDiscount = Math.min(
    0.7,
    state.activeTotemAuras.reduce((acc, a) => (a.effects.recruitCostDiscount ? acc + a.effects.recruitCostDiscount : acc), 0)
  );
  const totemHousingDiscount = Math.min(
    0.7,
    state.activeTotemAuras.reduce((acc, a) => (a.effects.housingCostDiscount ? acc + a.effects.housingCostDiscount : acc), 0)
  );

  // Recalculate scaling costs
  useEffect(() => {
    const fCost = Math.floor(10 * Math.pow(1.22, state.cultists) * (1 - totemRecruitDiscount));
    const dCost = Math.floor(15 * Math.pow(1.18, state.cultists) * (1 - totemRecruitDiscount));
    setRecruitCosts({ food: Math.max(5, fCost), devotion: Math.max(8, dCost) });

    const housingExpansions = Math.max(0, Math.floor((state.maxCultists - 5) / 3));
    const sCost = Math.floor(30 * Math.pow(1.4, housingExpansions) * (1 - totemHousingDiscount));
    const hdCost = Math.floor(50 * Math.pow(1.35, housingExpansions) * (1 - totemHousingDiscount));
    setHousingCosts({ stone: Math.max(15, sCost), devotion: Math.max(25, hdCost) });
  }, [state.cultists, state.maxCultists, totemRecruitDiscount, totemHousingDiscount]);

  // Idle cultists (Takes into account cultists currently out on dimension expeditions)
  const getIdleCultists = () => {
    const assigned = Object.values(state.workers).reduce((a, b) => a + b, 0);
    const expeditionCultists = state.activeExpedition ? state.activeExpedition.cultistsSent : 0;
    return Math.max(0, state.cultists - assigned - expeditionCultists);
  };

  // Check achievements against current milestones
  const checkAchievements = useCallback((currentState: GameState) => {
    let newlyUnlocked: Achievement | null = null;
    let hasChanges = false;
    const updatedAchievements = { ...currentState.achievements };

    for (const ach of Object.values(updatedAchievements)) {
      if (ach.unlocked) continue;

      let qualified = false;
      if (ach.category === 'clicks' && currentState.clickCount >= ach.target) qualified = true;
      else if (ach.category === 'sacrifices' && currentState.sacrificesCount >= ach.target) qualified = true;
      else if (ach.category === 'production' && currentState.totalDevotionGathered >= ach.target) qualified = true;
      else if (ach.category === 'cultists' && currentState.cultists >= ach.target) qualified = true;
      else if (ach.category === 'knowledge' && currentState.knowledge >= ach.target) qualified = true;
      else if (ach.category === 'ascension' && currentState.ascensionsCount >= ach.target) qualified = true;

      if (qualified) {
        updatedAchievements[ach.id] = { ...ach, unlocked: true };
        hasChanges = true;
        if (!newlyUnlocked) {
          newlyUnlocked = updatedAchievements[ach.id];
        }
      }
    }

    if (hasChanges && newlyUnlocked) {
      const ach = newlyUnlocked as Achievement;
      if (!currentState.audioMuted) soundManager.playUpgrade(currentState.volume);
      setAchievementToast(ach);
      addLog(`✦ 榮譽成就達成！解鎖【${ach.name}】，獲得尊號【${ach.titleReward}】！`, 'milestone');
      return updatedAchievements;
    }

    return null;
  }, [addLog]);

  // Active Buffs computation
  const getBuffMultiplier = useCallback((type: ActiveBuff['type']): number => {
    let mult = 1.0;
    state.activeBuffs.forEach((b) => {
      if (b.type === 'all' || b.type === type) {
        mult *= b.multiplier;
      }
    });
    return mult;
  }, [state.activeBuffs]);

  // Weather Multipliers
  const wEffects = state.weather.effects;
  const weatherAllMult = wEffects.allMult ?? 1.0;
  const weatherDevMult = wEffects.devotionMult ?? 1.0;
  const weatherFoodMult = wEffects.foodMult ?? 1.0;
  const weatherStoneMult = wEffects.stoneMult ?? 1.0;
  const weatherKnowMult = wEffects.knowledgeMult ?? 1.0;
  const weatherClickMult = wEffects.clickMult ?? 1.0;

  // Relic Passive Multipliers
  const relicList = Object.values(state.relics);
  const relicAllMult = relicList.reduce((acc, r) => (r.unlocked && r.effects.allMult ? acc * r.effects.allMult : acc), 1.0);
  const relicDevMult = relicList.reduce((acc, r) => (r.unlocked && r.effects.devotionMult ? acc * r.effects.devotionMult : acc), 1.0);
  const relicFoodMult = relicList.reduce((acc, r) => (r.unlocked && r.effects.foodMult ? acc * r.effects.foodMult : acc), 1.0);
  const relicStoneMult = relicList.reduce((acc, r) => (r.unlocked && r.effects.stoneMult ? acc * r.effects.stoneMult : acc), 1.0);
  const relicKnowMult = relicList.reduce((acc, r) => (r.unlocked && r.effects.knowledgeMult ? acc * r.effects.knowledgeMult : acc), 1.0);
  const relicBloodMult = relicList.reduce((acc, r) => (r.unlocked && r.effects.bloodMult ? acc * r.effects.bloodMult : acc), 1.0);
  const relicClickPowerAdd = relicList.reduce((acc, r) => (r.unlocked && r.effects.clickPowerAdd ? acc + r.effects.clickPowerAdd : acc), 0);
  const relicCritChanceAdd = relicList.reduce((acc, r) => (r.unlocked && r.effects.critChanceAdd ? acc + r.effects.critChanceAdd : acc), 0);
  const relicCritMultAdd = relicList.reduce((acc, r) => (r.unlocked && r.effects.critMultAdd ? acc + r.effects.critMultAdd : acc), 0);

  // Totem Aura Multipliers
  const totemAllMult = state.activeTotemAuras.reduce((acc, a) => (a.effects.allMult ? acc * a.effects.allMult : acc), 1.0);
  const totemDevMult = state.activeTotemAuras.reduce((acc, a) => (a.effects.devotionMult ? acc * a.effects.devotionMult : acc), 1.0);
  const totemFoodMult = state.activeTotemAuras.reduce((acc, a) => (a.effects.foodMult ? acc * a.effects.foodMult : acc), 1.0);
  const totemStoneMult = state.activeTotemAuras.reduce((acc, a) => (a.effects.stoneMult ? acc * a.effects.stoneMult : acc), 1.0);
  const totemKnowMult = state.activeTotemAuras.reduce((acc, a) => (a.effects.knowledgeMult ? acc * a.effects.knowledgeMult : acc), 1.0);
  const totemClickMult = state.activeTotemAuras.reduce((acc, a) => (a.effects.clickMult ? acc * a.effects.clickMult : acc), 1.0);
  const totemCritChanceAdd = state.activeTotemAuras.reduce((acc, a) => (a.effects.critChanceAdd ? acc + a.effects.critChanceAdd : acc), 0);
  const totemAutoPulseAdd = state.activeTotemAuras.reduce((acc, a) => (a.effects.autoPulseAdd ? acc + a.effects.autoPulseAdd : acc), 0);

  // Psionic Resonance Tower Crit Multiplier Bonus
  const towerCritMultAdd = (state.buildings.psionicTower?.count || 0) * 0.75;

  // Final Production Multipliers
  const prayerMultiplier =
    Math.pow(1.15, state.buildings.altar.count) *
    getBuffMultiplier('devotion') *
    weatherDevMult *
    relicDevMult *
    totemDevMult;

  const farmMultiplier =
    (1 + state.upgrades.farming.level * 0.5) *
    Math.pow(1.2, state.buildings.greenhouse.count) *
    getBuffMultiplier('food') *
    weatherFoodMult *
    relicFoodMult *
    totemFoodMult;

  const mineMultiplier =
    (1 + state.upgrades.mining.level * 0.4) *
    Math.pow(1.25, state.buildings.mineShaft.count) *
    getBuffMultiplier('stone') *
    weatherStoneMult *
    relicStoneMult *
    totemStoneMult;

  const scholarMultiplier =
    (1 + state.upgrades.wisdom.level * 0.5) *
    getBuffMultiplier('knowledge') *
    weatherKnowMult *
    relicKnowMult *
    totemKnowMult;

  const globalEchoMultiplier =
    (1 + state.ascensionEchoes * 0.05) *
    getBuffMultiplier('all') *
    weatherAllMult *
    relicAllMult *
    totemAllMult;

  const calculateRates = useCallback((): ProductionRates => {
    const mult = (state.frenzyActive ? state.frenzyMultiplier : 1) * globalEchoMultiplier;

    const alchActive = state.workers.alchemists > 0;
    const foodDrain = alchActive ? state.workers.alchemists * 1.0 : 0;
    const stoneDrain = alchActive ? state.workers.alchemists * 1.0 : 0;

    return {
      devotion: state.workers.prayers * 1.0 * prayerMultiplier * mult,
      food: Math.max(-foodDrain, state.workers.farmers * 0.8 * farmMultiplier - foodDrain),
      stone: Math.max(-stoneDrain, state.workers.miners * 0.5 * mineMultiplier - stoneDrain),
      knowledge: state.workers.scholars * 0.3 * scholarMultiplier,
      blood: state.workers.alchemists * 0.15 * relicBloodMult
    };
  }, [
    state.frenzyActive,
    state.frenzyMultiplier,
    state.workers,
    prayerMultiplier,
    farmMultiplier,
    mineMultiplier,
    scholarMultiplier,
    globalEchoMultiplier,
    relicBloodMult
  ]);

  const calculateDetailedRates = useCallback((): DetailedProductionRates => {
    const mult = (state.frenzyActive ? state.frenzyMultiplier : 1) * globalEchoMultiplier;

    const alchActive = state.workers.alchemists > 0;
    const foodDrain = alchActive ? state.workers.alchemists * 1.0 : 0;
    const stoneDrain = alchActive ? state.workers.alchemists * 1.0 : 0;

    const devotionPrayers = state.workers.prayers * 1.0 * prayerMultiplier * mult;

    let devotionAuto = 0;
    if (state.autoGatherPulsePerSec > 0 || totemAutoPulseAdd > 0) {
      const isOverloaded =
        (state.frenzyActive || state.weather.id === 'psionic_storm') && state.upgrades.auto_overload.level > 0;
      const overloadMult = isOverloaded ? 1 + state.upgrades.auto_overload.level * 0.5 : 1.0;
      const effectivePulses = (state.autoGatherPulsePerSec + totemAutoPulseAdd) * overloadMult;
      const baseClickYield =
        (state.clickPower + relicClickPowerAdd) *
        (state.weather.effects.clickMult ?? 1) *
        getBuffMultiplier('click') *
        totemClickMult;
      const critBonus = state.autoCritEnabled
        ? Math.min(0.9, state.critChance + relicCritChanceAdd + totemCritChanceAdd) *
          (state.critMultiplier + relicCritMultAdd + towerCritMultAdd - 1)
        : 0;
      const avgClickYield = baseClickYield * (1 + critBonus);
      devotionAuto = effectivePulses * avgClickYield * (state.frenzyActive ? state.frenzyMultiplier : 1);
    }

    const foodGross = state.workers.farmers * 0.8 * farmMultiplier * mult;
    const foodNet = foodGross - foodDrain;

    const stoneGross = state.workers.miners * 0.5 * mineMultiplier * mult;
    const stoneNet = stoneGross - stoneDrain;

    const knowledgeNet = state.workers.scholars * 0.3 * scholarMultiplier * mult;
    const bloodNet = state.workers.alchemists * 0.15 * relicBloodMult;

    return {
      devotionNet: devotionPrayers + devotionAuto,
      devotionPrayers,
      devotionAuto,
      foodGross,
      foodDrain,
      foodNet,
      stoneGross,
      stoneDrain,
      stoneNet,
      knowledgeNet,
      bloodNet
    };
  }, [
    state.frenzyActive,
    state.frenzyMultiplier,
    state.workers,
    prayerMultiplier,
    farmMultiplier,
    mineMultiplier,
    scholarMultiplier,
    globalEchoMultiplier,
    relicBloodMult,
    state.autoGatherPulsePerSec,
    totemAutoPulseAdd,
    state.weather,
    state.upgrades.auto_overload.level,
    state.clickPower,
    relicClickPowerAdd,
    getBuffMultiplier,
    totemClickMult,
    state.autoCritEnabled,
    state.critChance,
    relicCritChanceAdd,
    totemCritChanceAdd,
    state.critMultiplier,
    relicCritMultAdd,
    towerCritMultAdd
  ]);

  // Main Game Tick (100ms)
  useEffect(() => {
    const timer = setInterval(() => {
      setState((prev) => {
        const dt = 0.1;
        const rates = calculateRates();

        // 1. Base rates
        let newDevotionGained = rates.devotion * dt;

        // 2. Automated Devotion Gathering (Void Siphon and research branch)
        if (prev.autoGatherPulsePerSec > 0 || totemAutoPulseAdd > 0) {
          const isOverloaded = (prev.frenzyActive || prev.weather.id === 'psionic_storm') && prev.upgrades.auto_overload.level > 0;
          const overloadMult = isOverloaded ? 1 + prev.upgrades.auto_overload.level * 0.5 : 1.0;
          const effectivePulses = (prev.autoGatherPulsePerSec + totemAutoPulseAdd) * overloadMult;
          const pulsesThisTick = effectivePulses * dt;

          const baseClickYield = (prev.clickPower + relicClickPowerAdd) * (prev.weather.effects.clickMult ?? 1) * getBuffMultiplier('click') * totemClickMult;
          const towerCritMult = (prev.buildings.psionicTower?.count || 0) * 0.75;
          const critBonus = prev.autoCritEnabled ? Math.min(0.9, prev.critChance + relicCritChanceAdd + totemCritChanceAdd) * (prev.critMultiplier + relicCritMultAdd + towerCritMult - 1) : 0;
          const avgClickYield = baseClickYield * (1 + critBonus);
          const autoGained = pulsesThisTick * avgClickYield * (prev.frenzyActive ? prev.frenzyMultiplier : 1);

          newDevotionGained += autoGained;
        }

        let newFood = prev.food + rates.food * dt;
        let newStone = prev.stone + rates.stone * dt;
        let newKnowledge = prev.knowledge + rates.knowledge * dt;
        let newBlood = prev.blood + rates.blood * dt;

        // Totem Auras countdown
        const updatedAuras = prev.activeTotemAuras
          .map((a) => ({ ...a, timeLeft: a.timeLeft - dt }))
          .filter((a) => a.timeLeft > 0);

        // Active Expedition countdown & completion
        let activeExp = prev.activeExpedition;
        let expCompleted = prev.expeditionsCompleted;
        let updatedRelics = prev.relics;

        if (activeExp) {
          const newExpTimeLeft = activeExp.timeLeft - dt;
          if (newExpTimeLeft <= 0) {
            const dest = EXPEDITION_DESTINATIONS.find((d) => d.id === activeExp?.destinationId);
            if (dest) {
              newDevotionGained += dest.baseResourceRewards.devotion;
              newStone += dest.baseResourceRewards.stone;
              newKnowledge += dest.baseResourceRewards.knowledge;
              if (dest.baseResourceRewards.blood) {
                newBlood += dest.baseResourceRewards.blood;
              }

              let relicUnlockedName = '';
              if (Math.random() < dest.dropChance) {
                const unacquired = dest.relicDropPool.filter((rid) => !prev.relics[rid]?.unlocked);
                if (unacquired.length > 0) {
                  const pickedRelicId = unacquired[Math.floor(Math.random() * unacquired.length)];
                  const relicDef = prev.relics[pickedRelicId];
                  if (relicDef) {
                    updatedRelics = {
                      ...updatedRelics,
                      [pickedRelicId]: { ...relicDef, unlocked: true }
                    };
                    relicUnlockedName = relicDef.name;
                  }
                }
              }

              expCompleted += 1;
              if (!prev.audioMuted) soundManager.playUpgrade(prev.volume);

              if (relicUnlockedName) {
                addLog(`✦ 遠征隊自【${dest.name}】滿載凱旋！帶回了稀世深淵遺物【${relicUnlockedName}】！`, 'milestone');
              } else {
                addLog(`✦ 遠征隊自【${dest.name}】凱旋歸來，帶回了大量物資與古代筆記！`, 'milestone');
              }
            }
            activeExp = null;
          } else {
            activeExp = { ...activeExp, timeLeft: newExpTimeLeft };
          }
        }

        let newDevotion = Math.max(0, prev.devotion + newDevotionGained);
        const newTotalDevotion = prev.totalDevotionGathered + newDevotionGained;

        if (newFood < 0) newFood = 0;
        if (newStone < 0) newStone = 0;

        // Resource Caps & Overflow Transmutation into Forbidden Knowledge
        const caps = calculateResourceCaps(prev);
        let overflowKnowledgeGained = 0;

        if (newFood > caps.food) {
          const overflow = newFood - caps.food;
          newFood = caps.food;
          overflowKnowledgeGained += overflow * 0.01;
        }

        if (newStone > caps.stone) {
          const overflow = newStone - caps.stone;
          newStone = caps.stone;
          overflowKnowledgeGained += overflow * 0.01;
        }

        if (newDevotion > caps.devotion) {
          const overflow = newDevotion - caps.devotion;
          newDevotion = caps.devotion;
          overflowKnowledgeGained += overflow * 0.002;
        }

        if (overflowKnowledgeGained > 0) {
          newKnowledge += overflowKnowledgeGained;

          const now = Date.now();
          if (now - lastOverflowLogTimeRef.current > 45000) {
            lastOverflowLogTimeRef.current = now;
            addLog('【深淵轉化】物資已達儲備上限！溢出的供奉已淬煉轉化為極微量【深淵知識】！', 'info');
          }
        }

        // Buff countdown
        const updatedBuffs = prev.activeBuffs
          .map((b) => ({ ...b, timeLeft: b.timeLeft - dt }))
          .filter((b) => b.timeLeft > 0);

        // Frenzy countdown
        let frenzyActive = prev.frenzyActive;
        let frenzyTimeLeft = prev.frenzyTimeLeft;
        if (frenzyActive) {
          frenzyTimeLeft -= dt;
          if (frenzyTimeLeft <= 0) {
            frenzyActive = false;
            frenzyTimeLeft = 0;
            addLog('狂熱低語逐漸平息，法球恢復了深沉寧靜。', 'info');
          }
        }

        // Weather countdown & cycle with preview
        let weather = prev.weather;
        let nextWeatherId = prev.nextWeatherId;
        let discoveredWeathers = prev.discoveredWeathers;
        const newWeatherTimeLeft = weather.timeLeft - dt;

        if (newWeatherTimeLeft <= 0) {
          const upcomingDef = WEATHER_POOL[nextWeatherId] || WEATHER_POOL.psionic_storm;
          weather = {
            ...upcomingDef,
            timeLeft: upcomingDef.duration
          };

          // Record discovered weather in Codex
          if (!discoveredWeathers.includes(weather.id)) {
            discoveredWeathers = [...discoveredWeathers, weather.id];
          }

          // Generate next forecast
          const weatherKeys = Object.keys(WEATHER_POOL) as AbyssalWeatherType[];
          const availableNext = weatherKeys.filter((k) => k !== weather.id);
          nextWeatherId = availableNext[Math.floor(Math.random() * availableNext.length)];

          if (!prev.audioMuted) soundManager.playUpgrade(prev.volume);
          addLog(`【深淵天象變更】天幕籠罩【${weather.name}】！${weather.description}`, 'milestone');
        } else {
          weather = {
            ...weather,
            timeLeft: newWeatherTimeLeft
          };
        }

        const candidateState: GameState = {
          ...prev,
          devotion: newDevotion,
          totalDevotionGathered: newTotalDevotion,
          food: newFood,
          stone: newStone,
          knowledge: newKnowledge,
          blood: newBlood,
          frenzyActive,
          frenzyTimeLeft,
          activeBuffs: updatedBuffs,
          weather,
          nextWeatherId,
          discoveredWeathers,
          activeTotemAuras: updatedAuras,
          activeExpedition: activeExp,
          relics: updatedRelics,
          expeditionsCompleted: expCompleted
        };

        // Achievement check
        const newAchs = checkAchievements(candidateState);
        if (newAchs) {
          candidateState.achievements = newAchs;
        }

        return candidateState;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [
    calculateRates,
    addLog,
    checkAchievements,
    getBuffMultiplier,
    totemAutoPulseAdd,
    totemClickMult,
    relicClickPowerAdd,
    relicCritChanceAdd,
    totemCritChanceAdd,
    relicCritMultAdd
  ]);

  // Automated Omen Absorption (if Gravitational Net is unlocked)
  useEffect(() => {
    if (state.autoAbsorbOmens && omens.length > 0) {
      const omenToAbsorb = omens[0];
      handleOmenClick(omenToAbsorb);
      addLog(`【星環引力牽引網】自動牽引並吸收了【${omenToAbsorb.title}】！`, 'info');
    }
  }, [state.autoAbsorbOmens, omens]);

  // Random Event Spawner (Triggers every ~55 seconds)
  useEffect(() => {
    const eventTimer = setInterval(() => {
      if (!currentEvent && Math.random() < 0.65) {
        const randomEvt = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
        setCurrentEvent(randomEvt);

        // Record in codex
        setState((prev) => ({
          ...prev,
          encounteredEvents: prev.encounteredEvents.includes(randomEvt.id)
            ? prev.encounteredEvents
            : [...prev.encounteredEvents, randomEvt.id]
        }));

        if (!state.audioMuted) soundManager.playFrenzy(state.volume);
        addLog(`【深淵異事降臨】${randomEvt.title}，請教團速作抉擇！`, 'milestone');
      }
    }, 55000);

    return () => clearInterval(eventTimer);
  }, [currentEvent, state.audioMuted, state.volume, addLog]);

  // Random Cosmic Omen Spawner (Every ~40 seconds)
  useEffect(() => {
    const omenTimer = setInterval(() => {
      if (Math.random() < 0.55 && omens.length < 2) {
        const omenTypes: Array<CosmicOmen['rewardType']> = ['devotion', 'knowledge', 'food', 'frenzy'];
        const rewardType = omenTypes[Math.floor(Math.random() * omenTypes.length)];

        const newOmen: CosmicOmen = {
          id: `omen-${Date.now()}`,
          title: rewardType === 'frenzy' ? '深淵之眼' : '虛空流星',
          description: '星象交匯，深淵降下神諭',
          rewardType,
          rewardAmount: rewardType === 'frenzy' ? 0 : Math.floor(Math.random() * 50 + 20),
          x: Math.floor(Math.random() * 65 + 15),
          y: Math.floor(Math.random() * 60 + 20),
          duration: 18
        };

        setOmens((prev) => [...prev, newOmen]);
        addLog('【星象異動】祭壇深處顯現了一道深淵虛空異象！', 'milestone');
      }
    }, 40000);

    return () => clearInterval(omenTimer);
  }, [omens.length, addLog]);

  // Omens countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setOmens((prev) =>
        prev
          .map((o) => ({ ...o, duration: o.duration - 1 }))
          .filter((o) => o.duration > 0)
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Auto-Save with lastSavedTime
  useEffect(() => {
    const saveTimer = setInterval(() => {
      try {
        const toSave = { ...state, lastSavedTime: Date.now() };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
        setSaveIndicator(true);
        setTimeout(() => setSaveIndicator(false), 1200);
      } catch {
        // quota
      }
    }, 5000);
    return () => clearInterval(saveTimer);
  }, [state]);

  // Add temporary buff helper
  const addActiveBuff = useCallback((buff: ActiveBuff) => {
    setState((prev) => ({
      ...prev,
      activeBuffs: [...prev.activeBuffs.filter((b) => b.id !== buff.id), buff]
    }));
  }, []);

  // Handle Event Option chosen
  const handleSelectEventOption = (opt: EventOption) => {
    if (!state.audioMuted) soundManager.playUpgrade(state.volume);
    setState((prev) => {
      const updates = opt.consequence(prev, addActiveBuff);
      return { ...prev, ...updates };
    });
    addLog(`【抉擇結果】${opt.outcomeText}`, 'ritual');
    setCurrentEvent(null);
  };

  // Claim Achievement
  const handleClaimAchievement = (ach: Achievement) => {
    if (!state.audioMuted) soundManager.playUpgrade(state.volume);

    const newBuff: ActiveBuff = {
      id: `ach-buff-${ach.id}`,
      name: ach.name.split(' ')[0],
      type: ach.buffType,
      multiplier: ach.buffMultiplier,
      timeLeft: ach.buffDuration
    };

    addActiveBuff(newBuff);

    setState((prev) => ({
      ...prev,
      equippedTitle: prev.equippedTitle || ach.titleReward,
      achievements: {
        ...prev.achievements,
        [ach.id]: {
          ...ach,
          claimed: true
        }
      }
    }));

    addLog(`領取成就【${ach.name}】獎勵！激活【${ach.buffRewardDesc}】！`, 'milestone');
  };

  // Orb Click Handler
  const handleOrbClick = (_e: React.MouseEvent<HTMLDivElement>, _isCrit: boolean, amount: number) => {
    const clickBuff = getBuffMultiplier('click');
    const finalAmount = Math.round(amount * clickBuff * weatherClickMult * totemClickMult);

    setState((prev) => {
      const nextState = {
        ...prev,
        devotion: prev.devotion + finalAmount,
        totalDevotionGathered: prev.totalDevotionGathered + finalAmount,
        clickCount: prev.clickCount + 1
      };

      const newAchs = checkAchievements(nextState);
      if (newAchs) nextState.achievements = newAchs;

      return nextState;
    });
  };

  // Click on Cosmic Omen
  const handleOmenClick = (omen: CosmicOmen) => {
    if (!state.audioMuted) soundManager.playUpgrade(state.volume);
    setOmens((prev) => prev.filter((o) => o.id !== omen.id));

    if (omen.rewardType === 'frenzy') {
      triggerFrenzy(true);
      addLog('你觸碰了深淵之眼！直接引發了法球狂熱爆發！', 'frenzy');
    } else {
      const amt = omen.rewardAmount * (state.devotion > 500 ? 5 : 1);
      setState((prev) => {
        if (omen.rewardType === 'devotion') {
          return {
            ...prev,
            devotion: prev.devotion + amt,
            totalDevotionGathered: prev.totalDevotionGathered + amt
          };
        } else if (omen.rewardType === 'knowledge') {
          return { ...prev, knowledge: prev.knowledge + amt };
        } else {
          return { ...prev, food: prev.food + amt };
        }
      });
      addLog(`汲取了【${omen.title}】，獲得了大量供奉饋贈！`, 'milestone');
    }
  };

  // Adjust Cultist Workforce
  const handleAdjustWorker = (job: JobType, delta: number) => {
    setState((prev) => {
      const assigned = Object.values(prev.workers).reduce((a, b) => a + b, 0);
      const idle = prev.cultists - assigned;

      if (delta > 0) {
        const toAdd = Math.min(delta, idle);
        if (toAdd <= 0) return prev;
        return {
          ...prev,
          workers: { ...prev.workers, [job]: prev.workers[job] + toAdd }
        };
      } else {
        const toRemove = Math.min(Math.abs(delta), prev.workers[job]);
        if (toRemove <= 0) return prev;
        return {
          ...prev,
          workers: { ...prev.workers, [job]: prev.workers[job] - toRemove }
        };
      }
    });
  };

  const handleAssignAllIdle = (job: JobType) => {
    const idle = getIdleCultists();
    if (idle <= 0) return;
    handleAdjustWorker(job, idle);
  };

  const handleResetWorkers = () => {
    setState((prev) => ({
      ...prev,
      workers: { prayers: 0, farmers: 0, miners: 0, scholars: 0, alchemists: 0 }
    }));
    addLog('已將所有崗位的信徒召回為閒置狀態。', 'info');
  };

  // Recruitment
  const handleRecruit = (count: number) => {
    setState((prev) => {
      let currentCultists = prev.cultists;
      let currentFood = prev.food;
      let currentDevotion = prev.devotion;
      let recruited = 0;

      for (let i = 0; i < count; i++) {
        if (currentCultists >= prev.maxCultists) break;
        const fCost = Math.floor(10 * Math.pow(1.22, currentCultists));
        const dCost = Math.floor(15 * Math.pow(1.18, currentCultists));
        if (currentFood >= fCost && currentDevotion >= dCost) {
          currentFood -= fCost;
          currentDevotion -= dCost;
          currentCultists++;
          recruited++;
        } else {
          break;
        }
      }

      if (recruited > 0) {
        if (!prev.audioMuted) soundManager.playRecruit(prev.volume);
        addLog(`${recruited} 位受法球夢境指引的信徒受洗加入了教團。`, 'info');
        const nextState = {
          ...prev,
          cultists: currentCultists,
          food: currentFood,
          devotion: currentDevotion
        };
        const newAchs = checkAchievements(nextState);
        if (newAchs) nextState.achievements = newAchs;
        return nextState;
      }
      return prev;
    });
  };

  // Housing
  const handleUpgradeHousing = (_count: number) => {
    setState((prev) => {
      const housingExpansions = Math.max(0, Math.floor((prev.maxCultists - 5) / 3));
      const sCost = Math.floor(30 * Math.pow(1.4, housingExpansions));
      const dCost = Math.floor(50 * Math.pow(1.35, housingExpansions));

      if (prev.stone >= sCost && prev.devotion >= dCost) {
        if (!prev.audioMuted) soundManager.playRecruit(prev.volume);
        addLog('地下墓室已被進一步拓寬，安歇石室容納能力提升 +3！', 'info');
        return {
          ...prev,
          stone: prev.stone - sCost,
          devotion: prev.devotion - dCost,
          maxCultists: prev.maxCultists + 3
        };
      }
      return prev;
    });
  };

  // Buildings purchase
  const handleBuyBuilding = (buildingId: string) => {
    setState((prev) => {
      const b = prev.buildings[buildingId];
      if (!b) return prev;
      const canBlood = !b.costBlood || prev.blood >= b.costBlood;
      if (prev.food >= b.costFood && prev.devotion >= b.costDevotion && prev.stone >= b.costStone && canBlood) {
        if (!prev.audioMuted) soundManager.playUpgrade(prev.volume);
        if (buildingId === 'psionicTower') {
          addLog(`【靈能共鳴】共鳴巨塔直插天際，法球點擊暴擊傷害倍率永久提升 +0.75x！`, 'milestone');
        } else {
          addLog(`成功建造了設施【${b.name}】，教團實力大幅提升！`, 'milestone');
        }
        return {
          ...prev,
          food: prev.food - b.costFood,
          devotion: prev.devotion - b.costDevotion,
          stone: prev.stone - b.costStone,
          blood: prev.blood - (b.costBlood || 0),
          buildings: {
            ...prev.buildings,
            [buildingId]: {
              ...b,
              count: b.count + 1,
              costDevotion: Math.floor(b.costDevotion * 1.35),
              costStone: Math.floor(b.costStone * 1.35),
              costFood: Math.floor(b.costFood * 1.35),
              costBlood: b.costBlood ? Math.floor(b.costBlood * 1.3) + 1 : undefined
            }
          }
        };
      }
      return prev;
    });
  };

  // Buy Ritual Upgrade (Includes Automation Branch)
  const handleBuyUpgrade = (upgradeId: string) => {
    setState((prev) => {
      const up = prev.upgrades[upgradeId];
      if (!up) return prev;
      if (up.maxLevel && up.level >= up.maxLevel) return prev;

      const canDevotion = prev.devotion >= up.costDevotion;
      const canKnowledge = prev.knowledge >= up.costKnowledge;
      const canStone = !up.costStone || prev.stone >= up.costStone;
      const canBlood = !up.costBlood || prev.blood >= up.costBlood;

      if (canDevotion && canKnowledge && canStone && canBlood) {
        if (!prev.audioMuted) soundManager.playUpgrade(prev.volume);

        let newClickPower = prev.clickPower;
        let newCritChance = prev.critChance;
        let newCritMultiplier = prev.critMultiplier;
        let newAutoPulse = prev.autoGatherPulsePerSec;
        let newAutoCrit = prev.autoCritEnabled;
        let newAutoOmen = prev.autoAbsorbOmens;

        if (upgradeId === 'clicker') {
          newClickPower += 1 + Math.floor(up.level * 0.5);
        } else if (upgradeId === 'crit') {
          newCritChance += 0.06;
          newCritMultiplier += 0.8;
        } else if (upgradeId === 'auto_siphon') {
          newAutoPulse += 1;
        } else if (upgradeId === 'auto_golem') {
          newAutoCrit = true;
        } else if (upgradeId === 'auto_omen_net') {
          newAutoOmen = true;
        }

        addLog(`【深淵研究突破】${up.name} 已升級至 Lv.${up.level + 1}！`, 'ritual');

        return {
          ...prev,
          devotion: prev.devotion - up.costDevotion,
          knowledge: prev.knowledge - up.costKnowledge,
          stone: prev.stone - (up.costStone || 0),
          blood: prev.blood - (up.costBlood || 0),
          clickPower: newClickPower,
          critChance: newCritChance,
          critMultiplier: newCritMultiplier,
          autoGatherPulsePerSec: newAutoPulse,
          autoCritEnabled: newAutoCrit,
          autoAbsorbOmens: newAutoOmen,
          upgrades: {
            ...prev.upgrades,
            [upgradeId]: {
              ...up,
              level: up.level + 1,
              costDevotion: Math.floor(up.costDevotion * up.multiplierDevotionCost),
              costKnowledge: Math.floor(up.costKnowledge * up.multiplierKnowledgeCost)
            }
          }
        };
      }
      return prev;
    });
  };

  // Frenzy Activation
  const triggerFrenzy = (free = false) => {
    if (state.frenzyActive) return;
    const frenzyCost = 50;
    if (!free && state.devotion < frenzyCost) return;

    if (!state.audioMuted) soundManager.playFrenzy(state.volume);

    setState((prev) => ({
      ...prev,
      devotion: free ? prev.devotion : prev.devotion - frenzyCost,
      frenzyActive: true,
      frenzyTimeLeft: 15
    }));

    addLog('【狂熱降臨】法球發出詭異尖嘯！所有信仰產量 3 倍，持續 15 秒！', 'frenzy');
  };

  // Sacrifice Cultist
  const handleSacrificeCultist = () => {
    if (state.cultists < 1) return;

    // Trigger Soul Devour Visual Overlay in Orb Sanctuary
    if (soulDevourTimeoutRef.current) {
      clearTimeout(soulDevourTimeoutRef.current);
    }
    setSoulDevourActive(true);
    soulDevourTimeoutRef.current = setTimeout(() => {
      setSoulDevourActive(false);
    }, 1500);

    setState((prev) => {
      const workersCopy = { ...prev.workers };
      const jobs: JobType[] = ['alchemists', 'scholars', 'miners', 'farmers', 'prayers'];
      const assignedCount = Object.values(workersCopy).reduce((a, b) => a + b, 0);

      if (assignedCount >= prev.cultists) {
        for (const j of jobs) {
          if (workersCopy[j] > 0) {
            workersCopy[j]--;
            break;
          }
        }
      }

      const instantDevotion = 100 + prev.cultists * 25;
      const bloodGained = 2;

      if (!prev.audioMuted) soundManager.playFrenzy(prev.volume);
      addLog(`一名忠誠的信徒步入法球深淵被獻祭，換得 +${instantDevotion} 信仰與深淵之血！`, 'frenzy');

      const nextState = {
        ...prev,
        cultists: prev.cultists - 1,
        devotion: prev.devotion + instantDevotion,
        totalDevotionGathered: prev.totalDevotionGathered + instantDevotion,
        blood: prev.blood + bloodGained,
        sacrificesCount: prev.sacrificesCount + 1,
        workers: workersCopy
      };

      const newAchs = checkAchievements(nextState);
      if (newAchs) nextState.achievements = newAchs;

      return nextState;
    });
  };

  // Expedition Launch Handler
  const handleLaunchExpedition = (destination: ExpeditionDestination) => {
    const idle = getIdleCultists();
    if (idle < destination.requiredCultists) return;
    if (state.food < destination.foodCost) return;
    if (destination.stoneCost && state.stone < destination.stoneCost) return;
    if (state.activeExpedition) return;

    if (!state.audioMuted) soundManager.playRecruit(state.volume);

    const relicSpeed = Object.values(state.relics).reduce(
      (acc, r) => (r.unlocked && r.effects.expeditionSpeedMult ? acc * r.effects.expeditionSpeedMult : acc),
      1.0
    );
    const finalDuration = Math.max(8, Math.round(destination.duration * relicSpeed));

    setState((prev) => ({
      ...prev,
      food: prev.food - destination.foodCost,
      stone: prev.stone - (destination.stoneCost || 0),
      activeExpedition: {
        id: `exp-${Date.now()}`,
        destinationId: destination.id,
        destinationName: destination.name,
        startTime: Date.now(),
        duration: finalDuration,
        timeLeft: finalDuration,
        cultistsSent: destination.requiredCultists
      }
    }));

    addLog(`【深淵遠征啟航】已指派 ${destination.requiredCultists} 位信徒深入【${destination.name}】進行次元探索！`, 'ritual');
  };

  // Totem Building & Auras Handlers
  const handleBuildTotem = () => {
    if (
      state.stone < TOTEM_BUILDING_COST.stone ||
      state.devotion < TOTEM_BUILDING_COST.devotion ||
      state.knowledge < TOTEM_BUILDING_COST.knowledge
    ) {
      return;
    }
    if (!state.audioMuted) soundManager.playUpgrade(state.volume);

    setState((prev) => ({
      ...prev,
      stone: prev.stone - TOTEM_BUILDING_COST.stone,
      devotion: prev.devotion - TOTEM_BUILDING_COST.devotion,
      knowledge: prev.knowledge - TOTEM_BUILDING_COST.knowledge,
      totemsCount: prev.totemsCount + 1
    }));

    addLog('【深淵圖騰屹立】教團成功鑄造了遠古圖騰巨柱，解鎖全境增益光環！', 'milestone');
  };

  const handleActivateTotemAura = (auraDef: TotemAuraDef) => {
    if (state.totemsCount <= 0) return;
    const userRes =
      auraDef.costResource === 'food'
        ? state.food
        : auraDef.costResource === 'stone'
        ? state.stone
        : auraDef.costResource === 'knowledge'
        ? state.knowledge
        : state.devotion;

    if (userRes < auraDef.costAmount) return;
    if (auraDef.extraCostBlood && state.blood < auraDef.extraCostBlood) return;

    if (!state.audioMuted) soundManager.playFrenzy(state.volume);

    setState((prev) => {
      const foodDeduct = auraDef.costResource === 'food' ? auraDef.costAmount : 0;
      const stoneDeduct = auraDef.costResource === 'stone' ? auraDef.costAmount : 0;
      const knowDeduct = auraDef.costResource === 'knowledge' ? auraDef.costAmount : 0;
      const devDeduct = auraDef.costResource === 'devotion' ? auraDef.costAmount : 0;
      const bloodDeduct = auraDef.extraCostBlood || 0;

      const newAura: ActiveTotemAura = {
        id: `active-${auraDef.id}`,
        totemId: auraDef.id,
        name: auraDef.name,
        timeLeft: auraDef.duration,
        duration: auraDef.duration,
        color: auraDef.color,
        effects: auraDef.effects
      };

      return {
        ...prev,
        food: prev.food - foodDeduct,
        stone: prev.stone - stoneDeduct,
        knowledge: prev.knowledge - knowDeduct,
        devotion: prev.devotion - devDeduct,
        blood: prev.blood - bloodDeduct,
        activeTotemAuras: [
          ...prev.activeTotemAuras.filter((a) => a.totemId !== auraDef.id),
          newAura
        ]
      };
    });

    addLog(`【圖騰之火點燃】供奉物資啟動了【${auraDef.name}】！持續 ${auraDef.duration} 秒！`, 'frenzy');
  };

  const handleUpgradeTotem = () => {
    const upgradeCostStone = Math.floor(120 * Math.pow(1.4, state.totemsCount));
    const upgradeCostDevotion = Math.floor(150 * Math.pow(1.4, state.totemsCount));
    const upgradeCostKnowledge = Math.floor(40 * Math.pow(1.3, state.totemsCount));

    if (
      state.stone < upgradeCostStone ||
      state.devotion < upgradeCostDevotion ||
      state.knowledge < upgradeCostKnowledge
    ) {
      return;
    }
    if (!state.audioMuted) soundManager.playUpgrade(state.volume);

    setState((prev) => ({
      ...prev,
      stone: prev.stone - upgradeCostStone,
      devotion: prev.devotion - upgradeCostDevotion,
      knowledge: prev.knowledge - upgradeCostKnowledge,
      totemsCount: prev.totemsCount + 1
    }));

    addLog(
      `【深淵圖騰晉升】圖騰巨柱已加固至 Lv.${state.totemsCount + 1}！全光環持續時間與效果獲得永久提升！`,
      'milestone'
    );
  };

  const handleSurplusOffering = () => {
    if (state.totemsCount <= 0 || state.food < 300 || state.stone < 300 || state.knowledge < 100) return;
    if (!state.audioMuted) soundManager.playFrenzy(state.volume);

    const surgeBuff: ActiveBuff = {
      id: `surge-${Date.now()}`,
      name: '至高狂瀾',
      type: 'all',
      multiplier: 2.5,
      timeLeft: 60
    };
    addActiveBuff(surgeBuff);

    setState((prev) => ({
      ...prev,
      food: prev.food - 300,
      stone: prev.stone - 300,
      knowledge: prev.knowledge - 100,
      devotion: prev.devotion + 300,
      totalDevotionGathered: prev.totalDevotionGathered + 300
    }));

    addLog(
      '【深淵至高狂瀾】巨量過剩物資祭祀圖騰，引發了 60 秒維度狂瀾！全產量 +150%，獲得 +300 信仰！',
      'frenzy'
    );
  };

  // Ascension
  const handleAscend = () => {
    const echoesGained = Math.max(1, Math.floor(Math.sqrt(state.totalDevotionGathered / 200)));
    if (!state.audioMuted) soundManager.playUpgrade(state.volume);

    setState((prev) => {
      const newEchoes = prev.ascensionEchoes + echoesGained;
      const newAscensions = prev.ascensionsCount + 1;

      const nextState: GameState = {
        ...INITIAL_STATE,
        ascensionEchoes: newEchoes,
        ascensionsCount: newAscensions,
        gameStartTime: Date.now(),
        lastSavedTime: Date.now(),
        clickPower: 1 + newAscensions,
        equippedTitle: prev.equippedTitle,
        equippedSkin: prev.equippedSkin,
        weather: prev.weather,
        nextWeatherId: prev.nextWeatherId,
        discoveredWeathers: prev.discoveredWeathers,
        encounteredEvents: prev.encounteredEvents,
        achievements: prev.achievements,
        relics: prev.relics,
        expeditionsCompleted: prev.expeditionsCompleted,
        activeExpedition: null,
        totemsCount: 0,
        activeTotemAuras: [],
        audioMuted: prev.audioMuted,
        ambientMuted: prev.ambientMuted,
        volume: prev.volume
      };

      const newAchs = checkAchievements(nextState);
      if (newAchs) nextState.achievements = newAchs;

      return nextState;
    });

    addLog(`【宇宙覺醒完成】凡人維度重構！獲得 +${echoesGained} 顆深淵迴響！`, 'milestone');
  };

  // Audio toggles
  const handleToggleAudio = () => {
    setState((prev) => ({ ...prev, audioMuted: !prev.audioMuted }));
  };

  const handleToggleAmbient = () => {
    setState((prev) => {
      const nextAmbient = !prev.ambientMuted;
      soundManager.setAmbient(!nextAmbient, prev.volume);
      return { ...prev, ambientMuted: nextAmbient };
    });
  };

  // Settings export/import
  const handleExportSave = () => {
    return btoa(unescape(encodeURIComponent(JSON.stringify(state))));
  };

  const handleImportSave = (str: string) => {
    try {
      const decoded = decodeURIComponent(escape(atob(str)));
      const parsed = JSON.parse(decoded);
      if (parsed && typeof parsed.devotion === 'number') {
        setState({
          ...INITIAL_STATE,
          ...parsed,
          buildings: { ...INITIAL_STATE.buildings, ...(parsed.buildings || {}) },
          upgrades: { ...INITIAL_STATE.upgrades, ...(parsed.upgrades || {}) },
          workers: { ...INITIAL_STATE.workers, ...(parsed.workers || {}) },
          achievements: { ...INITIAL_ACHIEVEMENTS, ...(parsed.achievements || {}) },
          activeBuffs: parsed.activeBuffs || [],
          equippedSkin: parsed.equippedSkin || 'classic_violet',
          weather: parsed.weather || { ...WEATHER_POOL.calm, timeLeft: WEATHER_POOL.calm.duration },
          nextWeatherId: parsed.nextWeatherId || 'psionic_storm',
          autoGatherPulsePerSec: parsed.autoGatherPulsePerSec ?? 0,
          autoCritEnabled: parsed.autoCritEnabled ?? false,
          autoAbsorbOmens: parsed.autoAbsorbOmens ?? false,
          discoveredWeathers: parsed.discoveredWeathers || ['calm'],
          encounteredEvents: parsed.encounteredEvents || [],
          activeExpedition: parsed.activeExpedition || null,
          relics: { ...INITIAL_RELICS, ...(parsed.relics || {}) },
          expeditionsCompleted: parsed.expeditionsCompleted || 0,
          totemsCount: parsed.totemsCount || 0,
          activeTotemAuras: parsed.activeTotemAuras || [],
          lastSavedTime: parsed.lastSavedTime || Date.now()
        });
        addLog('存檔讀取成功，進度已恢復。', 'milestone');
        return true;
      }
    } catch {
      // error
    }
    return false;
  };

  const handleResetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
    addLog('教團歷史已完全重置。', 'warning');
  };

  const idleCultists = getIdleCultists();
  const rates = calculateRates();
  const detailedRates = calculateDetailedRates();

  const unclaimedAchievementsCount = Object.values(state.achievements).filter(
    (a) => a.unlocked && !a.claimed
  ).length;

  const currentSkin = ORB_SKINS[state.equippedSkin] || ORB_SKINS.classic_violet;

  return (
    <div className="flex flex-col h-screen w-full bg-[#07080d] text-[#e2eafc] overflow-hidden select-none">
      {/* Top Header Resources HUD */}
      <HeaderResources
        devotion={state.devotion}
        cultists={state.cultists}
        maxCultists={state.maxCultists}
        idleCultists={idleCultists}
        food={state.food}
        stone={state.stone}
        knowledge={state.knowledge}
        blood={state.blood}
        rates={rates}
        resourceCaps={currentResourceCaps}
        equippedTitle={state.equippedTitle}
        activeBuffs={state.activeBuffs}
        activeTotemAuras={state.activeTotemAuras}
        unclaimedAchievementsCount={unclaimedAchievementsCount}
        onOpenAchievements={() => setActiveTab('achievements')}
        audioMuted={state.audioMuted}
        ambientMuted={state.ambientMuted}
        onToggleAudio={handleToggleAudio}
        onToggleAmbient={handleToggleAmbient}
        onOpenSettings={() => setIsSettingsOpen(true)}
        saveIndicator={saveIndicator}
      />

      {/* Real-time Abyssal Production Overview Bar (Net per-second rates after alchemy drain) */}
      <ProductionOverviewBar
        rates={detailedRates}
        workers={state.workers}
        weather={state.weather}
        activeTotemAuras={state.activeTotemAuras}
        foodStock={state.food}
        stoneStock={state.stone}
        prayerMultiplier={prayerMultiplier}
        farmMultiplier={farmMultiplier}
        mineMultiplier={mineMultiplier}
        scholarMultiplier={scholarMultiplier}
        globalEchoMultiplier={globalEchoMultiplier}
        autoGatherPulsePerSec={state.autoGatherPulsePerSec + totemAutoPulseAdd}
        clickPower={(state.clickPower + relicClickPowerAdd) * getBuffMultiplier('click') * weatherClickMult * totemClickMult}
      />

      {/* Mini Weather Forecast Bar (Right Below Resources) */}
      <WeatherForecastBar
        weather={state.weather}
        nextWeatherId={state.nextWeatherId}
      />

      {/* Main Grid: Left Orb Sanctuary / Right Dashboard */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 p-3 overflow-hidden min-h-0">
        {/* Left Column (5 cols on lg): The Sacred Orb Sanctuary */}
        <section className="lg:col-span-5 h-full flex flex-col min-h-0">
          <OrbSanctuary
            devotion={state.devotion}
            clickPower={(state.clickPower + relicClickPowerAdd) * getBuffMultiplier('click') * weatherClickMult * totemClickMult}
            critChance={Math.min(0.9, state.critChance + relicCritChanceAdd + totemCritChanceAdd)}
            critMultiplier={state.critMultiplier + relicCritMultAdd + towerCritMultAdd}
            frenzyActive={state.frenzyActive}
            frenzyTimeLeft={state.frenzyTimeLeft}
            frenzyMultiplier={state.frenzyMultiplier}
            audioMuted={state.audioMuted}
            volume={state.volume}
            omens={omens}
            skin={currentSkin}
            weather={state.weather}
            onOrbClick={handleOrbClick}
            onOmenClick={handleOmenClick}
            onTriggerFrenzy={() => triggerFrenzy(false)}
            frenzyCost={50}
            canFrenzy={state.devotion >= 50}
            soulDevourActive={soulDevourActive}
          />
        </section>

        {/* Right Column (7 cols on lg): Interactive Management Dashboard */}
        <section className="lg:col-span-7 h-full flex flex-col bg-[#12141d] border-2 border-[#222536] rounded-xl overflow-hidden shadow-2xl min-h-0">
          {/* Navigation Tabs */}
          <nav className="flex items-center border-b-2 border-[#202334] bg-[#0c0e17] overflow-x-auto shrink-0">
            <button
              onClick={() => setActiveTab('work')}
              className={`flex-1 py-3 px-3 text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'work'
                  ? 'text-[#ffb703] border-b-2 border-[#ffb703] bg-[#141624]'
                  : 'text-[#8d99ae] hover:text-white hover:bg-[#161826]'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>信徒分配</span>
              {idleCultists > 0 && (
                <span className="w-2 h-2 rounded-full bg-[#ffb703] animate-pulse" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('recruit')}
              className={`flex-1 py-3 px-3 text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'recruit'
                  ? 'text-[#ffb703] border-b-2 border-[#ffb703] bg-[#141624]'
                  : 'text-[#8d99ae] hover:text-white hover:bg-[#161826]'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>招募與擴建</span>
            </button>

            <button
              onClick={() => setActiveTab('upgrades')}
              className={`flex-1 py-3 px-3 text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'upgrades'
                  ? 'text-[#ffb703] border-b-2 border-[#ffb703] bg-[#141624]'
                  : 'text-[#8d99ae] hover:text-white hover:bg-[#161826]'
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>深淵儀式</span>
              {state.upgrades.auto_siphon.level === 0 && (
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              )}
            </button>

            {/* Expeditions Tab */}
            <button
              onClick={() => setActiveTab('expedition')}
              className={`flex-1 py-3 px-3 text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'expedition'
                  ? 'text-teal-400 border-b-2 border-teal-400 bg-[#121c27]'
                  : 'text-[#8d99ae] hover:text-teal-300 hover:bg-[#161826]'
              }`}
            >
              <Compass className="w-4 h-4 text-teal-400" />
              <span>深淵遠征</span>
              {state.activeExpedition && (
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
              )}
            </button>

            {/* Totems Tab */}
            <button
              onClick={() => setActiveTab('totem')}
              className={`flex-1 py-3 px-3 text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'totem'
                  ? 'text-amber-400 border-b-2 border-amber-400 bg-[#1b1724]'
                  : 'text-[#8d99ae] hover:text-amber-300 hover:bg-[#161826]'
              }`}
            >
              <Landmark className="w-4 h-4 text-amber-400" />
              <span>深淵圖騰</span>
              {state.activeTotemAuras.length > 0 && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              )}
            </button>

            {/* Achievements Tab */}
            <button
              onClick={() => setActiveTab('achievements')}
              className={`flex-1 py-3 px-3 text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'achievements'
                  ? 'text-amber-400 border-b-2 border-amber-400 bg-[#1b172a]'
                  : 'text-[#8d99ae] hover:text-amber-300 hover:bg-[#161826]'
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>榮譽成就</span>
              {unclaimedAchievementsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-red-600 text-[10px] text-white font-bold animate-pulse">
                  {unclaimedAchievementsCount}
                </span>
              )}
            </button>

            {/* Codex Tab */}
            <button
              onClick={() => setActiveTab('codex')}
              className={`flex-1 py-3 px-3 text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'codex'
                  ? 'text-[#e0aaff] border-b-2 border-[#e0aaff] bg-[#171329]'
                  : 'text-[#8d99ae] hover:text-[#e0aaff] hover:bg-[#161826]'
              }`}
            >
              <BookOpen className="w-4 h-4 text-[#e0aaff]" />
              <span>深淵法典</span>
            </button>

            <button
              onClick={() => setActiveTab('ascension')}
              className={`flex-1 py-3 px-3 text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'ascension'
                  ? 'text-[#c77dff] border-b-2 border-[#c77dff] bg-[#1a1429]'
                  : 'text-[#8d99ae] hover:text-[#c77dff] hover:bg-[#161826]'
              }`}
            >
              <Eye className="w-4 h-4 text-[#c77dff]" />
              <span>深淵覺醒</span>
              {state.ascensionEchoes > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-purple-900 text-[10px] text-purple-200">
                  {state.ascensionEchoes}
                </span>
              )}
            </button>
          </nav>

          {/* Active Tab Panel */}
          <div className="flex-1 overflow-y-auto p-4 min-h-0">
            {activeTab === 'work' && (
              <WorkTab
                workers={state.workers}
                idleCultists={idleCultists}
                onAdjustWorker={handleAdjustWorker}
                onAssignAllIdle={handleAssignAllIdle}
                onResetWorkers={handleResetWorkers}
                farmMultiplier={farmMultiplier}
                prayerMultiplier={prayerMultiplier}
                mineMultiplier={mineMultiplier}
                scholarMultiplier={scholarMultiplier}
                alchemistUnlocked={state.upgrades.alchemy.level > 0}
              />
            )}

            {activeTab === 'recruit' && (
              <RecruitTab
                cultists={state.cultists}
                maxCultists={state.maxCultists}
                food={state.food}
                devotion={state.devotion}
                stone={state.stone}
                blood={state.blood}
                knowledge={state.knowledge}
                totemsCount={state.totemsCount}
                recruitCostFood={recruitCosts.food}
                recruitCostDevotion={recruitCosts.devotion}
                housingCostStone={housingCosts.stone}
                housingCostDevotion={housingCosts.devotion}
                buildings={state.buildings}
                onRecruit={handleRecruit}
                onUpgradeHousing={handleUpgradeHousing}
                onBuyBuilding={handleBuyBuilding}
                onSacrificeCultist={handleSacrificeCultist}
                onBuildTotem={handleBuildTotem}
                onOpenTotemTab={() => setActiveTab('totem')}
              />
            )}

            {activeTab === 'upgrades' && (
              <UpgradesTab
                devotion={state.devotion}
                knowledge={state.knowledge}
                stone={state.stone}
                blood={state.blood}
                upgrades={state.upgrades}
                frenzyActive={state.frenzyActive}
                frenzyTimeLeft={state.frenzyTimeLeft}
                frenzyCost={50}
                autoGatherPulsePerSec={state.autoGatherPulsePerSec}
                autoCritEnabled={state.autoCritEnabled}
                autoAbsorbOmens={state.autoAbsorbOmens}
                clickPower={(state.clickPower + relicClickPowerAdd) * getBuffMultiplier('click') * weatherClickMult * totemClickMult}
                onBuyUpgrade={handleBuyUpgrade}
                onTriggerFrenzy={() => triggerFrenzy(false)}
              />
            )}

            {activeTab === 'expedition' && (
              <ExpeditionTab
                activeExpedition={state.activeExpedition}
                idleCultists={idleCultists}
                food={state.food}
                stone={state.stone}
                relics={state.relics}
                expeditionsCompleted={state.expeditionsCompleted}
                onLaunchExpedition={handleLaunchExpedition}
              />
            )}

            {activeTab === 'totem' && (
              <TotemTab
                totemsCount={state.totemsCount}
                activeTotemAuras={state.activeTotemAuras}
                food={state.food}
                stone={state.stone}
                knowledge={state.knowledge}
                devotion={state.devotion}
                blood={state.blood}
                onBuildTotem={handleBuildTotem}
                onUpgradeTotem={handleUpgradeTotem}
                onActivateTotemAura={handleActivateTotemAura}
                onSurplusOffering={handleSurplusOffering}
              />
            )}

            {activeTab === 'achievements' && (
              <AchievementsTab
                achievements={state.achievements}
                gameState={state}
                equippedTitle={state.equippedTitle}
                onEquipTitle={(t) => {
                  setState((prev) => ({ ...prev, equippedTitle: t }));
                  addLog(`教團已佩戴尊號：【${t}】！`, 'milestone');
                }}
                onClaimAchievement={handleClaimAchievement}
              />
            )}

            {activeTab === 'codex' && (
              <CodexTab
                discoveredWeathers={state.discoveredWeathers}
                encounteredEvents={state.encounteredEvents}
                ascensionsCount={state.ascensionsCount}
              />
            )}

            {activeTab === 'ascension' && (
              <AscensionTab
                devotion={state.devotion}
                totalDevotion={state.totalDevotionGathered}
                ascensionEchoes={state.ascensionEchoes}
                ascensionsCount={state.ascensionsCount}
                onAscend={handleAscend}
              />
            )}
          </div>
        </section>
      </main>

      {/* Footer with Real-time Occult Chronicle Log */}
      <LogFooter logs={logs} />

      {/* Offline Harvest Settlement Modal */}
      <OfflineProgressModal
        earnings={offlineEarnings}
        onClaim={handleClaimOfflineEarnings}
      />

      {/* Random Event Modal */}
      <RandomEventModal
        event={currentEvent}
        gameState={state}
        onSelectOption={handleSelectEventOption}
        onClose={() => setCurrentEvent(null)}
      />

      {/* Achievement Unlock Toast Notification */}
      <AchievementToast
        toast={achievementToast}
        onClose={() => setAchievementToast(null)}
        onOpenAchievements={() => setActiveTab('achievements')}
      />

      {/* Settings & Save Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        gameState={state}
        volume={state.volume}
        onVolumeChange={(v) => setState((prev) => ({ ...prev, volume: v }))}
        onSelectSkin={(skinId: OrbSkinId) => {
          setState((prev) => ({ ...prev, equippedSkin: skinId }));
          addLog(`法球外觀已切換為【${ORB_SKINS[skinId].name}】！`, 'milestone');
        }}
        onSaveGame={() => {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, lastSavedTime: Date.now() }));
          setSaveIndicator(true);
          setTimeout(() => setSaveIndicator(false), 1500);
        }}
        onExportSave={handleExportSave}
        onImportSave={handleImportSave}
        onResetGame={handleResetGame}
      />
    </div>
  );
}
