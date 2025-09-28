import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { debounce } from 'lodash';
import { useSearchMoviesQuery } from '../hooks/api/useMoviesApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setSearchTerm, selectSearchTerm, selectHomePage, goToHomePreviousPage, goToHomeNextPage } from '../store/navigationSlice';
import Loader from '../components/utils/Loader';
import BaseInput from '../components/base/BaseInput';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';
import { useHandleError } from '../hooks/useHandleError';
import { scrollToTop } from '../utils/scrollToTop';

const HomePage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  
  // Get state from Redux store
  const searchTerm = useAppSelector(selectSearchTerm);
  const currentPage = useAppSelector(selectHomePage);
  
  // Local input state (for typing without immediate API calls)
  const [inputValue, setInputValue] = useState(searchTerm);

  // Sync input with Redux state
  useEffect(() => {
    setInputValue(searchTerm);
  }, [searchTerm]);

  // Debounced search function
  const debouncedSearch = useMemo(
    () => debounce((value: string) => {
      dispatch(setSearchTerm(value.trim()));
    }, 300),
    [dispatch]
  );

  // Trigger debounced search when input changes
  useEffect(() => {
    debouncedSearch(inputValue);
  }, [inputValue, debouncedSearch]);

  // Input handlers
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleClear = () => {
    setInputValue('');
    dispatch(setSearchTerm(''));
  };

  // Pagination handlers
  const handlePreviousPage = () => {
    dispatch(goToHomePreviousPage());
    scrollToTop();
  };

  const handleNextPage = () => {
    if (movies) {
      dispatch(goToHomeNextPage({ maxPages: movies.total_pages }));
      scrollToTop();
    }
  };

  // API call
  const { data: movies, error, isFetching } = useSearchMoviesQuery({ 
    query: searchTerm, 
    page: currentPage 
  }, {
    skip: searchTerm.trim() === '',
  });

  // Handle errors
  useHandleError(error);

  // Navigation handler
  const handleMovieClick = (id: number) => {
    navigate(`/movie/${id}`);
  };

  return (
    <div className="hero py-8 px-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Discover Movies
        </h1>
        <p className="text-lg text-gray-600">
          Search for your favorite movies and add them to your collection
        </p>
      </div>
      <div className="w-full max-w-md mx-auto">
        <form onSubmit={(e) => e.preventDefault()}>
          <BaseInput
            type="text"
            placeholder="Search for a movie..."
            value={inputValue}
            onChange={handleInputChange}
            onClear={handleClear}
            showClearButton={true}
            id="movie-search"
            name="movieSearch"
          />
        </form>
      </div>
      <Loader
        isLoading={isFetching}
        message="Loading movies..."
        size="lg"
      />
             {!isFetching && searchTerm && movies && movies.results.length > 0 ? (
               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-8">
                 {movies.results.map((movie) => (
                   <MovieCard
                     key={movie.id}
                     id={movie.id}
                     title={movie.title}
                     poster_path={movie.poster_path}
                     release_date={movie.release_date}
                     vote_average={movie.vote_average}
                     onClick={handleMovieClick}
                   />
                 ))}
               </div>
             ) : (
        !isFetching && searchTerm && <p className="text-center text-gray-500 mt-8">No results found.</p>
      )}
      {searchTerm && !isFetching && movies && movies.results.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={movies.total_pages}
          onPreviousPage={handlePreviousPage}
          onNextPage={handleNextPage}
          className="mt-8"
        />
      )}
    </div>
  );
};

export default HomePage;