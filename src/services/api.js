import axios from "axios";

const API_BASE_URL = "http://localhost:3000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const moviesApi = {
  getAll: () => api.get("/movies.json"),
  getById: (id) => api.get(`/movies/${id}.json`),
  create: (movieData) => api.post("/movies.json", movieData),
  update: (id, movieData) => api.patch(`/movies/${id}.json`, movieData),
  delete: (id) => api.delete(`/movies/${id}.json`),
};

export const genresApi = {
  getAll: () => api.get("/genres.json"),
  getById: (id) => api.get(`/genres/${id}`),
  create: (genreData) => api.post("/genres.json", genreData),
  update: (id, genreData) => api.patch(`/genres/${id}`, genreData),
  delete: (id) => api.delete(`/genres/${id}`),
};

export default api;
