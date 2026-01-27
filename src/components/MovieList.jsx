import { useState, useEffect } from 'react';
import { moviesApi } from '../services/api';

function MovieList({ onSelectMovie, onEditMovie, onDeleteMovie, refreshTrigger }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMovies();
  }, [refreshTrigger]);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const response = await moviesApi.getAll();
      setMovies(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load movies');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await moviesApi.delete(id);
        setMovies(movies.filter(movie => movie.id !== id));
        if (onDeleteMovie) onDeleteMovie();
      } catch (err) {
        console.error('Failed to delete movie:', err);
        alert('Failed to delete movie');
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-light" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div className="movie-list">
      <div className="row g-4">
        {movies.map((movie) => (
          <div key={movie.id} className="col-6 col-md-4 col-lg-3 col-xl-2">
            <div className="movie-card">
              <div 
                className="movie-poster" 
                onClick={() => onSelectMovie(movie)}
                onKeyDown={(e) => e.key === 'Enter' && onSelectMovie(movie)}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${movie.name}`}
              >
                {movie.poster ? (
                  <img src={movie.poster} alt={movie.name} />
                ) : (
                  <div className="no-poster">
                    <i className="bi bi-film"></i>
                  </div>
                )}
                <div className="movie-overlay">
                  <h6 className="movie-title">{movie.name}</h6>
                  {movie.rating && (
                    <div className="movie-rating">
                      <i className="bi bi-star-fill"></i> {movie.rating}/10
                    </div>
                  )}
                </div>
              </div>
              <div className="movie-actions">
                <button
                  className="btn btn-sm btn-outline-light"
                  onClick={() => onEditMovie(movie)}
                >
                  <i className="bi bi-pencil"></i>
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => handleDelete(movie.id)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;
