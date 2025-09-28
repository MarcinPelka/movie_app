import React from 'react';
import { Heart } from 'lucide-react';
import { Movie } from '../store/favoritesSlice';
import BaseButton from './base/BaseButton';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleFavorite, selectFavorites } from '../store/favoritesSlice';

interface FavoriteButtonProps {
  movie: Movie;
  className?: string;
  mode?: 'search' | 'favorites';
  onRemoveConfirmation?: (movie: Movie) => void;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ 
  movie, 
  className = '', 
  mode = 'search',
  onRemoveConfirmation 
}) => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavorites);
  const isMovieFavorite = favorites.some(fav => fav.id === movie.id);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    
    // In favorites mode, removing requires confirmation
    if (mode === 'favorites' && isMovieFavorite && onRemoveConfirmation) {
      onRemoveConfirmation(movie);
    } else {
      // In search mode or adding to favorites - direct toggle
      dispatch(toggleFavorite(movie));
    }
  };

  return (
    <BaseButton
      onClick={handleToggle}
      className={`
        p-2 rounded-full hover:scale-110
        ${isMovieFavorite 
          ? 'text-red-500 hover:text-red-600' 
          : 'text-gray-400 hover:text-red-500'
        }
        ${className}
      `}
      title={isMovieFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      {isMovieFavorite ? (
        <Heart className="w-6 h-6 text-red-500" fill="currentColor" />
      ) : (
        <Heart className="w-6 h-6 text-gray-400 group-hover:text-red-500" />
      )}
    </BaseButton>
  );
};

export default FavoriteButton;
