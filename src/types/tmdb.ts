// Minimal TMDb types used by the app (not a full schema)

export interface TMDbGenre {
  id: number;
  name: string;
}

export interface TMDbProductionCompany {
  id: number;
  name: string;
  origin_country?: string;
  logo_path?: string | null;
}

export interface TMDbProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface TMDbSpokenLanguage {
  iso_639_1: string;
  english_name: string;
  name: string;
}

export interface MovieSummary {
  id: number;
  title: string;
  poster_path?: string | null;
  release_date?: string | null;
  vote_average?: number | null;
}

export interface SearchMoviesResponse {
  page: number;
  results: MovieSummary[];
  total_pages: number;
  total_results: number;
}

export interface MovieDetails {
  id: number;
  title: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string | null;
  vote_average?: number | null;
  runtime?: number | null;
  tagline?: string | null;
  overview?: string | null;
  budget?: number | null;
  revenue?: number | null;
  genres?: TMDbGenre[];
  production_companies?: TMDbProductionCompany[];
  production_countries?: TMDbProductionCountry[];
  spoken_languages?: TMDbSpokenLanguage[];
}


