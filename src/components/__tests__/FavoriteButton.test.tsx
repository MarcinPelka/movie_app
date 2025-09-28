import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import FavoriteButton from '../FavoriteButton';
import favoritesReducer from '../../store/favoritesSlice';
import navigationReducer from '../../store/navigationSlice';

// Mock movie data
const mockMovie = {
  id: 1,
  title: 'Test Movie',
  poster_path: '/test-poster.jpg',
  release_date: '2023-01-01',
  vote_average: 8.5
};

// Create test store helper
const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      favorites: favoritesReducer,
      navigation: navigationReducer,
    },
    preloadedState: {
      favorites: { movies: [] },
      navigation: { searchTerm: '', homePage: 1, favoritesPage: 1 },
      ...initialState
    }
  });
};

const renderWithProvider = (component: React.ReactElement, store = createTestStore()) => {
  return render(
    <Provider store={store}>
      {component}
    </Provider>
  );
};

describe('FavoriteButton', () => {
  it('renders "Add to favorites" button when movie is not favorited', () => {
    renderWithProvider(<FavoriteButton movie={mockMovie} />);
    
    const button = screen.getByTitle('Add to favorites');
    expect(button).toBeInTheDocument();
    
    // Should show outline heart (not filled)
    const svg = button.querySelector('svg');
    expect(svg).toHaveAttribute('fill', 'none');
  });

  it('renders "Remove from favorites" button when movie is favorited', () => {
    const storeWithFavorite = createTestStore({
      favorites: { movies: [mockMovie] }
    });
    
    renderWithProvider(<FavoriteButton movie={mockMovie} />, storeWithFavorite);
    
    const button = screen.getByTitle('Remove from favorites');
    expect(button).toBeInTheDocument();
    
    // Should show filled heart
    const svg = button.querySelector('svg');
    expect(svg).toHaveAttribute('fill', 'currentColor');
  });

  it('adds movie to favorites when clicked and not favorited', () => {
    const store = createTestStore();
    renderWithProvider(<FavoriteButton movie={mockMovie} />, store);
    
    const button = screen.getByTitle('Add to favorites');
    fireEvent.click(button);
    
    // Check if movie was added to store
    const state = store.getState();
    expect(state.favorites.movies).toHaveLength(1);
    expect(state.favorites.movies[0]).toEqual(mockMovie);
  });

  it('removes movie from favorites when clicked and favorited', () => {
    const storeWithFavorite = createTestStore({
      favorites: { movies: [mockMovie] }
    });
    
    renderWithProvider(<FavoriteButton movie={mockMovie} />, storeWithFavorite);
    
    const button = screen.getByTitle('Remove from favorites');
    fireEvent.click(button);
    
    // Check if movie was removed from store
    const state = storeWithFavorite.getState();
    expect(state.favorites.movies).toHaveLength(0);
  });

  it('calls onRemoveConfirmation in favorites mode when removing', () => {
    const mockOnRemoveConfirmation = jest.fn();
    const storeWithFavorite = createTestStore({
      favorites: { movies: [mockMovie] }
    });
    
    renderWithProvider(
      <FavoriteButton 
        movie={mockMovie} 
        mode="favorites"
        onRemoveConfirmation={mockOnRemoveConfirmation}
      />, 
      storeWithFavorite
    );
    
    const button = screen.getByTitle('Remove from favorites');
    fireEvent.click(button);
    
    expect(mockOnRemoveConfirmation).toHaveBeenCalledWith(mockMovie);
    
    // Should NOT remove from store directly (waits for confirmation)
    const state = storeWithFavorite.getState();
    expect(state.favorites.movies).toHaveLength(1);
  });

  it('toggles directly in search mode', () => {
    const store = createTestStore();
    renderWithProvider(
      <FavoriteButton movie={mockMovie} mode="search" />, 
      store
    );
    
    const button = screen.getByTitle('Add to favorites');
    fireEvent.click(button);
    
    // Should add directly to store
    const state = store.getState();
    expect(state.favorites.movies).toHaveLength(1);
  });

  it('applies custom className', () => {
    renderWithProvider(
      <FavoriteButton movie={mockMovie} className="custom-class" />
    );
    
    const button = screen.getByTitle('Add to favorites');
    expect(button).toHaveClass('custom-class');
  });

  it('stops event propagation when clicked', () => {
    const mockParentClick = jest.fn();
    
    renderWithProvider(
      <div onClick={mockParentClick}>
        <FavoriteButton movie={mockMovie} />
      </div>
    );
    
    const button = screen.getByTitle('Add to favorites');
    fireEvent.click(button);
    
    // Parent click should not be called due to stopPropagation
    expect(mockParentClick).not.toHaveBeenCalled();
  });

});
