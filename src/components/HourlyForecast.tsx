'use client';
import React from 'react';
import { Paper, Typography, Box } from '@mui/material';
import WeatherIcon from './WeatherIcon';

export default function HourlyForecast({ weather }: { weather: any }) {
  return (
    <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 3, border: '1px solid #e2e8f0' }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3, color: 'text.primary' }}>
        Hourly Forecast
      </Typography>
      <Box sx={{ display: 'flex', overflowX: 'auto', pb: 1, gap: 2, '&::-webkit-scrollbar': { height: 6 }, '&::-webkit-scrollbar-thumb': { bgcolor: '#cbd5e1', borderRadius: 3 } }}>
        {weather?.forecast ? (
          (() => {
            const currentEpoch = weather.current.last_updated_epoch;
            const allHours = [
              ...weather.forecast.forecastday[0].hour, 
              ...(weather.forecast.forecastday[1]?.hour || [])
            ];
            const nextHours = allHours.filter((h: any) => h.time_epoch >= currentEpoch - 3600).slice(0, 12);
            
            return nextHours.map((hour: any, i: number) => {
              const date = new Date(hour.time);
              const timeStr = date.toLocaleTimeString([], { hour: 'numeric', hour12: true });
              return (
                <Box key={i} sx={{ 
                  minWidth: 80, 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: i === 0 ? '#fffbeb' : 'transparent',
                  border: i === 0 ? '1px solid #fef08a' : 'none'
                }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500, mb: 1 }}>
                    {i === 0 ? 'Now' : timeStr}
                  </Typography>
                  <WeatherIcon conditionText={hour.condition.text} isDay={hour.is_day} width={50} height={50} sx={{ mb: 1 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                    {Math.round(hour.temp_f)}°
                  </Typography>
                </Box>
              );
            });
          })()
        ) : (
          <Typography color="text.secondary">Loading hourly data...</Typography>
        )}
      </Box>
    </Paper>
  );
}
