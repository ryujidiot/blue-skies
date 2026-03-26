'use client';
import React, { useState } from 'react';
import { Box, TextField, InputAdornment, Button } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useAppDispatch, useAppSelector } from '../lib/hooks';
import { fetchWeather } from '../lib/features/weatherSlice';

export default function SearchBar() {
  const [searchInput, setSearchInput] = useState('');
  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.weather.loading);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      dispatch(fetchWeather(searchInput));
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, mb: 4, maxWidth: 500 }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Enter location..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        disabled={loading}
        size="small"
        sx={{
          '& .MuiOutlinedInput-root': {
            bgcolor: 'white',
            borderRadius: 2,
          }
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LocationOnIcon color="action" />
            </InputAdornment>
          ),
        }}
      />
      <Button 
        type="submit" 
        variant="contained" 
        disabled={loading}
        sx={{ bgcolor: '#0f172a', '&:hover': { bgcolor: '#000' }, minWidth: 100, borderRadius: 2 }}
      >
        {loading ? '...' : 'Search'}
      </Button>
    </Box>
  );
}
