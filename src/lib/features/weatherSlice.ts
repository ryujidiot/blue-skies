import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

// Async thunk to fetch weather data from our Next.js API route
export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city: string, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/api/weather?city=${encodeURIComponent(city)}`);
      return response.data;
    } catch (error: any) {
      if (error.response && error.response.data.error) {
        return rejectWithValue(error.response.data.error);
      }
      return rejectWithValue('Failed to fetch weather data');
    }
  }
);

interface WeatherState {
  data: any | null;
  city: string;
  loading: boolean;
  error: string | null;
  unit: 'C' | 'F';
}

const initialState: WeatherState = {
  data: null,
  city: 'London',
  loading: false,
  error: null,
  unit: 'F',
};

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    setCity: (state, action: PayloadAction<string>) => {
      state.city = action.payload;
    },
    toggleUnit: (state) => {
      state.unit = state.unit === 'C' ? 'F' : 'C';
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setCity, toggleUnit, clearError } = weatherSlice.actions;
export default weatherSlice.reducer;
