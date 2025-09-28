import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface NavigationState {
  searchTerm: string;
  homePage: number;
  favoritesPage: number;
}

const initialState: NavigationState = {
  searchTerm: '',
  homePage: 1,
  favoritesPage: 1,
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      if (action.payload !== state.searchTerm) {
        state.homePage = 1;
      }
      state.searchTerm = action.payload;
    },
    setHomePage: (state, action: PayloadAction<number>) => {
      state.homePage = action.payload;
    },
    goToHomePreviousPage: (state) => {
      if (state.homePage > 1) {
        state.homePage -= 1;
      }
    },
    goToHomeNextPage: (state, action: PayloadAction<{ maxPages: number }>) => {
      if (state.homePage < action.payload.maxPages) {
        state.homePage += 1;
      }
    },
    
    setFavoritesPage: (state, action: PayloadAction<number>) => {
      state.favoritesPage = action.payload;
    },
    goToFavoritesPreviousPage: (state) => {
      if (state.favoritesPage > 1) {
        state.favoritesPage -= 1;
      }
    },
    goToFavoritesNextPage: (state, action: PayloadAction<{ maxPages: number }>) => {
      if (state.favoritesPage < action.payload.maxPages) {
        state.favoritesPage += 1;
      }
    },
    
    resetHomeNavigation: (state) => {
      state.searchTerm = '';
      state.homePage = 1;
    },
    resetFavoritesNavigation: (state) => {
      state.favoritesPage = 1;
    },
  },
});

export const {
  setSearchTerm,
  setHomePage,
  goToHomePreviousPage,
  goToHomeNextPage,
  setFavoritesPage,
  goToFavoritesPreviousPage,
  goToFavoritesNextPage,
  resetHomeNavigation,
  resetFavoritesNavigation,
} = navigationSlice.actions;

// Selectors
export const selectSearchTerm = (state: { navigation: NavigationState }) => state.navigation.searchTerm;
export const selectHomePage = (state: { navigation: NavigationState }) => state.navigation.homePage;
export const selectFavoritesPage = (state: { navigation: NavigationState }) => state.navigation.favoritesPage;

export default navigationSlice.reducer;
