import React from 'react';
import { Paper, Typography, Box, LinearProgress } from '@mui/material';
import WeatherIcon from './WeatherIcon';

export default function TenDayForecast({ weather }: { weather: any }) {
  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0', height: '100%' }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3, color: 'text.primary' }}>
        {weather?.forecast?.forecastday?.length || 10}-Day Forecast
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {weather?.forecast ? (
          weather.forecast.forecastday.map((dayObj: any, i: number) => {
            const dateParts = dayObj.date.split('-');
            const date = new Date(parseInt(dateParts[0]), parseInt(dateParts[1]) - 1, parseInt(dateParts[2]));
            const dayName = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date);
            const pop = dayObj.day.daily_chance_of_rain || 0;

            return (
              <Box key={i} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography sx={{ width: 60, fontWeight: 500, color: 'text.secondary' }}>
                  {i === 0 ? 'Today' : dayName}
                </Typography>
                
                <WeatherIcon conditionText={dayObj.day.condition.text} isDay={1} width={40} height={40} />
                
                <Box sx={{ display: 'flex', alignItems: 'center', width: 100 }}>
                  <LinearProgress 
                    variant="determinate" 
                    value={pop} 
                    sx={{ width: '100%', mr: 1, height: 6, borderRadius: 3, bgcolor: '#f1f5f9', '& .MuiLinearProgress-bar': { bgcolor: '#60a5fa' } }} 
                  />
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 500, minWidth: 28 }}>
                    {pop}%
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, width: 80, borderLeft: '1px solid #f1f5f9', pl: 2 }}>
                  <Typography sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    {Math.round(dayObj.day.mintemp_f)}°
                  </Typography>
                  <Typography sx={{ color: 'text.primary', fontWeight: 500 }}>
                    {Math.round(dayObj.day.maxtemp_f)}°
                  </Typography>
                </Box>
              </Box>
            );
          })
        ) : (
          <Typography color="text.secondary">Loading forecast...</Typography>
        )}
      </Box>
    </Paper>
  );
}
