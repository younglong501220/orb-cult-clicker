import React from 'react';
import { AbyssalWeather, AbyssalWeatherType } from '../types/game';
import { WEATHER_POOL } from '../data/weathers';
import { CloudLightning, CloudFog, CloudDrizzle, Sun, Compass, Sparkles, ArrowRight, Eye, Radio } from 'lucide-react';

interface WeatherForecastBarProps {
  weather: AbyssalWeather;
  nextWeatherId: AbyssalWeatherType;
}

export const WeatherForecastBar: React.FC<WeatherForecastBarProps> = ({
  weather,
  nextWeatherId
}) => {
  const nextWeather = WEATHER_POOL[nextWeatherId] || WEATHER_POOL.psionic_storm;

  const weatherIcons: Record<string, React.ReactNode> = {
    calm: <Sun className="w-3.5 h-3.5 text-purple-300" />,
    psionic_storm: <CloudLightning className="w-3.5 h-3.5 text-pink-400 animate-pulse" />,
    void_fog: <CloudFog className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />,
    blood_rain: <CloudDrizzle className="w-3.5 h-3.5 text-red-400 animate-bounce" />,
    astral_alignment: <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />,
    magnetic_pulse: <Compass className="w-3.5 h-3.5 text-teal-300 animate-pulse" />
  };

  const progressPct = Math.max(0, Math.min(100, (weather.timeLeft / weather.duration) * 100));

  // Extract short highlight text for next weather
  const getNextHighlight = (id: AbyssalWeatherType) => {
    switch (id) {
      case 'psionic_storm':
        return '點擊信仰 2x (準備點擊爆發)';
      case 'void_fog':
        return '知識產量 +100% (提早調配學者)';
      case 'blood_rain':
        return '糧食產量 +100% (提早擴招農夫)';
      case 'astral_alignment':
        return '全產量 +50% (狂熱最佳時機)';
      case 'magnetic_pulse':
        return '黑石採掘 2x (提早調配礦工)';
      case 'calm':
      default:
        return '全產量穩固 +10%';
    }
  };

  return (
    <div className="bg-[#080a10] border-b border-[#1c1f2e] px-3 py-1.5 flex items-center justify-between flex-wrap gap-2 text-xs font-mono select-none z-20 shadow-md">
      {/* Current Weather Widget */}
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#10121c] border border-[#23273a]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[10px] text-[#8d99ae] uppercase font-bold tracking-wider">
            當前天象
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="p-1 rounded bg-[#151724]">
            {weatherIcons[weather.id] || <Sun className="w-3.5 h-3.5 text-purple-300" />}
          </div>
          <span className="font-bold text-white text-xs font-cinzel">
            {weather.name}
          </span>
          <span
            className="text-[10px] font-bold px-1.5 py-0.2 rounded border"
            style={{
              color: weather.accentColor,
              borderColor: `${weather.accentColor}50`,
              backgroundColor: `${weather.accentColor}15`
            }}
          >
            {weather.description.split('！')[1] || weather.description.split('(')[1]?.replace(')', '') || '生效中'}
          </span>
        </div>

        {/* Countdown & Timer Bar */}
        <div className="flex items-center gap-1.5 ml-1">
          <span className="text-[10px] text-amber-300 font-bold min-w-[28px] text-right">
            {Math.ceil(weather.timeLeft)}s
          </span>
          <div className="w-16 h-1.5 bg-[#171a29] rounded-full overflow-hidden border border-[#22273a]">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${progressPct}%`,
                backgroundColor: weather.accentColor
              }}
            />
          </div>
        </div>
      </div>

      {/* Upcoming Weather Forecast Preview */}
      <div className="flex items-center gap-2 text-[11px] bg-[#0d0f17] border border-[#222538] px-2.5 py-1 rounded-lg">
        <div className="flex items-center gap-1 text-[#8d99ae]">
          <Radio className="w-3 h-3 text-cyan-400 animate-pulse" />
          <span className="text-[10px] uppercase font-bold text-[#8d99ae]">
            天象預報 (FORECAST)
          </span>
        </div>

        <ArrowRight className="w-3 h-3 text-[#555d78]" />

        <div className="flex items-center gap-1.5">
          <div className="p-0.5 rounded bg-[#181a28]">
            {weatherIcons[nextWeather.id] || <Sun className="w-3 h-3" />}
          </div>
          <span className="font-bold text-slate-200 font-cinzel text-xs">
            {nextWeather.name}
          </span>
          <span className="text-[10px] text-cyan-300 bg-cyan-950/70 border border-cyan-500/40 px-1.5 py-0.2 rounded font-sans">
            {getNextHighlight(nextWeather.id)}
          </span>
        </div>
      </div>
    </div>
  );
};
