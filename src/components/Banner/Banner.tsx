import { useState, useEffect } from 'react';
import { requests, fetchMovies, getImageUrl } from '../../services/tmdb';
import type { Movie } from '../../services/tmdb';
import './Banner.css';

function Banner() {
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    const loadMovie = async () => {
      const movies = await fetchMovies(requests.fetchNetflixOriginals);
      if (movies.length > 0) {
        setMovie(movies[Math.floor(Math.random() * movies.length)]);
      }
    };
    loadMovie();
  }, []);

  const truncate = (string: string, n: number) => {
    return string?.length > n ? string.substr(0, n - 1) + '...' : string;
  };

  return (
    <header
      className="banner"
      style={{
        backgroundSize: 'cover',
        backgroundImage: movie?.backdrop_path
          ? `url(${getImageUrl(movie.backdrop_path, 'original')})`
          : '',
        backgroundPosition: 'center center',
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        <div className="banner__buttons">
          <button className="banner__button banner__buttonPlay">Play</button>
          <button className="banner__button banner__buttonList">My List</button>
        </div>
        <h1 className="banner__description">
          {truncate(movie?.overview || '', 150)}
        </h1>
      </div>
      <div className="banner--fadeBottom" />
    </header>
  );
}

export default Banner;
