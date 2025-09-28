import { configureStore } from '@reduxjs/toolkit';
import { moviesApi } from '../hooks/api/useMoviesApi';
import favoritesReducer from './favoritesSlice';
import navigationReducer from './navigationSlice';

export const store = configureStore({
  reducer: {
    [moviesApi.reducerPath]: moviesApi.reducer,
    favorites: favoritesReducer,
    navigation: navigationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(moviesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
