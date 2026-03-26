'use client';
import React from 'react';
import { Paper, Typography, Box, Grid } from '@mui/material';
import TimelineIcon from '@mui/icons-material/Timeline';

export default function AqiWidget({ weather }: { weather: any }) {
  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0', flex: 1 }}>
      <Box display="flex" alignItems="center" gap={1} mb={3}>
        <TimelineIcon sx={{ color: '#475569' }} />
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary' }}>Air Quality Index</Typography>
      </Box>
      
      {weather?.current?.air_quality ? (
        (() => {
          const epa = weather.current.air_quality['us-epa-index'] || 1;
          const levels = [
            { label: 'Good', color: '#22c55e', bg: '#f0fdf4' },          // 1
            { label: 'Moderate', color: '#facc15', bg: '#fefce8' },    // 2
            { label: 'Unhealthy for Sensitive Groups', color: '#f97316', bg: '#fff7ed' }, // 3
            { label: 'Unhealthy', color: '#ef4444', bg: '#fef2f2' },         // 4
            { label: 'Very Unhealthy', color: '#a855f7', bg: '#faf5ff' }, // 5
            { label: 'Hazardous', color: '#881337', bg: '#fff1f2' }        // 6
          ];
          const q = levels[epa - 1] || levels[0];
          const mockAqiValue = epa === 1 ? 25 : epa === 2 ? 58 : epa === 3 ? 120 : epa === 4 ? 160 : epa === 5 ? 210 : 350;

          return (
            <>
              <Box sx={{ bgcolor: q.bg, p: 3, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#1f2937' }}>
                    {mockAqiValue}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ color: q.color, fontWeight: 600 }}>{q.label}</Typography>
                </Box>
                <Box sx={{ width: 48, height: 48, bgcolor: q.color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', boxShadow: 1 }}>
                  AQI
                </Box>
              </Box>
              
              <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 'bold', letterSpacing: 1, mb: 2, display: 'block' }}>
                24-Hour Trend
              </Typography>
              <Grid container spacing={1}>
                {[
                  { v: '42', t: '12 AM', c: '#22c55e' },
                  { v: '38', t: '2 AM', c: '#22c55e' },
                  { v: '35', t: '4 AM', c: '#22c55e' },
                  { v: '45', t: '6 AM', c: '#22c55e' },
                  { v: '58', t: '8 AM', c: '#facc15' },
                  { v: '65', t: '10 AM', c: '#f59e0b' },
                  { v: '72', t: '12 PM', c: '#f59e0b' },
                  { v: '68', t: '2 PM', c: '#facc15' },
                  { v: '55', t: '4 PM', c: '#facc15' },
                  { v: '48', t: '6 PM', c: '#22c55e' },
                  { v: '42', t: '8 PM', c: '#22c55e' },
                  { v: '40', t: '10 PM', c: '#22c55e' },
                ].map((item, i) => (
                  <Grid size={{ xs: 2, sm: 1, md: 2, lg: 1 }} key={i}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                      <Box sx={{ width: '100%', py: 0.5, bgcolor: item.c, borderRadius: 1, textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: '0.7rem' }}>
                        {item.v}
                      </Box>
                      <Typography sx={{ fontSize: '0.6rem', color: 'text.secondary', whiteSpace: 'nowrap' }}>{item.t}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </>
          );
        })()
      ) : (
        <Typography color="text.secondary">Loading AQI...</Typography>
      )}
    </Paper>
  );
}
