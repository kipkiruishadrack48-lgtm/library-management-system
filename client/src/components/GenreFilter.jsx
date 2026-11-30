import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

function GenreFilter({ genreId, onGenreChange }) {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await axios.get(`${API_URL}/genres`);
        setGenres(response.data);
      } catch (error) {
        console.error('Unable to load genres:', error);
      }
    }

    fetchGenres();
  }, []);

  return (
    <div className="filter">
      <label htmlFor="genre">Filter by genre:</label>

      <select
        id="genre"
        value={genreId}
        onChange={(event) => onGenreChange(event.target.value)}
      >
        <option value="">All Genres</option>

        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default GenreFilter;