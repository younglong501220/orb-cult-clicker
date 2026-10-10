import React, { useMemo } from 'react';
import { AbyssalWeather } from '../types/game';

interface WeatherSvgBackgroundProps {
  weather: AbyssalWeather;
}

export const WeatherSvgBackground: React.FC<WeatherSvgBackgroundProps> = ({ weather }) => {
  // Theme palette configuration based on weather
  const theme = useMemo(() => {
    switch (weather.id) {
      case 'psionic_storm':
        return {
          primary: '#c084fc', // purple
          secondary: '#f472b6', // pinkish magenta
          tertiary: '#9333ea', // deep purple
          glow: '#d8b4fe',
          particleType: 'arcs_and_sparks',
          auraOpacity: 0.35,
          bgGlow: 'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.25) 0%, rgba(217,70,239,0.1) 50%, transparent 80%)'
        };
      case 'blood_rain':
        return {
          primary: '#ef4444', // crimson red
          secondary: '#b91c1c', // dark blood red
          tertiary: '#f87171', // light red
          glow: '#fca5a5',
          particleType: 'blood_streaks',
          auraOpacity: 0.28,
          bgGlow: 'radial-gradient(circle at 50% 50%, rgba(220,38,38,0.2) 0%, rgba(153,27,27,0.1) 50%, transparent 80%)'
        };
      case 'void_fog':
        return {
          primary: '#38bdf8', // sky cyan
          secondary: '#06b6d4', // deep cyan
          tertiary: '#818cf8', // indigo
          glow: '#7dd3fc',
          particleType: 'fog_clouds',
          auraOpacity: 0.25,
          bgGlow: 'radial-gradient(circle at 50% 50%, rgba(6,182,212,0.2) 0%, rgba(14,165,233,0.08) 50%, transparent 80%)'
        };
      case 'astral_alignment':
        return {
          primary: '#fbbf24', // golden amber
          secondary: '#f59e0b', // deep gold
          tertiary: '#fde047', // bright gold
          glow: '#fef08a',
          particleType: 'stars_and_rays',
          auraOpacity: 0.3,
          bgGlow: 'radial-gradient(circle at 50% 50%, rgba(245,158,11,0.2) 0%, rgba(251,191,36,0.08) 50%, transparent 80%)'
        };
      case 'magnetic_pulse':
        return {
          primary: '#2dd4bf', // teal
          secondary: '#06b6d4', // cyan
          tertiary: '#14b8a6', // emerald-teal
          glow: '#99f6e4',
          particleType: 'magnetic_rings',
          auraOpacity: 0.28,
          bgGlow: 'radial-gradient(circle at 50% 50%, rgba(20,184,166,0.2) 0%, rgba(45,212,191,0.08) 50%, transparent 80%)'
        };
      case 'calm':
      default:
        return {
          primary: '#c084fc', // violet
          secondary: '#818cf8', // indigo
          tertiary: '#a855f7', // purple
          glow: '#e9d5ff',
          particleType: 'gentle_motes',
          auraOpacity: 0.18,
          bgGlow: 'radial-gradient(circle at 50% 50%, rgba(147,51,234,0.15) 0%, rgba(99,102,241,0.05) 50%, transparent 80%)'
        };
    }
  }, [weather.id]);

  // Deterministic particle nodes across a 500x500 normalized coordinate system
  const particles = useMemo(() => {
    const list = [];
    const count = 32;
    for (let i = 0; i < count; i++) {
      const seed = i * 47.19;
      const cx = ((Math.sin(seed) * 10000) % 460 + 460) % 460 + 20;
      const cy = ((Math.cos(seed * 1.3) * 10000) % 460 + 460) % 460 + 20;
      const r = (i % 3 === 0 ? 3.5 : i % 2 === 0 ? 2.2 : 1.4);
      const delay = (i % 9) * 0.45;
      const duration = 3.5 + (i % 5) * 0.9;
      const opacity = 0.35 + (i % 4) * 0.15;
      list.push({ id: i, cx, cy, r, delay, duration, opacity });
    }
    return list;
  }, []);

  // Lightning arcs specifically for Psionic Storm
  const lightningArcs = useMemo(() => {
    if (weather.id !== 'psionic_storm') return [];
    return [
      {
        id: 'arc-top-left',
        path: 'M 30,40 L 95,90 L 130,70 L 175,130 L 220,115 L 250,170',
        stroke: '#e879f9',
        width: 2.2,
        duration: '1.2s',
        delay: '0s'
      },
      {
        id: 'arc-top-right',
        path: 'M 470,30 L 410,95 L 375,80 L 330,140 L 280,125 L 250,170',
        stroke: '#c084fc',
        width: 2.5,
        duration: '1.5s',
        delay: '0.4s'
      },
      {
        id: 'arc-bottom-left',
        path: 'M 40,460 L 105,390 L 140,410 L 180,340 L 215,360 L 250,330',
        stroke: '#d8b4fe',
        width: 2.0,
        duration: '1.4s',
        delay: '0.7s'
      },
      {
        id: 'arc-bottom-right',
        path: 'M 460,450 L 395,385 L 360,405 L 320,335 L 285,355 L 250,330',
        stroke: '#a855f7',
        width: 2.3,
        duration: '1.1s',
        delay: '0.2s'
      },
      {
        id: 'arc-diagonal-cross',
        path: 'M 110,180 L 155,205 L 180,190 L 210,230 L 290,225 L 330,260 L 390,240',
        stroke: '#f472b6',
        width: 1.8,
        duration: '1.7s',
        delay: '0.9s'
      },
      {
        id: 'arc-core-flicker-1',
        path: 'M 220,200 L 235,230 L 265,225 L 280,260',
        stroke: '#ffffff',
        width: 1.5,
        duration: '0.8s',
        delay: '0.1s'
      },
      {
        id: 'arc-core-flicker-2',
        path: 'M 270,190 L 250,220 L 260,245 L 230,270',
        stroke: '#e879f9',
        width: 1.6,
        duration: '0.9s',
        delay: '0.5s'
      }
    ];
  }, [weather.id]);

  // Rain streaks for Blood Rain
  const rainStreaks = useMemo(() => {
    if (weather.id !== 'blood_rain') return [];
    const list = [];
    for (let i = 0; i < 24; i++) {
      const x = (i * 22) % 480 + 10;
      const y = (i * 37) % 350;
      const len = 25 + (i % 4) * 8;
      const delay = (i % 7) * 0.25;
      const duration = 1.2 + (i % 3) * 0.3;
      list.push({ id: `rain-${i}`, x, y, len, delay, duration });
    }
    return list;
  }, [weather.id]);

  // Magnetic flux field loops for Magnetic Pulse
  const magneticLoops = useMemo(() => {
    if (weather.id !== 'magnetic_pulse') return [];
    return [
      { rx: 110, ry: 75, delay: '0s', duration: '4s' },
      { rx: 160, ry: 110, delay: '1s', duration: '5s' },
      { rx: 210, ry: 145, delay: '2s', duration: '6s' },
      { rx: 260, ry: 180, delay: '0.5s', duration: '7s' }
    ];
  }, [weather.id]);

  // Astral star rays for Astral Alignment
  const astralRays = useMemo(() => {
    if (weather.id !== 'astral_alignment') return [];
    return [
      { x1: 50, y1: 50, x2: 450, y2: 450, delay: '0s' },
      { x1: 450, y1: 50, x2: 50, y2: 450, delay: '1.5s' },
      { x1: 250, y1: 20, x2: 250, y2: 480, delay: '0.8s' },
      { x1: 20, y1: 250, x2: 480, y2: 250, delay: '2.2s' }
    ];
  }, [weather.id]);

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden transition-all duration-1000 z-0"
      style={{ background: theme.bgGlow }}
    >
      <svg
        className="w-full h-full absolute inset-0"
        viewBox="0 0 500 500"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Subtle Ambient Glow Filter */}
          <filter id="svg-weather-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Intense Lightning Arc Filter */}
          <filter id="svg-lightning-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="blur1" />
            <feGaussianBlur stdDeviation="1.5" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Core Weather Radial Aura Gradient */}
          <radialGradient id="weather-core-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={theme.primary} stopOpacity={theme.auraOpacity * 1.5} />
            <stop offset="50%" stopColor={theme.secondary} stopOpacity={theme.auraOpacity * 0.6} />
            <stop offset="100%" stopColor={theme.tertiary} stopOpacity="0" />
          </radialGradient>

          {/* Embedded Dynamic CSS Keyframes */}
          <style>{`
            @keyframes svgArcFlicker {
              0%, 100% { opacity: 0.12; }
              12% { opacity: 0.85; }
              24% { opacity: 0.25; }
              38% { opacity: 1; }
              52% { opacity: 0.18; }
              66% { opacity: 0.95; }
              80% { opacity: 0.3; }
              92% { opacity: 0.9; }
            }
            @keyframes svgArcSpark {
              0%, 100% { transform: scale(0.8); opacity: 0.2; }
              50% { transform: scale(1.6); opacity: 1; }
            }
            @keyframes svgParticleFloat {
              0%, 100% { transform: translate(0px, 0px) scale(0.9); }
              50% { transform: translate(0px, -16px) scale(1.15); }
            }
            @keyframes svgRainFall {
              0% { transform: translateY(-40px) translateX(0); opacity: 0; }
              25% { opacity: 0.8; }
              85% { opacity: 0.6; }
              100% { transform: translateY(520px) translateX(-25px); opacity: 0; }
            }
            @keyframes svgMagneticPulse {
              0% { transform: scale(0.85); opacity: 0.1; }
              50% { opacity: 0.45; }
              100% { transform: scale(1.25); opacity: 0.05; }
            }
            @keyframes svgAstralSpin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes svgFogDrift {
              0%, 100% { transform: translateX(-15px) translateY(0); opacity: 0.2; }
              50% { transform: translateX(20px) translateY(-10px); opacity: 0.45; }
            }
          `}</style>
        </defs>

        {/* Ambient Center Glow Ring */}
        <circle
          cx="250"
          cy="250"
          r="190"
          fill="url(#weather-core-aura)"
          className="transition-all duration-1000"
        />

        {/* General Floating SVG Particles (All Weathers, Color-coded) */}
        <g id="svg-floating-particles">
          {particles.map((p) => (
            <circle
              key={p.id}
              cx={p.cx}
              cy={p.cy}
              r={p.r}
              fill={p.id % 2 === 0 ? theme.primary : theme.secondary}
              opacity={p.opacity}
              filter="url(#svg-weather-glow)"
              style={{
                animation: `svgParticleFloat ${p.duration}s ease-in-out infinite`,
                animationDelay: `${p.delay}s`,
                transformOrigin: `${p.cx}px ${p.cy}px`
              }}
            />
          ))}
        </g>

        {/* WEATHER SPECIFIC SVG ELEMENTS */}

        {/* 1. PSIONIC STORM: Dynamic Flickering Purple Electric Arcs & Spark Nodes */}
        {weather.id === 'psionic_storm' && (
          <g id="psionic-lightning-arcs" filter="url(#svg-lightning-glow)">
            {lightningArcs.map((arc) => (
              <path
                key={arc.id}
                d={arc.path}
                fill="none"
                stroke={arc.stroke}
                strokeWidth={arc.width}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  animation: `svgArcFlicker ${arc.duration} steps(1, end) infinite`,
                  animationDelay: arc.delay
                }}
              />
            ))}

            {/* Glowing electrical spark nodes at arc intersections */}
            <circle
              cx="220"
              cy="115"
              r="3.5"
              fill="#ffffff"
              style={{ animation: 'svgArcSpark 0.6s infinite alternate' }}
            />
            <circle
              cx="280"
              cy="125"
              r="3.5"
              fill="#ffffff"
              style={{ animation: 'svgArcSpark 0.7s infinite alternate', animationDelay: '0.2s' }}
            />
            <circle
              cx="250"
              cy="170"
              r="4.5"
              fill="#e879f9"
              style={{ animation: 'svgArcSpark 0.5s infinite alternate', animationDelay: '0.35s' }}
            />
            <circle
              cx="180"
              cy="340"
              r="3"
              fill="#ffffff"
              style={{ animation: 'svgArcSpark 0.8s infinite alternate', animationDelay: '0.15s' }}
            />
            <circle
              cx="320"
              cy="335"
              r="3.5"
              fill="#ffffff"
              style={{ animation: 'svgArcSpark 0.65s infinite alternate', animationDelay: '0.45s' }}
            />
          </g>
        )}

        {/* 2. BLOOD RAIN: Crimson Falling Streaks */}
        {weather.id === 'blood_rain' && (
          <g id="blood-rain-streaks">
            {rainStreaks.map((r) => (
              <line
                key={r.id}
                x1={r.x}
                y1={r.y}
                x2={r.x - 6}
                y2={r.y + r.len}
                stroke={theme.primary}
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.75"
                filter="url(#svg-weather-glow)"
                style={{
                  animation: `svgRainFall ${r.duration}s linear infinite`,
                  animationDelay: `${r.delay}s`
                }}
              />
            ))}
          </g>
        )}

        {/* 3. VOID FOG: Cyan Fog Rings & Drifting Clouds */}
        {weather.id === 'void_fog' && (
          <g id="void-fog-clouds" filter="url(#svg-weather-glow)">
            <ellipse
              cx="250"
              cy="160"
              rx="180"
              ry="65"
              fill="none"
              stroke={theme.primary}
              strokeWidth="2.5"
              strokeDasharray="14 10"
              opacity="0.3"
              style={{ animation: 'svgFogDrift 9s ease-in-out infinite' }}
            />
            <ellipse
              cx="250"
              cy="340"
              rx="200"
              ry="75"
              fill="none"
              stroke={theme.secondary}
              strokeWidth="2"
              strokeDasharray="10 8"
              opacity="0.3"
              style={{ animation: 'svgFogDrift 11s ease-in-out infinite alternate', animationDelay: '2s' }}
            />
            <circle
              cx="250"
              cy="250"
              r="230"
              fill="none"
              stroke={theme.primary}
              strokeWidth="1.5"
              strokeDasharray="6 14"
              opacity="0.25"
            />
          </g>
        )}

        {/* 4. ASTRAL ALIGNMENT: Shimmering Celestial Rays and Geometric Constellations */}
        {weather.id === 'astral_alignment' && (
          <g id="astral-alignment-geometry" filter="url(#svg-weather-glow)">
            {/* Shimmering Cosmic Rays */}
            {astralRays.map((ray, idx) => (
              <line
                key={`ray-${idx}`}
                x1={ray.x1}
                y1={ray.y1}
                x2={ray.x2}
                y2={ray.y2}
                stroke={theme.primary}
                strokeWidth="1.2"
                strokeDasharray="8 6"
                opacity="0.4"
                style={{
                  animation: 'svgArcFlicker 3s ease-in-out infinite',
                  animationDelay: ray.delay
                }}
              />
            ))}

            {/* Concentric Golden Star Polyhedron */}
            <g style={{ transformOrigin: '250px 250px', animation: 'svgAstralSpin 60s linear infinite' }}>
              <polygon
                points="250,50 290,210 450,250 290,290 250,450 210,290 50,250 210,210"
                fill="none"
                stroke={theme.primary}
                strokeWidth="1"
                opacity="0.2"
              />
              <polygon
                points="250,90 280,220 410,250 280,280 250,410 220,280 90,250 220,220"
                fill="none"
                stroke={theme.secondary}
                strokeWidth="1"
                opacity="0.15"
                transform="rotate(45 250 250)"
              />
            </g>
          </g>
        )}

        {/* 5. MAGNETIC PULSE: Concentric Expanding Teal Flux Loops */}
        {weather.id === 'magnetic_pulse' && (
          <g id="magnetic-pulse-loops" filter="url(#svg-weather-glow)">
            {magneticLoops.map((loop, idx) => (
              <ellipse
                key={`loop-${idx}`}
                cx="250"
                cy="250"
                rx={loop.rx}
                ry={loop.ry}
                fill="none"
                stroke={idx % 2 === 0 ? theme.primary : theme.secondary}
                strokeWidth="1.8"
                strokeDasharray="12 6"
                style={{
                  animation: `svgMagneticPulse ${loop.duration} ease-out infinite`,
                  animationDelay: loop.delay,
                  transformOrigin: '250px 250px'
                }}
              />
            ))}
          </g>
        )}

        {/* 6. CALM VOID: Ethereal Subtle Star Grid & Constellation Connectors */}
        {weather.id === 'calm' && (
          <g id="calm-constellation-network" opacity="0.3" filter="url(#svg-weather-glow)">
            <polyline
              points="80,120 160,180 250,140 340,190 420,130"
              fill="none"
              stroke={theme.primary}
              strokeWidth="0.8"
              strokeDasharray="4 4"
            />
            <polyline
              points="90,380 170,330 250,360 330,320 410,370"
              fill="none"
              stroke={theme.secondary}
              strokeWidth="0.8"
              strokeDasharray="4 4"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
