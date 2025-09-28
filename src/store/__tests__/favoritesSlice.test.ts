import favoritesReducer, {
  addFavorite,
  removeFavorite,
  toggleFavorite,
  selectFavorites,
  selectFavoritesCount,
  Movie,
  FavoritesState
} from '../favoritesSlice';

// Mock movie data
const mockMovie: Movie = {
  id: 1,
  title: 'Test Movie',
  poster_path: '/test-poster.jpg',
  release_date: '2023-01-01',
  vote_average: 8.5
};

const mockMovie2: Movie = {
  id: 2,
  title: 'Another Movie',
  poster_path: '/another-poster.jpg',
  release_date: '2023-02-01',
  vote_average: 7.2
};

describe('favoritesSlice', () => {
  const initialState: FavoritesState = {
    movies: []
  };

  describe('reducers', () => {
    it('should return the initial state', () => {
      const result = favoritesReducer(undefined, { type: 'unknown' });
      expect(result.movies).toEqual([]);
    });

    it('should handle addFavorite', () => {
      const actual = favoritesReducer(initialState, addFavorite(mockMovie));
      
      expect(actual.movies).toHaveLength(1);
      expect(actual.movies[0]).toEqual(mockMovie);
    });

    it('should not add duplicate favorites', () => {
      const stateWithMovie = {
        movies: [mockMovie]
      };
      
      const actual = favoritesReducer(stateWithMovie, addFavorite(mockMovie));
      
      expect(actual.movies).toHaveLength(1);
      expect(actual.movies[0]).toEqual(mockMovie);
    });

    it('should handle removeFavorite', () => {
      const stateWithMovies = {
        movies: [mockMovie, mockMovie2]
      };
      
      const actual = favoritesReducer(stateWithMovies, removeFavorite(1));
      
      expect(actual.movies).toHaveLength(1);
      expect(actual.movies[0]).toEqual(mockMovie2);
    });

    it('should handle removeFavorite for non-existent movie', () => {
      const stateWithMovie = {
        movies: [mockMovie]
      };
      
      const actual = favoritesReducer(stateWithMovie, removeFavorite(999));
      
      expect(actual.movies).toHaveLength(1);
      expect(actual.movies[0]).toEqual(mockMovie);
    });

    it('should handle toggleFavorite - add movie', () => {
      const actual = favoritesReducer(initialState, toggleFavorite(mockMovie));
      
      expect(actual.movies).toHaveLength(1);
      expect(actual.movies[0]).toEqual(mockMovie);
    });

    it('should handle toggleFavorite - remove movie', () => {
      const stateWithMovie = {
        movies: [mockMovie]
      };
      
      const actual = favoritesReducer(stateWithMovie, toggleFavorite(mockMovie));
      
      expect(actual.movies).toHaveLength(0);
    });
  });

  describe('selectors', () => {
    const mockState = {
      favorites: {
        movies: [mockMovie, mockMovie2]
      }
    };

    it('should select favorites', () => {
      const result = selectFavorites(mockState);
      expect(result).toEqual([mockMovie, mockMovie2]);
    });

    it('should select favorites count', () => {
      const result = selectFavoritesCount(mockState);
      expect(result).toBe(2);
    });

    it('should return 0 for empty favorites', () => {
      const emptyState = {
        favorites: {
          movies: []
        }
      };
      
      const result = selectFavoritesCount(emptyState);
      expect(result).toBe(0);
    });
  });
});
