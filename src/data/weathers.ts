import { AbyssalWeather, AbyssalWeatherType } from '../types/game';

export const WEATHER_POOL: Record<AbyssalWeatherType, Omit<AbyssalWeather, 'timeLeft'>> = {
  calm: {
    id: 'calm',
    name: '沉寂星空',
    subtitle: 'Calm Void',
    description: '深淵維度處於平靜流轉週期，星象安寧，全體資源穩固流動 (+10% 全產量)。',
    duration: 90,
    accentColor: '#c77dff',
    effects: {
      allMult: 1.1
    }
  },
  psionic_storm: {
    id: 'psionic_storm',
    name: '靈能風暴',
    subtitle: 'Psionic Storm',
    description: '法球高空降下狂暴的靈能雷暴！點擊信仰翻倍 (2.0x)，暴擊率顯著提升！',
    duration: 75,
    accentColor: '#f72585',
    effects: {
      clickMult: 2.0
    }
  },
  void_fog: {
    id: 'void_fog',
    name: '虛空迷霧',
    subtitle: 'Void Fog',
    description: '幽暗迷霧籠罩祭壇，常規資源產量暫緩 (-40%)，但學者在迷霧中洞悉群星真諦 (+100% 知識)！',
    duration: 60,
    accentColor: '#4cc9f0',
    effects: {
      devotionMult: 0.6,
      foodMult: 0.6,
      stoneMult: 0.6,
      knowledgeMult: 2.0
    }
  },
  blood_rain: {
    id: 'blood_rain',
    name: '血雨侵蝕',
    subtitle: 'Blood Rain',
    description: '天幕降下黏稠的猩紅血雨，溫室菌菇獲得超常滋養 (+100% 糧食產量)！',
    duration: 70,
    accentColor: '#e63946',
    effects: {
      foodMult: 2.0,
      devotionMult: 1.2
    }
  },
  astral_alignment: {
    id: 'astral_alignment',
    name: '群星連珠',
    subtitle: 'Astral Alignment',
    description: '古神星宿排列為一線，深淵靈能大爆發！全局所有資源產量提升 +50%！',
    duration: 80,
    accentColor: '#ffb703',
    effects: {
      allMult: 1.5,
      clickMult: 1.3
    }
  },
  magnetic_pulse: {
    id: 'magnetic_pulse',
    name: '黑石磁暴',
    subtitle: 'Magnetic Pulse',
    description: '地心磁極引發強烈脈衝，黑石礦道靈能共鳴，黑石開採產能翻倍 (2.0x)！',
    duration: 65,
    accentColor: '#00f5d4',
    effects: {
      stoneMult: 2.0,
      devotionMult: 1.25
    }
  }
};
