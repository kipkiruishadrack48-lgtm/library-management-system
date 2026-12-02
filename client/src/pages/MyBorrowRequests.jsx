
import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

function MyBorrowRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchRequests() {
      try {
        const token = localStorage.getItem('access_token');

        if (!token) {
          setError('Please log in to view your borrowing requests.');
          return;
        }

        const response = await axios.get(
          `${API_URL}/borrow-requests/my-requests`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setRequests(
          Array.isArray(response.data) ? response.data : [],
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load your borrowing requests.',
        );
      } finally {
        setLoading(false);
      }
    }

    fetchRequests();
  }, []);

  if (loading) {
    return <p>Loading your borrowing requests...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <main className="page-container">
      <h1>My Borrowing Requests</h1>

      <p>Track the books you have requested from the library.</p>

      {requests.length === 0 ? (
        <p>You have not made any borrowing requests yet.</p>
      ) : (
        <div>
          {requests.map((request) => {
            const requestDate = request.requestDate
              ? new Date(request.requestDate)
              : null;

            const validDate =
              requestDate &&
              !Number.isNaN(requestDate.getTime());

            return (
              <article key={request.id} className="book-card">
                <h2>{request.bookTitle}</h2>

                <p>
                  <strong>Author:</strong>{' '}
                  {request.bookAuthor || 'Unknown'}
                </p>

                <p>
                  <strong>Request Reference:</strong>{' '}
                  {request.id}
                </p>

                <p>
                  <strong>Status:</strong>{' '}
                  {request.status}
                </p>

                <p>
                  <strong>Fine Amount:</strong>{' '}
                  Ksh {request.fineAmount ?? 0}
                </p>

                <p>
                  <strong>Request Date:</strong>{' '}
                  {validDate
                    ? requestDate.toLocaleDateString()
                    : 'Not available'}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default MyBorrowRequests;
