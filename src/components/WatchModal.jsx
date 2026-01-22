function WatchModal({ movie, onClose }) {
  return (
    <div className="modal show d-block" tabIndex="-1" onClick={onClose}>
      <div
        className="modal-dialog modal-xl modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content movie-form-modal">
          <div className="modal-header border-0">
            <h5 className="modal-title">
              <i className="bi bi-play-fill"></i> Watching {movie.name}
            </h5>
            <button className="btn-close btn-close-white" onClick={onClose} />
          </div>

          <div className="modal-body p-0">
            <iframe
              src={movie.movie_url}
              title={movie.name}
              width="100%"
              height="500"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}
