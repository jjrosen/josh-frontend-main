function MovieDetail({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="modal show d-block" tabIndex="-1">
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content movie-form-modal">
          <div className="modal-header border-0">
            <h5 className="modal-title">{movie.name}</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            <div className="row">
              <div className="col-md-4">
                {movie.poster ? (
                  <img
                    src={movie.poster}
                    alt={movie.name}
                    className="img-fluid rounded"
                  />
                ) : (
                  <div className="no-poster-large">
                    <i className="bi bi-film"></i>
                  </div>
                )}
              </div>
              <button
                className="btn btn-primary mt-3 w-100"
                onClick={() => setShowWatch(true)}
              >
                <i className="bi bi-play-fill"></i> Watch Movie
              </button>
              <div className="col-md-8">
                <div className="movie-info">
                  {movie.release_date && (
                    <p className="movie-meta">
                      <i className="bi bi-calendar3"></i> {movie.release_date}
                    </p>
                  )}
                  {movie.run_time && (
                    <p className="movie-meta">
                      <i className="bi bi-clock"></i> {movie.run_time}
                    </p>
                  )}
                  {movie.rating && (
                    <p className="movie-meta">
                      <i className="bi bi-star-fill text-warning"></i> Rating:{" "}
                      {movie.rating}/10
                    </p>
                  )}
                  {movie.user_rating && (
                    <p className="movie-meta">
                      <i className="bi bi-people-fill"></i> User Rating:{" "}
                      {movie.user_rating}/10
                    </p>
                  )}
                  {movie.genres && movie.genres.length > 0 && (
                    <div className="mb-3">
                      <strong>Genres:</strong>{" "}
                      {movie.genres.map((genre, index) => (
                        <span key={index} className="badge bg-secondary me-1">
                          {genre.name}
                        </span>
                      ))}
                    </div>
                  )}
                  {movie.overview && (
                    <div className="mb-3">
                      <strong>Overview:</strong>
                      <p className="mt-2">{movie.overview}</p>
                    </div>
                  )}
                  {movie.actors && (
                    <div className="mb-3">
                      <strong>Cast:</strong>
                      <p className="mt-2">{movie.actors}</p>
                    </div>
                  )}
                  {movie.movie_url && (
                    <div className="mb-3">
                      <a
                        href={movie.movie_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        <i className="bi bi-play-fill"></i> Watch Now
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div onClick={onClose}></div>
    </div>
  );
}

export default MovieDetail;
