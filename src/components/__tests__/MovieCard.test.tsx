import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import MovieCard from '../MovieCard';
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

describe('MovieCard', () => {
  const defaultProps = {
    id: mockMovie.id,
    title: mockMovie.title,
    poster_path: mockMovie.poster_path,
    release_date: mockMovie.release_date,
    vote_average: mockMovie.vote_average,
  };

  it('renders movie information correctly', () => {
    renderWithProvider(<MovieCard {...defaultProps} />);
    
    expect(screen.getByText('Test Movie')).toBeInTheDocument();
    expect(screen.getByText('2023')).toBeInTheDocument();
    expect(screen.getByAltText('Test Movie')).toBeInTheDocument();
  });

  it('renders poster image with correct src', () => {
    renderWithProvider(<MovieCard {...defaultProps} />);
    
    const image = screen.getByAltText('Test Movie') as HTMLImageElement;
    expect(image.src).toBe('https://image.tmdb.org/t/p/w500/test-poster.jpg');
  });

  it('renders placeholder when no poster', () => {
    renderWithProvider(<MovieCard {...defaultProps} poster_path={undefined} />);
    
    expect(screen.getByText('🎬')).toBeInTheDocument();
    expect(screen.getByText('No poster')).toBeInTheDocument();
  });

  it('calls onClick when card is clicked', () => {
    const mockOnClick = jest.fn();
    renderWithProvider(<MovieCard {...defaultProps} onClick={mockOnClick} />);
    
    const cardElement = screen.getByText('Test Movie').closest('div');
    fireEvent.click(cardElement!);
    expect(mockOnClick).toHaveBeenCalledWith(1);
  });

  it('shows "Add to favorites" button when movie is not favorited', () => {
    renderWithProvider(<MovieCard {...defaultProps} />);
    
    const favoriteButton = screen.getByTitle('Add to favorites');
    expect(favoriteButton).toBeInTheDocument();
  });

  it('shows "Remove from favorites" button when movie is favorited', () => {
    const storeWithFavorite = createTestStore({
      favorites: { movies: [mockMovie] }
    });
    
    renderWithProvider(<MovieCard {...defaultProps} />, storeWithFavorite);
    
    const favoriteButton = screen.getByTitle('Remove from favorites');
    expect(favoriteButton).toBeInTheDocument();
  });

  it('shows remove confirmation in favorites mode', () => {
    const mockOnRemoveConfirmation = jest.fn();
    const storeWithFavorite = createTestStore({
      favorites: { movies: [mockMovie] }
    });
    
    renderWithProvider(
      <MovieCard 
        {...defaultProps} 
        mode="favorites"
        onRemoveConfirmation={mockOnRemoveConfirmation}
      />, 
      storeWithFavorite
    );
    
    const favoriteButton = screen.getByTitle('Remove from favorites');
    fireEvent.click(favoriteButton);
    
    expect(mockOnRemoveConfirmation).toHaveBeenCalledWith(mockMovie);
  });

  it('renders movie rating', () => {
    renderWithProvider(<MovieCard {...defaultProps} />);
    
    // MovieRating component should render the vote average
    expect(screen.getByText('8.5')).toBeInTheDocument();
  });

  it('handles missing release date', () => {
    renderWithProvider(<MovieCard {...defaultProps} release_date={undefined} />);
    
    expect(screen.getByText('N/A')).toBeInTheDocument();
  });

  it('handles missing vote average', () => {
    renderWithProvider(<MovieCard {...defaultProps} vote_average={undefined} />);
    
    // Should still render without crashing
    expect(screen.getByText('Test Movie')).toBeInTheDocument();
  });


  it('favorite button is present when movie is favorited', () => {
    const storeWithFavorite = createTestStore({
      favorites: { movies: [mockMovie] }
    });
    
    renderWithProvider(<MovieCard {...defaultProps} />, storeWithFavorite);
    
    const favoriteButton = screen.getByTitle('Remove from favorites');
    expect(favoriteButton).toBeInTheDocument();
  });
});
