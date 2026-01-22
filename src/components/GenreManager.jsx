import { useState, useEffect } from 'react';
import { genresApi } from '../services/api';

function GenreManager() {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newGenreName, setNewGenreName] = useState('');
  const [editingGenre, setEditingGenre] = useState(null);
  const [editName, setEditName] = useState('');

  useEffect(() => {
    loadGenres();
  }, []);

  const loadGenres = async () => {
    try {
      setLoading(true);
      const response = await genresApi.getAll();
      setGenres(response.data);
    } catch (err) {
      console.error('Failed to load genres:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddGenre = async (e) => {
    e.preventDefault();
    if (!newGenreName.trim()) return;

    try {
      await genresApi.create({ name: newGenreName });
      setNewGenreName('');
      loadGenres();
    } catch (err) {
      console.error('Failed to add genre:', err);
      alert('Failed to add genre');
    }
  };

  const handleDeleteGenre = async (id) => {
    if (window.confirm('Are you sure you want to delete this genre?')) {
      try {
        await genresApi.delete(id);
        setGenres(genres.filter(genre => genre.id !== id));
      } catch (err) {
        console.error('Failed to delete genre:', err);
        alert('Failed to delete genre');
      }
    }
  };

  const startEdit = (genre) => {
    setEditingGenre(genre.id);
    setEditName(genre.name);
  };

  const cancelEdit = () => {
    setEditingGenre(null);
    setEditName('');
  };

  const handleUpdateGenre = async (id) => {
    if (!editName.trim()) return;

    try {
      await genresApi.update(id, { name: editName });
      setEditingGenre(null);
      setEditName('');
      loadGenres();
    } catch (err) {
      console.error('Failed to update genre:', err);
      alert('Failed to update genre');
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

  return (
    <div className="genre-manager">
      <div className="card bg-dark text-light">
        <div className="card-header">
          <h5 className="mb-0">Genre Management</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleAddGenre} className="mb-4">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Enter new genre name"
                value={newGenreName}
                onChange={(e) => setNewGenreName(e.target.value)}
              />
              <button className="btn btn-primary" type="submit">
                <i className="bi bi-plus-circle"></i> Add Genre
              </button>
            </div>
          </form>

          <div className="table-responsive">
            <table className="table table-dark table-hover">
              <thead>
                <tr>
                  <th>Genre Name</th>
                  <th style={{ width: '150px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {genres.map((genre) => (
                  <tr key={genre.id}>
                    <td>
                      {editingGenre === genre.id ? (
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                        />
                      ) : (
                        <span className="badge bg-secondary">{genre.name}</span>
                      )}
                    </td>
                    <td>
                      {editingGenre === genre.id ? (
                        <div className="btn-group btn-group-sm">
                          <button
                            className="btn btn-success"
                            onClick={() => handleUpdateGenre(genre.id)}
                          >
                            <i className="bi bi-check"></i>
                          </button>
                          <button
                            className="btn btn-secondary"
                            onClick={cancelEdit}
                          >
                            <i className="bi bi-x"></i>
                          </button>
                        </div>
                      ) : (
                        <div className="btn-group btn-group-sm">
                          <button
                            className="btn btn-outline-light"
                            onClick={() => startEdit(genre)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => handleDeleteGenre(genre.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GenreManager;
