import React from 'react';
import { Box, BoxProps } from '@mui/material';

interface WeatherIconProps extends BoxProps {
  conditionText: string;
  isDay?: number; // 1 for day, 0 for night
  width?: number | string;
  height?: number | string;
}

export default function WeatherIcon({ conditionText, isDay = 1, width = 64, height = 64, sx, ...props }: WeatherIconProps) {
  const getIconName = (text: string, isDay: number) => {
    if (!text) return `partly-cloudy-${isDay ? 'day' : 'night'}`;
    const t = text.toLowerCase();
    const time = isDay ? 'day' : 'night';

    if (t.includes('sunny') || t.includes('clear')) return `clear-${time}`;
    if (t.includes('partly cloudy')) return `partly-cloudy-${time}`;
    if (t.includes('overcast')) return `overcast-${time}`;
    if (t.includes('cloudy')) return 'cloudy';
    if (t.includes('heavy rain') || t.includes('torrential')) return 'extreme-rain';
    if (t.includes('rain') || t.includes('shower')) return 'rain';
    if (t.includes('drizzle')) return 'drizzle';
    if (t.includes('thunder') || t.includes('storm')) return 'thunderstorms-rain';
    if (t.includes('snow') || t.includes('blizzard') || t.includes('ice') || t.includes('pellets')) return 'snow';
    if (t.includes('sleet')) return 'sleet';
    if (t.includes('fog') || t.includes('mist')) return 'fog';

    // fallback
    return `partly-cloudy-${time}`;
  };

  const iconName = getIconName(conditionText, isDay);
  const src = `https://basmilius.github.io/weather-icons/production/fill/all/${iconName}.svg`;

  return (
    <Box 
      component="img" 
      src={src} 
      alt={conditionText} 
      sx={{ 
        width, 
        height, 
        objectFit: 'contain',
        ...sx 
      }} 
      {...props} 
    />
  );
}
