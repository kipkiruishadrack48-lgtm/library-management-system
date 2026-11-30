
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchBook() {
      try {
        const response = await axios.get(`${API_URL}/books/${id}`);
        setBook(response.data);
      } catch (err) {
        setError('Unable to find this book.');
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  if (loading) return <p>Loading book details...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!book) return <p>Book not found.</p>;

  return (
    <main className="container">
      <Link to="/">← Back to Catalog</Link>

      <article className="book-detail">
        <h1>{book.title}</h1>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>ISBN:</strong> {book.isbn || 'Not provided'}</p>
        <p><strong>Genre:</strong> {book.genre?.name || 'Uncategorized'}</p>
        <p><strong>Publication year:</strong> {book.year}</p>
        <p><strong>Total copies:</strong> {book.totalCopies}</p>
      </article>
    </main>
  );
}

export default BookDetail;
