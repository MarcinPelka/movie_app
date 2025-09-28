import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setFavoritesPage, selectFavoritesPage, goToFavoritesPreviousPage, goToFavoritesNextPage } from '../store/navigationSlice';
import { removeFavorite, selectFavorites, Movie } from '../store/favoritesSlice';
import { usePagination } from '../hooks/usePagination';
import MovieCard from '../components/MovieCard';
import ConfirmationModal from '../components/modals/ConfirmationModal';
import Pagination from '../components/Pagination';
import { scrollToTop } from '../utils/scrollToTop';

const Favorites = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  
  // Get state from Redux store
  const favorites = useAppSelector(selectFavorites);
  const currentPage = useAppSelector(selectFavoritesPage);
  const itemsPerPage = 10;

  // Get paginated favorites
  const { paginatedItems: paginatedFavorites, totalPages } = usePagination({
    items: favorites,
    currentPage,
    itemsPerPage
  });

  // Reset to page 1 if current page becomes invalid (after removing items)
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      dispatch(setFavoritesPage(1));
    }
  }, [currentPage, totalPages, dispatch]);

  // Modal state
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    movie: Movie | null;
  }>({
    isOpen: false,
    movie: null
  });

  const handleRemoveConfirmation = (movie: Movie) => {
    setModalState({
      isOpen: true,
      movie
    });
  };

  const handleConfirmRemove = () => {
    if (modalState.movie) {
      dispatch(removeFavorite(modalState.movie.id));
      setModalState({ isOpen: false, movie: null });
    }
  };

  const handleCancelRemove = () => {
    setModalState({ isOpen: false, movie: null });
  };

  const handleMovieClick = (id: number) => {
    navigate(`/movie/${id}`);
  };

  // Pagination handlers
  const handlePreviousPage = () => {
    dispatch(goToFavoritesPreviousPage());
    scrollToTop();
  };

  const handleNextPage = () => {
    dispatch(goToFavoritesNextPage({ maxPages: totalPages }));
    scrollToTop();
  };

  return (
    <div className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            My Favorites
          </h1>
          <p className="text-lg text-gray-600">
            {favorites.length === 0
              ? "You haven't added any movies to your favorites yet."
              : `You have ${favorites.length} favorite ${favorites.length === 1 ? 'movie' : 'movies'}${totalPages > 1 ? ` (${totalPages} pages)` : ''}.`
            }
          </p>
        </div>

        {favorites.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-8">
              {paginatedFavorites.map((movie) => (
                <MovieCard
                  key={movie.id}
                  id={movie.id}
                  title={movie.title}
                  poster_path={movie.poster_path}
                  release_date={movie.release_date}
                  vote_average={movie.vote_average}
                  onClick={handleMovieClick}
                  mode="favorites"
                  onRemoveConfirmation={handleRemoveConfirmation}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPreviousPage={handlePreviousPage}
                onNextPage={handleNextPage}
                className="mt-8"
              />
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎬</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No favorites yet
            </h3>
            <p className="text-gray-500 mb-4">
              Start exploring movies and add them to your favorites!
            </p>
            <a
              href="/"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
            >
              Browse Movies
            </a>
          </div>
        )}

        <ConfirmationModal
          isOpen={modalState.isOpen}
          onConfirm={handleConfirmRemove}
          onCancel={handleCancelRemove}
          title="Remove from Favorites"
          message={`Are you sure you want to remove "${modalState.movie?.title}" from your favorites?`}
          confirmText="Remove"
          cancelText="Keep"
        />
      </div>
    </div>
  );
};

export default Favorites;