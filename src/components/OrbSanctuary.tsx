import React, { useRef, useState, useEffect } from 'react';
import { Sparkles, Flame, Eye, Zap, CloudFog, CloudLightning, CloudDrizzle, Sun, Compass, Skull } from 'lucide-react';
import { soundManager } from '../utils/audio';
import { CosmicOmen, OrbSkinDef, AbyssalWeather } from '../types/game';
import { WeatherSvgBackground } from './WeatherSvgBackground';

interface FloatingNumber {
  id: number;
  text: string;
  x: number;
  y: number;
  color: string;
  isCrit: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
}

interface WeatherParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length?: number;
  size: number;
  color: string;
  alpha: number;
}

interface OrbSanctuaryProps {
  devotion: number;
  clickPower: number;
  critChance: number;
  critMultiplier: number;
  frenzyActive: boolean;
  frenzyTimeLeft: number;
  frenzyMultiplier: number;
  audioMuted: boolean;
  volume: number;
  omens: CosmicOmen[];
  skin: OrbSkinDef;
  weather: AbyssalWeather;
  onOrbClick: (e: React.MouseEvent<HTMLDivElement>, isCrit: boolean, amount: number) => void;
  onOmenClick: (omen: CosmicOmen) => void;
  onTriggerFrenzy: () => void;
  frenzyCost: number;
  canFrenzy: boolean;
  soulDevourActive?: boolean;
}

