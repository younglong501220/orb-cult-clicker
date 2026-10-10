import { OrbSkinDef, OrbSkinId } from '../types/game';

export const ORB_SKINS: Record<OrbSkinId, OrbSkinDef> = {
  classic_violet: {
    id: 'classic_violet',
    name: '幽暗紫境',
    subtitle: 'Classic Void Violet',
    reqAscensions: 0,
    description: '最初降臨世間的神秘紫質法球，凝聚著純粹的虛空暗能。',
    gradient: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #e0aaff 20%, #c77dff 40%, #9d4edd 65%, #3c096c 85%, #10002b 100%)',
    glowShadow: '0 0 45px rgba(157, 78, 221, 0.85), inset 0 0 25px rgba(255, 255, 255, 0.9), inset -10px -10px 35px #240046',
    runeColor: '#c77dff',
    accentTextColor: '#e0aaff',
    particleColors: ['#c77dff', '#9d4edd', '#7b2cbf', '#e0aaff', '#ffffff'],
    critColors: ['#ffd166', '#c77dff', '#ffffff', '#e0aaff']
  },
  crimson_bloodmoon: {
    id: 'crimson_bloodmoon',
    name: '猩紅血月',
    subtitle: 'Crimson Bloodmoon',
    reqAscensions: 1,
    description: '經歷初次輪迴洗禮，法球浸透了千萬信徒的獻祭之血，燃燒著赤紅烈焰。',
    gradient: 'radial-gradient(circle at 35% 35%, #fff5f5 0%, #ff8fab 20%, #e63946 45%, #9d0208 70%, #370617 90%, #03071e 100%)',
    glowShadow: '0 0 50px rgba(230, 57, 70, 0.9), inset 0 0 25px rgba(255, 255, 255, 0.8), inset -10px -10px 35px #6a040f',
    runeColor: '#ff4d6d',
    accentTextColor: '#ff758f',
    particleColors: ['#ff0054', '#ff5400', '#ffbd00', '#9e0059', '#ffffff'],
    critColors: ['#ffbe0b', '#fb5607', '#ff006e', '#ffffff']
  },
  spectral_cyan: {
    id: 'spectral_cyan',
    name: '幽冥極光',
    subtitle: 'Spectral Aurora',
    reqAscensions: 2,
    description: '深層星體次元的極光靈體同化，宛如游弋於零度冰冷宇宙的幽靈之眼。',
    gradient: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #a0c4ff 20%, #4cc9f0 45%, #4361ee 70%, #1e1b4b 90%, #03071e 100%)',
    glowShadow: '0 0 50px rgba(76, 201, 240, 0.9), inset 0 0 25px rgba(255, 255, 255, 0.9), inset -10px -10px 35px #1e1b4b',
    runeColor: '#4cc9f0',
    accentTextColor: '#90e0ef',
    particleColors: ['#4cc9f0', '#4895ef', '#4361ee', '#bde0fe', '#ffffff'],
    critColors: ['#ffd166', '#4cc9f0', '#caf0f8', '#ffffff']
  },
  golden_eternity: {
    id: 'golden_eternity',
    name: '黃金永恆',
    subtitle: 'Golden Eternity',
    reqAscensions: 3,
    description: '凝聚三次維度覺醒的永恆神格，法球如古神之日般向整個星系噴薄熾烈光芒。',
    gradient: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #fff3b0 20%, #ffb703 45%, #fb8500 70%, #7f4f24 90%, #281c0c 100%)',
    glowShadow: '0 0 55px rgba(255, 183, 3, 0.95), inset 0 0 30px rgba(255, 255, 255, 0.95), inset -10px -10px 35px #582f0e',
    runeColor: '#ffb703',
    accentTextColor: '#ffe6a7',
    particleColors: ['#ffb703', '#fb8500', '#ffd166', '#fff3b0', '#ffffff'],
    critColors: ['#ffffff', '#ffb703', '#ffd000', '#ff006e']
  },
  abyssal_singularity: {
    id: 'abyssal_singularity',
    name: '虛空奇點',
    subtitle: 'Abyssal Singularity',
    reqAscensions: 5,
    description: '超越宇宙維度的終極黑洞視界，扭曲時空引力，吞噬無盡星辰的光芒。',
    gradient: 'radial-gradient(circle at 35% 35%, #180928 0%, #0f031b 30%, #030007 70%, #000000 100%)',
    glowShadow: '0 0 60px rgba(188, 19, 254, 0.95), 0 0 100px rgba(0, 245, 212, 0.6), inset 0 0 35px rgba(255, 0, 128, 0.8)',
    runeColor: '#00f5d4',
    accentTextColor: '#f72585',
    particleColors: ['#00f5d4', '#7b2cbf', '#f72585', '#7209b7', '#4cc9f0'],
    critColors: ['#00f5d4', '#f72585', '#fee440', '#ffffff']
  }
};
