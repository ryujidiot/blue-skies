'use client';
import React from 'react';
import { Paper, Box, Typography, Button, CircularProgress } from '@mui/material';
import RadarIcon from '@mui/icons-material/Radar';
import dynamic from 'next/dynamic';

const WeatherMap = dynamic(() => import('./WeatherMap'), { 
  ssr: false, 
  loading: () => (
    <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#dbeafe', borderRadius: 3 }}>
      <CircularProgress />
    </Box>
  )
});

export default function RadarWidget({ weather }: { weather: any }) {
  return (
    <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 3, border: '1px solid #e2e8f0' }}>
      <Box display="flex" alignItems="center" gap={1} mb={3}>
        <RadarIcon sx={{ color: '#475569' }} />
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary' }}>Weather Radar & Maps</Typography>
      </Box>

      <WeatherMap lat={weather?.location?.lat || 37.7749} lon={weather?.location?.lon || -122.4194} />
    </Paper>
  );
}
