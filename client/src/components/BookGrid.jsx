import { useEffect, useState } from 'react';
import axios from 'axios';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL;

function BookGrid({ search, genreId }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true);
        setError('');

        const response = await axios.get(`${API_URL}/books`, {
          params: {
            search: search || undefined,
            genreId: genreId || undefined,
          },
        });

        setBooks(response.data.data);
      } catch (err) {
        setError('Unable to load books. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, [search, genreId]);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p className="error">{error}</p>;
  if (books.length === 0) return <p>No books found.</p>;

  return (
    <section className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  );
}

export default BookGrid;