
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [borrowMessage, setBorrowMessage] = useState('');
  const [borrowError, setBorrowError] = useState('');
  const [borrowing, setBorrowing] = useState(false);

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

  async function handleBorrow() {
    setBorrowMessage('');
    setBorrowError('');

    const token = localStorage.getItem('access_token');

    if (!token) {
      setBorrowError('Please log in before requesting this book.');
      return;
    }

    try {
      setBorrowing(true);

      const response = await axios.post(
        `${API_URL}/borrow-requests`,
        { bookId: Number(id) },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setBorrowMessage(
        `Borrowing request submitted successfully! Reference: ${response.data.id}.`,
      );
    } catch (err) {
      setBorrowError(
        err.response?.data?.message ||
        'Unable to submit your borrowing request. Please try again.',
      );
    } finally {
      setBorrowing(false);
    }
  }

  if (loading) return <p>Loading book details...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!book) return <p>Book not found.</p>;

  return (
    <main className="container">
      <Link to="/">← Back to Catalog</Link>

      <h1>{book.title}</h1>

      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre?.name || 'Unknown'}</p>
      <p><strong>Year:</strong> {book.year}</p>
      <p><strong>Total copies:</strong> {book.totalCopies}</p>

      <p>
        <strong>ISBN:</strong> {book.isbn || 'Not available'}
      </p>

      <button onClick={handleBorrow} disabled={borrowing}>
        {borrowing ? 'Submitting...' : 'Borrow This Book'}
      </button>

      {borrowMessage && (
        <p className="success">{borrowMessage}</p>
      )}

      {borrowError && (
        <p className="error">{borrowError}</p>
      )}
    </main>
  );
}

export default BookDetail;
