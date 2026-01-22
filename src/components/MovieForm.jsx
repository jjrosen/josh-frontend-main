import { useState, useEffect } from "react";
import { moviesApi } from "../services/api";

function MovieForm({ movie, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    movie_url: "",
    poster: "",
    overview: "",
    actors: "",
    rating: "",
    user_rating: "",
    release_date: "",
    run_time: "",
    genres: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (movie) {
      setFormData({
        name: movie.name || "",
        movie_url: movie.movie_url || "",
        poster: movie.poster || "",
        overview: movie.overview || "",
        actors: movie.actors || "",
        rating: movie.rating || "",
        user_rating: movie.user_rating || "",
        release_date: movie.release_date || "",
        run_time: movie.run_time || "",
        genres: movie.genres ? movie.genres.map((g) => g.name).join(", ") : "",
      });
    }
  }, [movie]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const dataToSend = {
        ...formData,
        rating: formData.rating ? parseInt(formData.rating) : null,
        user_rating: formData.user_rating
          ? parseInt(formData.user_rating)
          : null,
      };

      if (movie) {
        await moviesApi.update(movie.id, dataToSend);
      } else {
        await moviesApi.create(dataToSend);
      }

      onSave();
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.errors?.join(", ") || "Failed to save movie",
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal show d-block" tabIndex="-1">
      <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content movie-form-modal">
          <div className="modal-header border-0">
            <h5 className="modal-title">
              {movie ? "Edit Movie" : "Add New Movie"}
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Movie Name *
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="poster" className="form-label">
                  Poster URL
                </label>
                <input
                  type="url"
                  className="form-control"
                  id="poster"
                  name="poster"
                  value={formData.poster}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="overview" className="form-label">
                  Overview
                </label>
                <textarea
                  className="form-control"
                  id="overview"
                  name="overview"
                  rows="3"
                  value={formData.overview}
                  onChange={handleChange}
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="release_date" className="form-label">
                    Release Date
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="release_date"
                    name="release_date"
                    placeholder="e.g., 2024-01-15"
                    value={formData.release_date}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="run_time" className="form-label">
                    Runtime
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="run_time"
                    name="run_time"
                    placeholder="e.g., 2h 30m"
                    value={formData.run_time}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="rating" className="form-label">
                    Rating (0-10)
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="rating"
                    name="rating"
                    min="0"
                    max="10"
                    value={formData.rating}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="user_rating" className="form-label">
                    User Rating (0-10)
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="user_rating"
                    name="user_rating"
                    min="0"
                    max="10"
                    value={formData.user_rating}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="actors" className="form-label">
                  Cast
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="actors"
                  name="actors"
                  placeholder="Comma-separated actor names"
                  value={formData.actors}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="genres" className="form-label">
                  Genres
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="genres"
                  name="genres"
                  placeholder="Comma-separated genres (e.g., Action, Drama, Sci-Fi)"
                  value={formData.genres}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="movie_url" className="form-label">
                  Movie URL
                </label>
                <input
                  type="url"
                  className="form-control"
                  id="movie_url"
                  name="movie_url"
                  value={formData.movie_url}
                  onChange={handleChange}
                />
              </div>

              <div className="d-flex gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onClose}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Saving..." : movie ? "Update Movie" : "Add Movie"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div onClick={onClose}></div>
    </div>
  );
}

export default MovieForm;
