import React from 'react';
import { Star } from 'lucide-react';

interface MovieRatingProps {
  vote_average?: number;
}

const MovieRating: React.FC<MovieRatingProps> = ({ vote_average }) => {
  if (!vote_average) {
    return <span>N/A</span>;
  }

  return (
    <span className="flex items-center">
      <Star className="w-4 h-4 -mt-0.5 mr-1" />
      <span className="font-bold">{vote_average.toFixed(1)}</span>
    </span>
  );
};

export default MovieRating;
