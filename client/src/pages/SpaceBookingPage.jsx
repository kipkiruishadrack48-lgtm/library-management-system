
import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

function SpaceBookingPage() {
  const [spaceId, setSpaceId] = useState('1');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [bookingError, setBookingError] = useState('');

  const token = localStorage.getItem('access_token');

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  async function fetchMyBookings() {
    if (!token) {
      setBookingError('Please log in to view your bookings.');
      setLoadingBookings(false);
      return;
    }

    try {
      setLoadingBookings(true);
      setBookingError('');

      const response = await axios.get(
        `${API_URL}/bookings/my-bookings`,
        { headers },
      );

      setBookings(
        Array.isArray(response.data) ? response.data : [],
      );
    } catch (err) {
      setBookingError(
        err.response?.data?.message ||
          'Unable to load your bookings.',
      );
    } finally {
      setLoadingBookings(false);
    }
  }

  useEffect(() => {
    fetchMyBookings();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!date || !startTime || !endTime) {
      setError('Please fill in all fields.');
      return;
    }

    if (endTime <= startTime) {
      setError('End time must be later than start time.');
      return;
    }

    if (!token) {
      setError('Please log in before making a booking.');
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/bookings`,
        {
          spaceId: Number(spaceId),
          date,
          startTime,
          endTime,
        },
        { headers },
      );

      setMessage(
        `Booking successful! Your booking reference is ${response.data.id}.`,
      );

      setDate('');
      setStartTime('');
      setEndTime('');

      await fetchMyBookings();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Booking failed. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-container">
      <h1>Book a Study Space</h1>

      <p>Choose your study space and preferred booking time.</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="space">Study Space</label>

          <select
            id="space"
            value={spaceId}
            onChange={(e) => setSpaceId(e.target.value)}
            required
          >
            <option value="1">
              Study Room 1 - Main Library
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="date">Booking Date</label>

          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toLocaleDateString('en-CA')}
            required
          />
        </div>

        <div>
          <label htmlFor="startTime">Start Time</label>

          <input
            id="startTime"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="endTime">End Time</label>

          <input
            id="endTime"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Booking'}
        </button>
      </form>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      <hr />

      <section>
        <h2>My Bookings ({bookings.length})</h2>

        {loadingBookings ? (
          <p>Loading your bookings...</p>
        ) : bookingError ? (
          <p className="error">{bookingError}</p>
        ) : bookings.length === 0 ? (
          <p>You have no bookings yet.</p>
        ) : (
          bookings.map((booking) => (
            <article key={booking.id} className="book-card">
              <h3>Booking #{booking.id}</h3>

              <p>
                <strong>Study Space:</strong>{' '}
                {booking.space?.name || 'Study Room'}
              </p>

              <p>
                <strong>Date:</strong>{' '}
                {booking.date
                  ? new Date(booking.date).toLocaleDateString()
                  : 'Not available'}
              </p>

              <p>
                <strong>Time:</strong>{' '}
                {booking.startTime} - {booking.endTime}
              </p>

              <p>
                <strong>Status:</strong> {booking.status}
              </p>
            </article>
          ))
        )}

        <button
          type="button"
          onClick={fetchMyBookings}
          disabled={loadingBookings}
        >
          Refresh My Bookings
        </button>
      </section>
    </main>
  );
}

export default SpaceBookingPage;
