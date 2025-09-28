import React from 'react';
import MovieRating from './MovieRating';
import FavoriteButton from './FavoriteButton';
import { Movie } from '../store/favoritesSlice';
import { useAppSelector } from '../store/hooks';
import { selectFavorites } from '../store/favoritesSlice';

interface MovieCardProps {
  id: number;
  title: string;
  poster_path?: string | null;
  release_date?: string | null;
  vote_average?: number | null;
  onClick?: (id: number) => void;
  mode?: 'search' | 'favorites';
  onRemoveConfirmation?: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({
  id,
  title,
  poster_path,
  release_date,
  vote_average,
  onClick,
  mode = 'search',
  onRemoveConfirmation
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick(id);
    }
  };

  // Create movie object for favorites
  const movie: Movie = {
    id,
    title,
    poster_path: poster_path ?? undefined,
    release_date: release_date ?? undefined,
    vote_average: vote_average ?? undefined
  };

  // Check if movie is favorited to control button visibility
  const favorites = useAppSelector(selectFavorites);
  const isMovieFavorite = favorites.some(fav => fav.id === id);

  return (
    <div 
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer flex-col bg-gray-200 flex items-center justify-between"
      onClick={handleClick}
    >
      <div className='w-full'>
        <div className={`${!poster_path ? 'aspect-[3/4] sm:aspect-[2/3]' : 'aspect-[2/3]'} flex items-center justify-center relative group`}>
          {poster_path ? (
            <img
              src={`https://image.tmdb.org/t/p/w500${poster_path}`}
              alt={title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-gray-500 text-center p-4">
              <span className="text-4xl">🎬</span>
              <p className="text-sm mt-2">No poster</p>
            </div>
          )}
          
          <FavoriteButton 
            movie={movie}
            mode={mode}
            onRemoveConfirmation={onRemoveConfirmation}
            className={`
              absolute top-2 right-2 bg-white/80 backdrop-blur-sm hover:bg-white/90 
              transition-opacity duration-200
              ${mode === 'favorites' || isMovieFavorite 
                ? 'opacity-100' 
                : 'opacity-100 sm:opacity-0 sm:group-hover:opacity-100'
              }
            `}
          />
        </div>
        <h3 className="px-4 font-semibold text-gray-900 text-sm mt-4">
          {title}
        </h3>
      </div>

      <div className="w-full flex justify-between items-center text-xs text-gray-600 p-4">
            <span>{release_date ? new Date(release_date).getFullYear() : 'N/A'}</span>
            <MovieRating vote_average={vote_average ?? undefined} />
          </div>
    </div>
  );
};

export default MovieCard;
