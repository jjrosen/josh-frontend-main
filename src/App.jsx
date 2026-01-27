import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MovieList from './components/MovieList';
import MovieDetail from './components/MovieDetail';
import MovieForm from './components/MovieForm';
import GenreManager from './components/GenreManager';
import './App.css';

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [editingMovie, setEditingMovie] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSelectMovie = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseDetail = () => {
    setSelectedMovie(null);
  };

  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    setShowForm(true);
  };

  const handleAddMovie = () => {
    setEditingMovie(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingMovie(null);
  };

  const handleSaveMovie = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <Router>
      <div className="app">
        <nav className="navbar navbar-dark navbar-expand-lg">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">
              <i className="bi bi-film"></i> YG Movies
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    <i className="bi bi-house"></i> Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/genres">
                    <i className="bi bi-tags"></i> Genres
                  </Link>
                </li>
              </ul>
              <button className="btn btn-primary" onClick={handleAddMovie}>
                <i className="bi bi-plus-circle"></i> Add Movie
              </button>
            </div>
          </div>
        </nav>

        <div className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <div className="container-fluid">
                  <h2 className="page-title">Popular Movies</h2>
                  <MovieList
                    onSelectMovie={handleSelectMovie}
                    onEditMovie={handleEditMovie}
                    onDeleteMovie={handleSaveMovie}
                    refreshTrigger={refreshKey}
                  />
                </div>
              }
            />
            <Route
              path="/genres"
              element={
                <div className="container">
                  <h2 className="page-title">Manage Genres</h2>
                  <GenreManager />
                </div>
              }
            />
          </Routes>
        </div>

        {selectedMovie && (
          <MovieDetail movie={selectedMovie} onClose={handleCloseDetail} />
        )}

        {showForm && (
          <MovieForm
            movie={editingMovie}
            onClose={handleCloseForm}
            onSave={handleSaveMovie}
          />
        )}
      </div>
    </Router>
  );
}

export default App;
