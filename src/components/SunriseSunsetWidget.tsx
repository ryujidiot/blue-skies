'use client';
import React from 'react';
import { Paper, Typography, Box } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import NightsStayIcon from '@mui/icons-material/NightsStay';

export default function SunriseSunsetWidget({ weather }: { weather: any }) {
  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0', flex: 1 }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3, color: 'text.primary' }}>Sunrise & Sunset</Typography>
      
      {weather?.forecast?.forecastday ? (
        [0, 1].map((dayIdx) => {
          const dayData = weather.forecast.forecastday[dayIdx];
          if (!dayData) return null;
          return (
            <Box key={dayIdx} sx={{ mb: dayIdx === 0 ? 3 : 0 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary', mb: 1.5 }}>
                {dayIdx === 0 ? 'Today' : 'Tomorrow'}
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ flex: 1, bgcolor: '#fff7ed', p: 2, borderRadius: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <LightModeIcon sx={{ color: '#ea580c', fontSize: 28 }} />
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontWeight: 500 }}>Sunrise</Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#1f2937' }}>{dayData.astro.sunrise}</Typography>
                  </Box>
                </Box>
                <Box sx={{ flex: 1, bgcolor: '#faf5ff', p: 2, borderRadius: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <NightsStayIcon sx={{ color: '#9333ea', fontSize: 28 }} />
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontWeight: 500 }}>Sunset</Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#1f2937' }}>{dayData.astro.sunset}</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          );
        })
      ) : (
        <Typography color="text.secondary">Loading astro data...</Typography>
      )}
    </Paper>
  );
}
