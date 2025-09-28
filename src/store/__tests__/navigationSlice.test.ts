import navigationReducer, {
  setSearchTerm,
  setHomePage,
  goToHomePreviousPage,
  goToHomeNextPage,
  setFavoritesPage,
  goToFavoritesPreviousPage,
  goToFavoritesNextPage,
  resetHomeNavigation,
  resetFavoritesNavigation,
  selectSearchTerm,
  selectHomePage,
  selectFavoritesPage,
  NavigationState
} from '../navigationSlice';

describe('navigationSlice', () => {
  const initialState: NavigationState = {
    searchTerm: '',
    homePage: 1,
    favoritesPage: 1,
  };

  describe('reducers', () => {
    it('should return the initial state', () => {
      expect(navigationReducer(undefined, { type: 'unknown' })).toEqual(initialState);
    });

    describe('search actions', () => {
      it('should handle setSearchTerm', () => {
        const actual = navigationReducer(initialState, setSearchTerm('star wars'));
        
        expect(actual.searchTerm).toBe('star wars');
        expect(actual.homePage).toBe(1); // Should reset page when search changes
      });

      it('should reset home page when search term changes', () => {
        const stateWithPage = {
          ...initialState,
          searchTerm: 'old search',
          homePage: 3
        };
        
        const actual = navigationReducer(stateWithPage, setSearchTerm('new search'));
        
        expect(actual.searchTerm).toBe('new search');
        expect(actual.homePage).toBe(1);
      });

      it('should not reset page when search term is the same', () => {
        const stateWithPage = {
          ...initialState,
          searchTerm: 'same search',
          homePage: 3
        };
        
        const actual = navigationReducer(stateWithPage, setSearchTerm('same search'));
        
        expect(actual.searchTerm).toBe('same search');
        expect(actual.homePage).toBe(3); // Should not reset
      });
    });

    describe('home page actions', () => {
      it('should handle setHomePage', () => {
        const actual = navigationReducer(initialState, setHomePage(5));
        
        expect(actual.homePage).toBe(5);
      });

      it('should handle goToHomePreviousPage', () => {
        const stateWithPage = { ...initialState, homePage: 3 };
        const actual = navigationReducer(stateWithPage, goToHomePreviousPage());
        
        expect(actual.homePage).toBe(2);
      });

      it('should not go below page 1 for home', () => {
        const actual = navigationReducer(initialState, goToHomePreviousPage());
        
        expect(actual.homePage).toBe(1);
      });

      it('should handle goToHomeNextPage', () => {
        const actual = navigationReducer(initialState, goToHomeNextPage({ maxPages: 10 }));
        
        expect(actual.homePage).toBe(2);
      });

      it('should not exceed max pages for home', () => {
        const stateWithPage = { ...initialState, homePage: 5 };
        const actual = navigationReducer(stateWithPage, goToHomeNextPage({ maxPages: 5 }));
        
        expect(actual.homePage).toBe(5); // Should not increase
      });
    });

    describe('favorites page actions', () => {
      it('should handle setFavoritesPage', () => {
        const actual = navigationReducer(initialState, setFavoritesPage(3));
        
        expect(actual.favoritesPage).toBe(3);
      });

      it('should handle goToFavoritesPreviousPage', () => {
        const stateWithPage = { ...initialState, favoritesPage: 3 };
        const actual = navigationReducer(stateWithPage, goToFavoritesPreviousPage());
        
        expect(actual.favoritesPage).toBe(2);
      });

      it('should not go below page 1 for favorites', () => {
        const actual = navigationReducer(initialState, goToFavoritesPreviousPage());
        
        expect(actual.favoritesPage).toBe(1);
      });

      it('should handle goToFavoritesNextPage', () => {
        const actual = navigationReducer(initialState, goToFavoritesNextPage({ maxPages: 10 }));
        
        expect(actual.favoritesPage).toBe(2);
      });

      it('should not exceed max pages for favorites', () => {
        const stateWithPage = { ...initialState, favoritesPage: 5 };
        const actual = navigationReducer(stateWithPage, goToFavoritesNextPage({ maxPages: 5 }));
        
        expect(actual.favoritesPage).toBe(5); // Should not increase
      });
    });

    describe('reset actions', () => {
      it('should handle resetHomeNavigation', () => {
        const stateWithData = {
          searchTerm: 'test search',
          homePage: 5,
          favoritesPage: 3
        };
        
        const actual = navigationReducer(stateWithData, resetHomeNavigation());
        
        expect(actual.searchTerm).toBe('');
        expect(actual.homePage).toBe(1);
        expect(actual.favoritesPage).toBe(3); // Should not change
      });

      it('should handle resetFavoritesNavigation', () => {
        const stateWithData = {
          searchTerm: 'test search',
          homePage: 5,
          favoritesPage: 3
        };
        
        const actual = navigationReducer(stateWithData, resetFavoritesNavigation());
        
        expect(actual.searchTerm).toBe('test search'); // Should not change
        expect(actual.homePage).toBe(5); // Should not change
        expect(actual.favoritesPage).toBe(1);
      });
    });
  });

  describe('selectors', () => {
    const mockState = {
      navigation: {
        searchTerm: 'test search',
        homePage: 3,
        favoritesPage: 2
      }
    };

    it('should select search term', () => {
      const result = selectSearchTerm(mockState);
      expect(result).toBe('test search');
    });

    it('should select home page', () => {
      const result = selectHomePage(mockState);
      expect(result).toBe(3);
    });

    it('should select favorites page', () => {
      const result = selectFavoritesPage(mockState);
      expect(result).toBe(2);
    });
  });
});
