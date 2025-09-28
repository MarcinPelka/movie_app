import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Movie {
  id: number;
  title: string;
  poster_path?: string;
  release_date?: string;
  vote_average?: number;
}

export interface FavoritesState {
  movies: Movie[];
}

const initialState: FavoritesState = {
  movies: [],
};

const loadFromLocalStorage = (): FavoritesState => {
  try {
    const saved = localStorage.getItem('favorites');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Failed to load favorites from localStorage:', error);
  }
  return initialState;
};

const saveToLocalStorage = (state: FavoritesState) => {
  try {
    localStorage.setItem('favorites', JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save favorites to localStorage:', error);
  }
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: loadFromLocalStorage(),
  reducers: {
    addFavorite: (state, action: PayloadAction<Movie>) => {
      const movie = action.payload;
      if (!state.movies.find(m => m.id === movie.id)) {
        state.movies.push(movie);
        saveToLocalStorage(state);
      }
    },
    removeFavorite: (state, action: PayloadAction<number>) => {
      const movieId = action.payload;
      state.movies = state.movies.filter(m => m.id !== movieId);
      saveToLocalStorage(state);
    },
    toggleFavorite: (state, action: PayloadAction<Movie>) => {
      const movie = action.payload;
      const existingIndex = state.movies.findIndex(m => m.id === movie.id);

      if (existingIndex >= 0) {
        state.movies.splice(existingIndex, 1);
      } else {
        state.movies.push(movie);
      }
      saveToLocalStorage(state);
    },
    clearFavorites: (state) => {
      state.movies = [];
      saveToLocalStorage(state);
    }
  }
});

export const { addFavorite, removeFavorite, toggleFavorite, clearFavorites } = favoritesSlice.actions;

// Selectors
export const selectFavorites = (state: { favorites: FavoritesState }) => state.favorites.movies;
export const selectFavoritesCount = (state: { favorites: FavoritesState }) => state.favorites.movies.length;
export const selectIsFavorite = (movieId: number) => (state: { favorites: FavoritesState }) => 
  state.favorites.movies.some(movie => movie.id === movieId);

export default favoritesSlice.reducer;
