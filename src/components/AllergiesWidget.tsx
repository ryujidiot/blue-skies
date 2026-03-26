'use client';
import React from 'react';
import { Paper, Typography, Box, Grid } from '@mui/material';

// Helper for mock allergy levels based on temp/rain
const getAllergyLevel = (temp: number, pop: number, offset: number) => {
  const score = temp - (pop * 0.4) + offset;
  if (score > 88) return { text: 'Severe', color: '#ef4444', bgcolor: '#fef2f2', border: '#fee2e2' };
  if (score > 75) return { text: 'High', color: '#f97316', bgcolor: '#fff7ed', border: '#ffedd5' };
  if (score > 60) return { text: 'Moderate', color: '#eab308', bgcolor: '#fefce8', border: '#fef08a' };
  return { text: 'Low', color: '#22c55e', bgcolor: '#f0fdf4', border: '#dcfce7' };
};

export default function AllergiesWidget({ weather }: { weather: any }) {
  return (
    <Paper elevation={0} sx={{ p: 4, mb: 4, borderRadius: 3, border: '1px solid #e2e8f0' }}>
      <Box display="flex" alignItems="center" gap={1.5} mb={4}>
        <Typography variant="h5" sx={{ display: 'flex', alignItems: 'center' }}>🌻</Typography>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
          {weather?.forecast?.forecastday?.length || 10}-Day Allergies Outlook
        </Typography>
      </Box>
      
      {weather?.forecast ? (
        (() => {
          const today = weather.forecast.forecastday[0].day;
          const ct = getAllergyLevel(today.maxtemp_f, today.daily_chance_of_rain || 0, 15);
          const cg = getAllergyLevel(today.maxtemp_f, today.daily_chance_of_rain || 0, 0); 
          const cr = getAllergyLevel(today.maxtemp_f, today.daily_chance_of_rain || 0, -10);

          return (
            <>
              <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ bgcolor: ct.bgcolor, border: `1px solid ${ct.border}`, p: 3, borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 1 }}>Tree Pollen</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: ct.color }}>{ct.text}</Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ bgcolor: cg.bgcolor, border: `1px solid ${cg.border}`, p: 3, borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 1 }}>Grass Pollen</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: cg.color }}>{cg.text}</Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ bgcolor: cr.bgcolor, border: `1px solid ${cr.border}`, p: 3, borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 1 }}>Ragweed</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: cr.color }}>{cr.text}</Typography>
                  </Box>
                </Grid>
              </Grid>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {weather.forecast.forecastday.map((dayObj: any, i: number) => {
                  const dateParts = dayObj.date.split('-');
                  const date = new Date(parseInt(dateParts[0]), parseInt(dateParts[1]) - 1, parseInt(dateParts[2]));
                  const dayName = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date);
                  
                  const t = dayObj.day.maxtemp_f;
                  const pop = dayObj.day.daily_chance_of_rain || 0;
                  
                  const tl = getAllergyLevel(t, pop, 15 + (i % 3)); 
                  const gl = getAllergyLevel(t, pop, 0 - (i % 2));
                  const rl = getAllergyLevel(t, pop, -10 + i);

                  return (
                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Typography sx={{ width: 60, fontWeight: 500, color: 'text.secondary', fontSize: '0.875rem' }}>
                        {i === 0 ? 'Today' : dayName}
                      </Typography>
                      
                      <Box sx={{ flex: 1, bgcolor: tl.color, py: 1, borderRadius: 1, textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: '0.75rem', boxShadow: 1 }}>Tree</Box>
                      <Box sx={{ flex: 1, bgcolor: gl.color, py: 1, borderRadius: 1, textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: '0.75rem', boxShadow: 1 }}>Grass</Box>
                      <Box sx={{ flex: 1, bgcolor: rl.color, py: 1, borderRadius: 1, textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: '0.75rem', boxShadow: 1 }}>Ragweed</Box>
                    </Box>
                  );
                })}
              </Box>
            </>
          );
        })()
      ) : (
        <Typography color="text.secondary">Loading allergies outlook...</Typography>
      )}
    </Paper>
  );
}