export const OrbSanctuary: React.FC<OrbSanctuaryProps> = ({
  devotion,
  clickPower,
  critChance,
  critMultiplier,
  frenzyActive,
  frenzyTimeLeft,
  frenzyMultiplier,
  audioMuted,
  volume,
  omens,
  skin,
  weather,
  onOrbClick,
  onOmenClick,
  onTriggerFrenzy,
  frenzyCost,
  canFrenzy,
  soulDevourActive = false
}) => {
  const [floatingTexts, setFloatingTexts] = useState<FloatingNumber[]>([]);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isPressing, setIsPressing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const weatherParticlesRef = useRef<WeatherParticle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  // Weather icons
  const weatherIcons: Record<string, React.ReactNode> = {
    calm: <Sun className="w-3.5 h-3.5 text-purple-300" />,
    psionic_storm: <CloudLightning className="w-3.5 h-3.5 text-pink-400 animate-bounce" />,
    void_fog: <CloudFog className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />,
    blood_rain: <CloudDrizzle className="w-3.5 h-3.5 text-red-400 animate-bounce" />,
    astral_alignment: <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />,
    magnetic_pulse: <Compass className="w-3.5 h-3.5 text-teal-300 animate-pulse" />
  };

  // Weather & Click Particle Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 500;
      canvas.height = canvas.parentElement?.clientHeight || 500;
    };
    resize();
    window.addEventListener('resize', resize);

    // Weather ambient particle init
    const maxWeatherParticles = weather.id === 'blood_rain' ? 35 : weather.id === 'void_fog' ? 20 : 15;
    weatherParticlesRef.current = [];
    for (let i = 0; i < maxWeatherParticles; i++) {
      weatherParticlesRef.current.push({
        x: Math.random() * (canvas.width || 500),
        y: Math.random() * (canvas.height || 500),
        vx: weather.id === 'psionic_storm' ? (Math.random() - 0.5) * 3 : (Math.random() - 0.5) * 0.8,
        vy: weather.id === 'blood_rain' ? Math.random() * 4 + 3 : (Math.random() - 0.5) * 0.8,
        length: weather.id === 'blood_rain' ? Math.random() * 12 + 6 : 2,
        size: Math.random() * 2 + 1,
        color:
          weather.id === 'blood_rain'
            ? '#e63946'
            : weather.id === 'void_fog'
            ? '#4cc9f0'
            : weather.id === 'psionic_storm'
            ? '#f72585'
            : '#c77dff',
        alpha: Math.random() * 0.5 + 0.2
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Render Weather Ambient Particles
      const wpList = weatherParticlesRef.current;
      for (let i = 0; i < wpList.length; i++) {
        const wp = wpList[i];
        wp.x += wp.vx;
        wp.y += wp.vy;

        if (wp.y > canvas.height) wp.y = 0;
        if (wp.y < 0) wp.y = canvas.height;
        if (wp.x > canvas.width) wp.x = 0;
        if (wp.x < 0) wp.x = canvas.width;

        ctx.save();
        ctx.globalAlpha = wp.alpha;
        ctx.strokeStyle = wp.color;
        ctx.fillStyle = wp.color;

        if (weather.id === 'blood_rain') {
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(wp.x, wp.y);
          ctx.lineTo(wp.x, wp.y + (wp.length || 8));
          ctx.stroke();
        } else if (weather.id === 'void_fog') {
          ctx.filter = 'blur(4px)';
          ctx.beginPath();
          ctx.arc(wp.x, wp.y, wp.size * 6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(wp.x, wp.y, wp.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Render Click Burst Particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [weather.id]);

  const spawnParticles = (startX: number, startY: number, isCrit: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = startX - rect.left;
    const y = startY - rect.top;

    const count = isCrit ? 26 : 15;
    const colors = frenzyActive
      ? ['#ff0055', '#ffbe0b', '#fb5607', '#ff006e']
      : isCrit
      ? skin.critColors
      : skin.particleColors;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 3.5 + 1.5) * (isCrit ? 1.7 : 1);
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 1.5,
        radius: Math.random() * 2.8 + (isCrit ? 2 : 1),
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.025 + 0.02
      });
    }
  };

  const handlePointerDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsPressing(true);
    const isCrit = Math.random() < critChance;
    const mult = frenzyActive ? frenzyMultiplier : 1;
    const rawGained = clickPower * mult * (isCrit ? critMultiplier : 1);
    const gained = Math.round(rawGained);

    if (!audioMuted) {
      soundManager.playClick(1 + (Math.random() * 0.2 - 0.1), isCrit, volume);
    }

    spawnParticles(e.clientX, e.clientY, isCrit);

    const id = Date.now() + Math.random();
    const newText: FloatingNumber = {
      id,
      text: isCrit ? `+${gained} 暴擊!` : `+${gained}`,
      x: e.clientX,
      y: e.clientY,
      color: frenzyActive ? '#ff385c' : isCrit ? '#ffd166' : skin.accentTextColor,
      isCrit
    };

    setFloatingTexts((prev) => [...prev.slice(-12), newText]);

    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((item) => item.id !== id));
    }, 850);

    onOrbClick(e, isCrit, gained);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = (e.clientX - centerX) / (rect.width / 2);
    const dy = (e.clientY - centerY) / (rect.height / 2);
    setMouseOffset({ x: dx * 12, y: dy * 12 });
  };

  const handleMouseLeave = () => {
    setIsPressing(false);
    setMouseOffset({ x: 0, y: 0 });
  };

  // Weather progress bar
  const weatherProgress = Math.max(0, Math.min(100, (weather.timeLeft / weather.duration) * 100));

  return (
    <div
      className="relative flex-1 flex flex-col items-center justify-center rounded-xl border border-[#2a2d3e] bg-[radial-gradient(ellipse_at_center,_#1c132f_0%,_#0c0d16_70%)] overflow-hidden shadow-2xl p-4 select-none min-h-[380px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dynamic Weather SVG Particle & Electric Arc Background */}
      <WeatherSvgBackground weather={weather} />

      {/* Background Star & Weather Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-20" />

      {/* Floating texts */}
      {floatingTexts.map((f) => (
        <span
          key={f.id}
          className="fixed pointer-events-none z-50 font-bold tracking-wider text-shadow transition-all"
          style={{
            left: f.x,
            top: f.y,
            color: f.color,
            fontSize: f.isCrit ? '22px' : '16px',
            textShadow: `0 0 12px ${f.color}`,
            animation: 'float-up-fade 0.85s cubic-bezier(0.1, 0.8, 0.3, 1) forwards'
          }}
        >
          {f.text}
        </span>
      ))}

      {/* Omens */}
      {omens.map((omen) => (
        <button
          key={omen.id}
          onClick={() => onOmenClick(omen)}
          title={`${omen.title} - 點擊汲取深淵饋贈！`}
          style={{ left: `${omen.x}%`, top: `${omen.y}%` }}
          className="absolute z-30 group p-3 rounded-full bg-violet-950/80 border-2 border-amber-400 text-amber-300 shadow-[0_0_25px_rgba(255,183,3,0.7)] animate-bounce hover:scale-125 transition-transform cursor-pointer"
        >
          <Eye className="w-6 h-6 animate-pulse" />
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-black/90 px-2 py-0.5 rounded text-[10px] text-amber-200 border border-amber-400/50 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            {omen.title}
          </span>
        </button>
      ))}

      {/* Weather Indicator Banner */}
      <div className="absolute top-2.5 left-3 right-3 z-30 flex items-center justify-between bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#2b2d42]">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded bg-[#161824]">{weatherIcons[weather.id] || <Sun className="w-3.5 h-3.5" />}</div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-white font-cinzel tracking-wider">
              {weather.name}
            </span>
            <span className="text-[10px] text-[#8d99ae] hidden sm:inline">
              ({weather.subtitle})
            </span>
            <span
              className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded"
              style={{ color: weather.accentColor, backgroundColor: `${weather.accentColor}18` }}
            >
              {weather.description.split('！')[1] || weather.description.split('(')[1]?.replace(')', '') || '全域天象中'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-[#8d99ae]">
            {Math.ceil(weather.timeLeft)}s
          </span>
          <div className="w-14 h-1 bg-[#1a1d2e] rounded-full overflow-hidden">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${weatherProgress}%`,
                backgroundColor: weather.accentColor
              }}
            />
          </div>
        </div>
      </div>

      {/* Sanctuary Title with active Skin indicator */}
      <div className="absolute top-12 flex items-center gap-2 tracking-[0.25em] text-xs md:text-sm font-cinzel font-bold z-10" style={{ color: skin.accentTextColor }}>
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
        <span>萬 歲 法 球 ✦ {skin.name}</span>
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
      </div>

      {/* Soul Devour (靈魂吞噬) Dramatic Ritual Visual Overlay */}
      {soulDevourActive && (
        <div className="absolute inset-0 z-40 pointer-events-none flex flex-col items-center justify-center overflow-hidden">
          {/* Intense Dark Crimson Vignette & Abyssal Void Wash */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(220,38,38,0.35)_0%,_rgba(88,28,135,0.45)_45%,_rgba(10,1,16,0.92)_100%)] backdrop-blur-[2px] animate-pulse" />

          {/* Converging Soul Wisps & Swirling Runes SVG Overlay */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 500">
            <defs>
              <linearGradient id="soulWispGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff0055" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#c084fc" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#3b0764" stopOpacity="0.1" />
              </linearGradient>
              <filter id="soulDevourGlow">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* 8 Spiraling Soul Tendrils Streaming to Orb Center (250, 250) */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <g key={angle} transform={`rotate(${angle} 250 250)`}>
                {/* Spiral Arc */}
                <path
                  d="M 250,40 Q 340,140 250,250"
                  fill="none"
                  stroke="url(#soulWispGrad)"
                  strokeWidth={3 + (i % 3)}
                  strokeDasharray="140 30"
                  filter="url(#soulDevourGlow)"
                  className="animate-pulse"
                />
                {/* Traveling Spirit Orb Particle */}
                <circle cx="250" cy="50" r="5" fill="#fda4af" filter="url(#soulDevourGlow)">
                  <animate attributeName="cy" values="50;250" dur="0.8s" repeatCount="indefinite" begin={`${i * 0.1}s`} />
                  <animate attributeName="cx" values="250;250" dur="0.8s" repeatCount="indefinite" begin={`${i * 0.1}s`} />
                  <animate attributeName="r" values="6;1.5" dur="0.8s" repeatCount="indefinite" begin={`${i * 0.1}s`} />
                  <animate attributeName="opacity" values="1;0.1" dur="0.8s" repeatCount="indefinite" begin={`${i * 0.1}s`} />
                </circle>
              </g>
            ))}

            {/* Concentric Sacrificial Shockwave Rings */}
            <circle cx="250" cy="250" r="75" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="10 6" className="animate-spin-fast" />
            <circle cx="250" cy="250" r="130" fill="none" stroke="#e879f9" strokeWidth="1.5" strokeDasharray="16 12" className="animate-spin-reverse-slow" />
            <circle cx="250" cy="250" r="180" fill="none" stroke="#991b1b" strokeWidth="1" strokeDasharray="6 8" opacity="0.6" />
          </svg>

          {/* Central Runic Ritual Seal & Feedback Badge */}
          <div className="relative z-50 flex flex-col items-center justify-center pointer-events-none transform -translate-y-20 animate-bounce">
            <div className="px-5 py-2.5 rounded-2xl bg-black/90 border-2 border-red-500/90 shadow-[0_0_50px_rgba(239,68,68,0.9),inset_0_0_25px_rgba(185,28,28,0.6)] flex flex-col items-center gap-1 backdrop-blur-md">
              <div className="flex items-center gap-2 text-red-400 font-cinzel text-xs font-black tracking-[0.35em]">
                <Skull className="w-4 h-4 text-red-500 animate-spin-slow" />
                <span>᚛ 靈 魂 吞 噬 ᚜</span>
                <Skull className="w-4 h-4 text-red-500 animate-spin-slow" />
              </div>
              <div className="text-amber-200 text-sm md:text-base font-extrabold tracking-widest text-shadow drop-shadow-[0_0_15px_#ff0055]">
                ✦ SOUL CONSUMED ✦
              </div>
              <div className="text-[11px] text-red-200 font-mono tracking-wider flex items-center gap-2">
                <span className="text-red-400 font-bold">信徒之魂獻祭</span>
                <span className="text-amber-400 font-extrabold">▶</span>
                <span className="text-purple-300 font-bold">凝聚深淵之血與信仰</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Frenzy Status Banner */}
      {frenzyActive && (
        <div className="absolute top-20 z-30 flex items-center gap-2 px-3 py-1 bg-red-950/90 border border-red-500/80 rounded-full text-red-200 text-xs font-bold tracking-wider shadow-[0_0_20px_rgba(230,57,70,0.8)] animate-pulse">
          <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
          <span>狂熱爆發中！信仰產量 ×{frenzyMultiplier} (剩餘 {Math.ceil(frenzyTimeLeft)}s)</span>
        </div>
      )}

      {/* Central Interactive Orb Area */}
      <div
        className="relative my-auto flex items-center justify-center cursor-pointer group mt-10"
        onMouseDown={handlePointerDown}
        onMouseUp={() => setIsPressing(false)}
      >
        {/* Outer Rune Ring */}
        <div
          className={`absolute w-72 h-72 md:w-84 md:h-84 rounded-full border border-dashed pointer-events-none transition-all duration-700 ${
            soulDevourActive
              ? 'border-red-500 animate-spin-fast shadow-[0_0_45px_rgba(239,68,68,0.9)] scale-105'
              : frenzyActive
              ? 'border-red-400/80 animate-spin-fast shadow-[0_0_30px_rgba(230,57,70,0.5)]'
              : 'animate-spin-slow'
          }`}
          style={{
            borderColor: soulDevourActive ? '#ef4444' : frenzyActive ? '#ff4d6d' : `${skin.runeColor}60`,
            transform: `translate(${mouseOffset.x * 0.4}px, ${mouseOffset.y * 0.4}px)`
          }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 text-xs opacity-75" style={{ color: skin.runeColor }}>᚛ ᚚ ᚛</div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 text-xs opacity-75" style={{ color: skin.runeColor }}>ᚐ ᚌ ᚐ</div>
          <div className="absolute left-0 top-1/2 -translate-x-2 -translate-y-1/2 text-xs opacity-75" style={{ color: skin.runeColor }}>ᚎ ᚏ</div>
          <div className="absolute right-0 top-1/2 translate-x-2 -translate-y-1/2 text-xs opacity-75" style={{ color: skin.runeColor }}>ᚑ ᚒ</div>
        </div>

        {/* Inner Rune Ring */}
        <div
          className={`absolute w-56 h-56 md:w-68 md:h-68 rounded-full border border-dotted pointer-events-none transition-all duration-500 ${
            soulDevourActive
              ? 'border-red-400 animate-spin-fast shadow-[0_0_30px_rgba(239,68,68,0.8)]'
              : frenzyActive
              ? 'border-amber-400/90 animate-spin-fast shadow-[0_0_20px_rgba(255,183,3,0.6)]'
              : 'animate-spin-reverse-slow'
          }`}
          style={{
            borderColor: soulDevourActive ? '#f43f5e' : frenzyActive ? '#ffbe0b' : `${skin.runeColor}80`,
            transform: `translate(${mouseOffset.x * 0.6}px, ${mouseOffset.y * 0.6}px)`
          }}
        />

        {/* Ambient Glow Aura */}
        <div
          className={`absolute rounded-full pointer-events-none filter blur-2xl transition-all duration-300 ${
            soulDevourActive
              ? 'w-72 h-72 bg-red-600/60'
              : frenzyActive
              ? 'w-64 h-64 bg-red-600/40'
              : 'w-60 h-60'
          }`}
          style={{
            backgroundColor: soulDevourActive ? '#ef444499' : frenzyActive ? '#e6394666' : `${skin.runeColor}30`
          }}
        />

        {/* The 3D-styled Interactive Orb */}
        <div
          className={`relative w-44 h-44 md:w-52 md:h-52 rounded-full transition-transform duration-75 select-none ${
            soulDevourActive
              ? 'animate-pulse'
              : frenzyActive
              ? 'animate-orb-frenzy'
              : 'animate-orb-float animate-orb-pulse'
          }`}
          style={{
            transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px) scale(${isPressing ? 0.92 : soulDevourActive ? 1.08 : 1})`,
            background: soulDevourActive
              ? 'radial-gradient(circle at 35% 35%, #ffffff 0%, #ff4d6d 25%, #990024 60%, #30000d 90%, #000000 100%)'
              : frenzyActive
              ? 'radial-gradient(circle at 35% 35%, #fffdfa 0%, #ffbe0b 22%, #e63946 55%, #6a040f 85%, #03071e 100%)'
              : skin.gradient,
            boxShadow: soulDevourActive
              ? '0 0 80px rgba(239, 68, 68, 1), 0 0 140px rgba(168, 85, 247, 0.8), inset 0 0 35px #ffffff, inset -10px -10px 40px #450a0a'
              : frenzyActive
              ? '0 0 60px rgba(230, 57, 70, 0.95), inset 0 0 30px #ffffff, inset -10px -10px 40px #6a040f'
              : skin.glowShadow
          }}
        >
          {/* Dynamic Light Specular Glare */}
          <div
            className="absolute w-12 h-8 rounded-full bg-white/70 filter blur-xs pointer-events-none"
            style={{
              top: `${20 + mouseOffset.y * 0.5}%`,
              left: `${25 + mouseOffset.x * 0.5}%`,
              transform: 'rotate(-30deg)'
            }}
          />

          {/* Abyssal Eye Silhouette */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
            <div className={`w-14 h-14 rounded-full border-2 ${frenzyActive ? 'border-amber-300' : 'border-white'} transform rotate-45 flex items-center justify-center`}>
              <div className={`w-4 h-4 rounded-full ${frenzyActive ? 'bg-amber-400' : 'bg-white'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Subtitle & Quick Frenzy Activation */}
      <div className="mt-2 flex flex-col items-center gap-2 z-10">
        <div className="text-xs text-[#8d99ae] tracking-widest text-center">
          點擊法球凝聚信仰 ✦ 當前點擊力: <span className="font-bold" style={{ color: skin.accentTextColor }}>+{clickPower}</span>
          {critChance > 0 && (
            <span className="text-amber-300 ml-1">
              (暴擊率: {(critChance * 100).toFixed(0)}%)
            </span>
          )}
        </div>

        {/* Quick Frenzy trigger button */}
        <button
          onClick={onTriggerFrenzy}
          disabled={!canFrenzy || frenzyActive}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all border ${
            frenzyActive
              ? 'bg-red-950/60 border-red-500/50 text-red-300 cursor-not-allowed opacity-80'
              : canFrenzy
              ? 'bg-gradient-to-r from-purple-900 to-red-900 hover:from-purple-800 hover:to-red-800 border-amber-500/60 text-amber-200 shadow-[0_0_15px_rgba(255,183,3,0.3)] hover:scale-105 active:scale-95 cursor-pointer'
              : 'bg-[#181b26] border-[#2a2d3e] text-[#8d99ae] cursor-not-allowed opacity-50'
          }`}
        >
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>
            {frenzyActive
              ? `狂熱爆發中 (${Math.ceil(frenzyTimeLeft)}s)`
              : `喚起深淵狂熱 (消耗 ${frenzyCost} 信仰)`}
          </span>
        </button>
      </div>
    </div>
  );
};
