import React, { useState } from 'react';
import { 
  Sun, 
  CloudSun, 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  Wind, 
  Droplets, 
  Sparkles, 
  MapPin, 
  Calendar 
} from 'lucide-react';
import { useWeatherData } from '../hooks/useWeatherData';

// Weather code interpreter according to WMO code table
const getWeatherInfo = (code) => {
  if (code === 0) {
    return { label: 'Ensolarado', icon: Sun, color: 'text-amber-400', tip: 'Dia perfeito para o Lago Dourado ou passeios no Túnel Verde!' };
  }
  if (code >= 1 && code <= 3) {
    return { label: 'Parcialmente Nublado', icon: CloudSun, color: 'text-amber-300', tip: 'Clima agradável para rolê ao ar livre ou cervejarias artesanais.' };
  }
  if (code === 45 || code === 48) {
    return { label: 'Nevoeiro', icon: Cloud, color: 'text-slate-300', tip: 'Manhã fresca na serra gaúcha. Bom para café colonial.' };
  }
  if (code >= 51 && code <= 67) {
    return { label: 'Chuva Leve', icon: CloudRain, color: 'text-blue-400', tip: 'Dia ideal para assistir a um filme no cinema ou visitar um pub!' };
  }
  if (code >= 80 && code <= 82) {
    return { label: 'Pancadas de Chuva', icon: CloudRain, color: 'text-blue-400', tip: 'Leve guarda-chuva ou aproveite os restaurantes da cidade.' };
  }
  if (code >= 95) {
    return { label: 'Tempestade', icon: CloudLightning, color: 'text-purple-400', tip: 'Prefira programações em locais cobertos ou cinemas.' };
  }
  return { label: 'Tempo Bom', icon: CloudSun, color: 'text-amber-300', tip: 'Excelente dia para curtir a cidade!' };
};

// 1. Compact Navbar Pill
export const NavbarWeatherPill = () => {
  const { weather } = useWeatherData();
  const info = getWeatherInfo(weather.code);
  const Icon = info.icon;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-white text-[11px] font-semibold transition-all group"
        title="Ver previsão do tempo na região"
      >
        <Icon className={`w-3.5 h-3.5 ${info.color} group-hover:scale-110 transition-transform`} />
        <span>{weather.temp}°C</span>
        <span className="text-slate-400 font-normal hidden sm:inline">• {info.label}</span>
      </button>

      {/* Floating Mini Forecast Popover */}
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl bg-slate-900 border border-slate-700/80 p-4 shadow-2xl text-white z-50 animate-fadeIn text-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="font-bold text-white flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#FF6D00]" />
                Santa Cruz do Sul &amp; Vera Cruz
              </span>
              <span className="text-amber-400 font-bold">{weather.temp}°C</span>
            </div>

            <p className="text-[11px] text-slate-300 leading-snug">
              <strong className="text-amber-300 font-semibold">Dica: </strong>{info.tip}
            </p>

            <div className="grid grid-cols-4 gap-1.5 pt-1 text-center">
              {weather.daily.map((d, i) => {
                const dayInfo = getWeatherInfo(d.code);
                const DayIcon = dayInfo.icon;
                return (
                  <div key={i} className="p-1.5 rounded-xl bg-slate-800/80 border border-slate-700/50">
                    <span className="text-[10px] text-slate-400 block font-medium">{d.day}</span>
                    <DayIcon className={`w-3.5 h-3.5 mx-auto my-1 ${dayInfo.color}`} />
                    <span className="text-[10px] font-bold text-white block">{d.max}°</span>
                    <span className="text-[9px] text-slate-400 block">{d.min}°</span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// 2. Full Weather Card for the Homepage (Gradient Laranja Vibrante)
export const HomeWeatherWidget = () => {
  const { weather, loading } = useWeatherData();
  const info = getWeatherInfo(weather.code);
  const Icon = info.icon;

  return (
    <div className="rounded-3xl bg-gradient-to-r from-[#FF6D00] via-[#FF5500] to-[#E65100] text-white p-5 sm:p-7 border border-orange-400/40 shadow-2xl shadow-orange-500/25 relative overflow-hidden">
      {/* Subtle Warm Glows */}
      <div className="absolute -top-12 -right-12 w-80 h-80 bg-amber-300/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-14 -left-14 w-80 h-80 bg-yellow-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Col: Current Weather & Tip (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-black/25 backdrop-blur-md text-white border border-white/30 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-xs">
              <Sun className="w-3.5 h-3.5 text-amber-200 fill-amber-200/30" />
              Previsão do Tempo Oficial
            </span>
            <div className="flex items-center gap-1.5 text-xs text-white/95 font-semibold drop-shadow-xs">
              <MapPin className="w-3.5 h-3.5 text-amber-200" />
              <span>Santa Cruz do Sul • Vera Cruz &amp; Região</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 shadow-inner">
                <Icon className="w-10 h-10 text-white drop-shadow-md" />
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-none drop-shadow-sm">
                    {weather.temp}°C
                  </span>
                  <span className="text-sm font-bold text-amber-100 drop-shadow-xs">
                    {info.label}
                  </span>
                </div>
                <p className="text-xs text-white/85 mt-1 font-medium">
                  Tempo real para planejar sua programação
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-white/90 border-t sm:border-t-0 sm:border-l border-white/25 pt-3 sm:pt-0 sm:pl-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] text-white/85">
                  <Droplets className="w-3.5 h-3.5 text-sky-200" />
                  <span>Umidade:</span>
                  <strong className="text-white font-bold">{weather.humidity}%</strong>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-white/85">
                  <Wind className="w-3.5 h-3.5 text-amber-100" />
                  <span>Vento:</span>
                  <strong className="text-white font-bold">{weather.wind} km/h</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Dica Hoje Eu Vou */}
          <div className="p-3.5 rounded-2xl bg-black/20 backdrop-blur-md border border-white/20 text-xs text-white flex items-start gap-2.5 shadow-xs">
            <span className="p-1 rounded-lg bg-white/20 text-amber-300 shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <div className="leading-relaxed">
              <strong className="text-amber-200 font-bold">Dica Hoje Eu Vou: </strong>
              <span className="text-white/95 font-medium">{info.tip}</span>
            </div>
          </div>
        </div>

        {/* Right Col: 4-Day Forecast Cards (5 cols) */}
        <div className="lg:col-span-5 bg-black/25 backdrop-blur-md p-4 rounded-2xl border border-white/20 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs pb-1.5 border-b border-white/15">
            <span className="text-white/90 font-bold uppercase tracking-wider text-[10px]">Próximos Dias</span>
            <span className="text-white/70 text-[10px] font-medium">Máx / Mín</span>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center pt-1">
            {weather.daily.map((d, i) => {
              const dayInfo = getWeatherInfo(d.code);
              const DayIcon = dayInfo.icon;
              return (
                <div key={i} className="p-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 backdrop-blur-sm transition-all shadow-2xs">
                  <span className="text-[11px] text-white/95 font-bold block">{d.day}</span>
                  <DayIcon className="w-4 h-4 mx-auto my-1.5 text-white drop-shadow-sm" />
                  <div className="text-xs font-black text-white">
                    {d.max}° <span className="text-[10px] font-medium text-white/75 block sm:inline">{d.min}°</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
