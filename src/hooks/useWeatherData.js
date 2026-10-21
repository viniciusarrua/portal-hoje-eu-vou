import { useState, useEffect } from 'react';

// Fallback data in case of network issue or offline mode
export const FALLBACK_WEATHER = {
  temp: 24,
  code: 1,
  humidity: 58,
  wind: 12,
  city: 'Santa Cruz do Sul & Região',
  daily: [
    { day: 'Hoje', max: 26, min: 15, code: 1 },
    { day: 'Amanhã', max: 27, min: 16, code: 0 },
    { day: 'Sábado', max: 29, min: 17, code: 0 },
    { day: 'Domingo', max: 25, min: 16, code: 2 }
  ]
};

export const useWeatherData = () => {
  const [weather, setWeather] = useState(FALLBACK_WEATHER);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=-29.7175&longitude=-52.4261&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=America%2FSao_Paulo'
        );
        if (!res.ok) throw new Error('API error');
        const data = await res.json();
        
        if (isMounted && data.current) {
          const daysNames = ['Hoje', 'Amanhã', 'Sáb', 'Dom', 'Seg', 'Ter', 'Qua'];
          const daily = (data.daily?.time || []).slice(0, 4).map((time, idx) => ({
            day: idx === 0 ? 'Hoje' : idx === 1 ? 'Amanhã' : daysNames[(new Date(time).getDay() + 1) % 7],
            max: Math.round(data.daily.temperature_2m_max[idx]),
            min: Math.round(data.daily.temperature_2m_min[idx]),
            code: data.daily.weather_code[idx]
          }));

          setWeather({
            temp: Math.round(data.current.temperature_2m),
            code: data.current.weather_code,
            humidity: Math.round(data.current.relative_humidity_2m),
            wind: Math.round(data.current.wind_speed_10m),
            city: 'Santa Cruz do Sul & Região',
            daily: daily.length ? daily : FALLBACK_WEATHER.daily
          });
        }
      } catch (err) {
        // Fallback silently
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchWeather();
    return () => { isMounted = false; };
  }, []);

  return { weather, loading };
};
