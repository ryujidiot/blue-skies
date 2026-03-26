'use client';
import React from 'react';
import { Card, CardContent, Typography, Box, Grid } from '@mui/material';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import AirIcon from '@mui/icons-material/Air';
import LightModeIcon from '@mui/icons-material/LightMode';
import CloudIcon from '@mui/icons-material/Cloud';
import WeatherIcon from './WeatherIcon';

export default function CurrentWeather({ weather }: { weather: any }) {
  return (
    <Card sx={{ 
      mb: 4, 
      borderRadius: 4, 
      bgcolor: '#3b82f6', 
      color: 'white',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      position: 'relative'
    }}>
      <CardContent sx={{ p: { xs: 3, md: 5 }, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ zIndex: 2 }}>
          <Typography variant="subtitle1" sx={{ opacity: 0.9, mb: 2, fontWeight: 500 }}>
            Current Weather - {weather?.location?.name || 'Loading...'}, {weather?.location?.region || ''}
          </Typography>
          
          <Box display="flex" alignItems="center" gap={3} mb={1}>
            <Typography variant="h1" sx={{ fontWeight: 300, fontSize: { xs: '5rem', md: '7rem' } }}>
              {weather ? Math.round(weather.current.temp_f) : '--'}°
            </Typography>
          </Box>
          
          <Typography variant="h5" sx={{ opacity: 0.9, mb: 4 }}>
            {weather?.current?.condition?.text || '--'}
          </Typography>

          <Grid container spacing={4} sx={{ maxWidth: 450 }}>
            <Grid size={{ xs: 6 }}>
              <Box display="flex" alignItems="center" gap={1.5}>
                <WbSunnyIcon sx={{ opacity: 0.8 }} />
                <Box>
                  <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>High / Low</Typography>
                  <Typography variant="h6">
                    {weather?.forecast?.forecastday[0] ? Math.round(weather.forecast.forecastday[0].day.maxtemp_f) : '--'}° / {weather?.forecast?.forecastday[0] ? Math.round(weather.forecast.forecastday[0].day.mintemp_f) : '--'}°
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Box display="flex" alignItems="center" gap={1.5}>
                <AirIcon sx={{ opacity: 0.8 }} />
                <Box>
                  <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>Wind</Typography>
                  <Typography variant="h6">{weather ? weather.current.wind_mph : '--'} mph</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Box display="flex" alignItems="center" gap={1.5}>
                <WaterDropIcon sx={{ opacity: 0.8 }} />
                <Box>
                  <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>Humidity</Typography>
                  <Typography variant="h6">{weather ? weather.current.humidity : '--'}%</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Box display="flex" alignItems="center" gap={1.5}>
                <LightModeIcon sx={{ opacity: 0.8 }} />
                <Box>
                  <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>UV Index</Typography>
                  <Typography variant="h6">{weather ? weather.current.uv : '--'}</Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
        
        <Box sx={{ display: { xs: 'none', md: 'block' }, pr: 5, zIndex: 2 }}>
          {weather?.current?.condition?.text ? (
             <WeatherIcon 
                conditionText={weather.current.condition.text} 
                isDay={weather.current.is_day} 
                width={160} 
                height={160} 
                sx={{ filter: 'drop-shadow(0px 10px 10px rgba(0,0,0,0.2))' }} 
             />
          ) : (
             <CloudIcon sx={{ fontSize: 180, opacity: 0.9, filter: 'drop-shadow(0px 10px 10px rgba(0,0,0,0.1))' }} />
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
