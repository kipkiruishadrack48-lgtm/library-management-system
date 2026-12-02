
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

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [reviewsError, setReviewsError] = useState('');
  const [reviewsLoading, setReviewsLoading] = useState(true);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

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

  async function fetchReviews() {
    try {
      setReviewsLoading(true);
      setReviewsError('');

      const response = await axios.get(
        `${API_URL}/reviews/books/${id}`,
      );

      setReviews(response.data.reviews || []);
      setAverageRating(response.data.averageRating || 0);
      setTotalReviews(response.data.totalReviews || 0);
    } catch (err) {
      setReviewsError('Unable to load book reviews.');
    } finally {
      setReviewsLoading(false);
    }
  }

  useEffect(() => {
    fetchReviews();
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

  async function handleSubmitReview(event) {
    event.preventDefault();

    setReviewMessage('');
    setReviewError('');

    const token = localStorage.getItem('access_token');

    if (!token) {
      setReviewError('Please log in before submitting a review.');
      return;
    }

    if (!comment.trim() || comment.trim().length < 2) {
      setReviewError('Please enter a comment of at least 2 characters.');
      return;
    }

    try {
      setSubmittingReview(true);

      await axios.post(
        `${API_URL}/reviews/books/${id}`,
        {
          rating: Number(rating),
          comment: comment.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setReviewMessage('Your review was submitted successfully!');
      setComment('');
      setRating(5);

      await fetchReviews();
    } catch (err) {
      setReviewError(
        err.response?.data?.message ||
        'Unable to submit your review. Please try again.',
      );
    } finally {
      setSubmittingReview(false);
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

      <hr />

      <section>
        <h2>Book Reviews & Ratings</h2>

        {reviewsLoading ? (
          <p>Loading reviews...</p>
        ) : reviewsError ? (
          <p className="error">{reviewsError}</p>
        ) : (
          <>
            <p>
              <strong>Average rating:</strong>{' '}
              {averageRating.toFixed(1)} / 5
            </p>

            <p>
              <strong>Total reviews:</strong> {totalReviews}
            </p>

            {totalReviews === 0 ? (
              <p>No reviews yet. Be the first to review this book!</p>
            ) : (
              reviews.map((review) => (
                <article key={review.id}>
                  <hr />

                  <p>
                    <strong>{review.user?.name || 'Reader'}</strong>
                  </p>

                  <p>
                    <strong>Rating:</strong>{' '}
                    {'★'.repeat(review.rating)}
                    {'☆'.repeat(5 - review.rating)}
                    {' '}({review.rating}/5)
                  </p>

                  <p>{review.comment}</p>

                  <small>
                    {new Date(review.createdAt).toLocaleDateString()}
                  </small>
                </article>
              ))
            )}
          </>
        )}
      </section>

      <hr />

      <section>
        <h2>Write a Review</h2>

        <form onSubmit={handleSubmitReview}>
          <div>
            <label htmlFor="rating">
              Your rating:
            </label>

            <select
              id="rating"
              value={rating}
              onChange={(event) => setRating(Number(event.target.value))}
            >
              <option value={5}>5 - Excellent</option>
              <option value={4}>4 - Very good</option>
              <option value={3}>3 - Good</option>
              <option value={2}>2 - Fair</option>
              <option value={1}>1 - Poor</option>
            </select>
          </div>

          <div>
            <label htmlFor="comment">
              Your comment:
            </label>

            <textarea
              id="comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Share your thoughts about this book..."
              minLength={2}
              maxLength={1000}
              rows={4}
              required
            />
          </div>

          <button type="submit" disabled={submittingReview}>
            {submittingReview ? 'Submitting Review...' : 'Submit Review'}
          </button>
        </form>

        {reviewMessage && (
          <p className="success">{reviewMessage}</p>
        )}

        {reviewError && (
          <p className="error">{reviewError}</p>
        )}
      </section>
    </main>
  );
}

export default BookDetail;
