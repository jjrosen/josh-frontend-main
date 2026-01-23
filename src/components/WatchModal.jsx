function WatchModal({ movie, onClose }) {
  // Convert YouTube URLs to embed format
  const getEmbedUrl = (url) => {
    if (!url) return null;

    // Handle youtube.com/watch?v=VIDEO_ID format
    const watchMatch = url.match(/(?:youtube\.com\/watch\?v=|youtube\.com\/watch\?.*&v=)([^&]+)/);
    if (watchMatch) {
      return `https://www.youtube.com/embed/${watchMatch[1]}`;
    }

    // Handle youtu.be/VIDEO_ID format
    const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
    if (shortMatch) {
      return `https://www.youtube.com/embed/${shortMatch[1]}`;
    }

    // Handle youtube.com/embed/VIDEO_ID format (already embedded)
    if (url.includes('youtube.com/embed/')) {
      return url;
    }

    // Return original URL for non-YouTube videos
    return url;
  };

  const embedUrl = getEmbedUrl(movie.movie_url);

  return (
    <>
      <div className="modal-backdrop show" style={{ zIndex: 1055 }} onClick={onClose}></div>
      <div className="modal show d-block" tabIndex="-1" style={{ zIndex: 1060 }}>
        <div
          className="modal-dialog modal-xl modal-dialog-centered"
        >
          <div className="modal-content movie-form-modal">
            <div className="modal-header border-0">
              <h5 className="modal-title">
                <i className="bi bi-play-fill"></i> Watching {movie.name}
              </h5>
              <button className="btn-close btn-close-white" onClick={onClose} />
            </div>

            <div className="modal-body p-0">
              {embedUrl ? (
                <div className="ratio ratio-16x9">
                  <iframe
                    src={embedUrl}
                    title={movie.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="text-center py-5">
                  <p className="text-muted">No video URL available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default WatchModal;
