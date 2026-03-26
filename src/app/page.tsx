'use client';
import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../lib/hooks';
import { fetchWeather } from '../lib/features/weatherSlice';

import { Box, Container, AppBar, Toolbar, Typography, Button, Paper, Grid } from '@mui/material';
import CloudIcon from '@mui/icons-material/Cloud';
import PersonIcon from '@mui/icons-material/Person';

// ---------------------------------------------------------
// REFACTORED: Dynamic specialized dashboard components
// ---------------------------------------------------------
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import RadarWidget from '../components/RadarWidget';
import HourlyForecast from '../components/HourlyForecast';
import TenDayForecast from '../components/TenDayForecast';
import AqiWidget from '../components/AqiWidget';
import SunriseSunsetWidget from '../components/SunriseSunsetWidget';
import AllergiesWidget from '../components/AllergiesWidget';

export default function Home() {
  const dispatch = useAppDispatch();
  const { data: weather, error } = useAppSelector((state) => state.weather);

  useEffect(() => {
    dispatch(fetchWeather('San Francisco'));
  }, [dispatch]);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fa', pb: 8 }}>
      <AppBar position="static" elevation={1} sx={{ bgcolor: '#3b82f6' }}>
        <Toolbar>
          <CloudIcon sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', letterSpacing: 1 }}>
            BlueSkies
          </Typography>
          <Button 
            variant="contained" 
            sx={{ bgcolor: 'white', color: 'text.primary', '&:hover': { bgcolor: '#f1f5f9' }, textTransform: 'none', borderRadius: 2 }}
            startIcon={<PersonIcon />}
          >
            Login
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ pt: 4 }}>
        <SearchBar />

        {error && (
          <Paper sx={{ p: 2, mb: 4, bgcolor: '#fee2e2', color: '#b91c1c' }}>
            <Typography>{error}</Typography>
          </Paper>
        )}

        {/* --- WEATHER WIDGETS --- */}
        <CurrentWeather weather={weather} />
        
        <RadarWidget weather={weather} />
        
        <HourlyForecast weather={weather} />

        <Grid container spacing={4} sx={{ mb: 4, alignItems: 'stretch' }}>
          
          <Grid size={{ xs: 12, lg: 6 }}>
            <TenDayForecast weather={weather} />
          </Grid>
          
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, height: '100%' }}>
              <AqiWidget weather={weather} />
              <SunriseSunsetWidget weather={weather} />
            </Box>
          </Grid>

        </Grid>

        <AllergiesWidget weather={weather} />

      </Container>
    </Box>
  );
}
