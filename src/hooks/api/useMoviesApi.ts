import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { SearchMoviesResponse, MovieDetails } from '../../types/tmdb';

export const moviesApi = createApi({
  reducerPath: 'moviesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.themoviedb.org/3/',
    prepareHeaders: (headers) => {
      headers.set('Authorization', `Bearer ${process.env.REACT_APP_TMDB_READ_ACCESS_TOKEN}`);
      return headers;
    },
  }),
  refetchOnFocus: true, 
  refetchOnReconnect: true,
  endpoints: (builder) => ({
    searchMovies: builder.query<SearchMoviesResponse, { query: string; page: number }>({
      query: ({ query, page }) => `search/movie?query=${encodeURIComponent(query)}&page=${page}&api_key=${process.env.REACT_APP_TMDB_API_KEY}`,
      keepUnusedDataFor: 300, // Cache data for 5 minutes
    }),
    getMovieDetails: builder.query<MovieDetails, string>({
      query: (id) => `movie/${id}?api_key=${process.env.REACT_APP_TMDB_API_KEY}`,
      keepUnusedDataFor: 300,
    }),
  }),
});

export const { useSearchMoviesQuery, useGetMovieDetailsQuery } = moviesApi;
