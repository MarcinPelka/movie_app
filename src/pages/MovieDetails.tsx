import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetMovieDetailsQuery } from '../hooks/api/useMoviesApi';
import { useHandleError } from '../hooks/useHandleError';
import Loader from '../components/utils/Loader';
import BaseButton from '../components/base/BaseButton';
import MovieRating from '../components/MovieRating';
import FavoriteButton from '../components/FavoriteButton';
import { ChevronLeft, Calendar, Clock } from 'lucide-react';

const MovieDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: movie, error, isFetching } = useGetMovieDetailsQuery(id!);
  
  // Handle errors
  useHandleError(error);

  const handleBack = () => {
    navigate(-1);
  };

  if (isFetching) {
    return (
      <div className="py-8 px-4">
        <Loader isLoading={true} message="Loading movie details..." size="lg" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="py-8 px-4 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Movie not found</h1>
        <BaseButton variant="primary" onClick={handleBack}>
          <ChevronLeft className="w-4 h-4" />
          <span>Go back</span>
        </BaseButton>
      </div>
    );
  }

  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
  const runtime = movie.runtime ? `${movie.runtime} min` : 'N/A';
  const genres = movie.genres?.map((g) => g.name).join(', ') || 'N/A';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6 text-left">
          <BaseButton variant="primary" onClick={handleBack}>
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </BaseButton>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <div className="sticky top-8">
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={movie.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-lg shadow-lg"
                />
              ) : (
                <div className="w-full aspect-[2/3] bg-gray-200 rounded-lg shadow-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <div className="text-6xl mb-2">🎬</div>
                    <p>No poster</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    {movie.title}
                  </h1>
                  {movie.tagline && (
                    <p className="text-lg text-gray-600 italic mb-4">
                      "{movie.tagline}"
                    </p>
                  )}
                </div>
                <FavoriteButton
                  movie={{
                    id: movie.id,
                    title: movie.title,
                    poster_path: movie.poster_path ?? undefined,
                    release_date: movie.release_date ?? undefined,
                    vote_average: movie.vote_average ?? undefined,
                  }}
                  mode="search"
                />
              </div>
              <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> {releaseYear}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" /> {runtime}
                </span>
                <MovieRating vote_average={movie.vote_average ?? undefined} />
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Genres</h3>
                <p className="text-gray-700">{genres}</p>
              </div>
            </div>
            {movie.overview && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Overview</h3>
                <p className="text-gray-700 leading-relaxed">{movie.overview}</p>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {Boolean(movie.budget) && Number(movie.budget) > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Budget</h4>
                  <p className="text-gray-700">
                    ${Number(movie.budget).toLocaleString()}
                  </p>
                </div>
              )}

              {Boolean(movie.revenue) && Number(movie.revenue) > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Revenue</h4>
                  <p className="text-gray-700">
                    ${Number(movie.revenue).toLocaleString()}
                  </p>
                </div>
              )}

              {movie.production_companies && movie.production_companies.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Production</h4>
                  <p className="text-gray-700">
                    {movie.production_companies.map((c) => c.name).join(', ')}
                  </p>
                </div>
              )}

              {movie.production_countries && movie.production_countries.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Countries</h4>
                  <p className="text-gray-700">
                    {movie.production_countries.map((c) => c.name).join(', ')}
                  </p>
                </div>
              )}

              {movie.spoken_languages && movie.spoken_languages.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Languages</h4>
                  <p className="text-gray-700">
                    {movie.spoken_languages.map((l) => l.english_name).join(', ')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;