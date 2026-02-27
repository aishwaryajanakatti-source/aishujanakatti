import { useState, useEffect, useRef } from 'react';
import { fetchMovies, getImageUrl } from '../../services/tmdb';
import type { Movie } from '../../services/tmdb';
import './Row.css';

interface RowProps {
  title: string;
  fetchUrl: string;
  isLargeRow?: boolean;
}

function Row({ title, fetchUrl, isLargeRow = false }: RowProps) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadMovies = async () => {
      const data = await fetchMovies(fetchUrl);
      setMovies(data);
    };
    loadMovies();
  }, [fetchUrl]);

  const scrollLeft = () => {
    if (rowRef.current) {
      rowRef.current.scrollLeft -= window.innerWidth - 100;
    }
  };

  const scrollRight = () => {
    if (rowRef.current) {
      rowRef.current.scrollLeft += window.innerWidth - 100;
    }
  };

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__container">
        <button className="row__arrow row__arrowLeft" onClick={scrollLeft}>
          &#10094;
        </button>
        <div className="row__posters" ref={rowRef}>
          {movies.map((movie) => (
            <img
              key={movie.id}
              className={`row__poster ${isLargeRow && 'row__posterLarge'}`}
              src={
                movie.poster_path
                  ? getImageUrl(
                      isLargeRow ? movie.poster_path : movie.backdrop_path,
                      isLargeRow ? 'w342' : 'w300'
                    )
                  : 'https://via.placeholder.com/300x450?text=No+Image'
              }
              alt={movie.name || movie.title}
            />
          ))}
        </div>
        <button className="row__arrow row__arrowRight" onClick={scrollRight}>
          &#10095;
        </button>
      </div>
    </div>
  );
}

export default Row;
