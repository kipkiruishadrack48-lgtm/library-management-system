
import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('access_token');

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    user = null;
  }

  const isLibrarian = user?.role === 'LIBRARIAN';

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  async function fetchDashboardData() {
    if (!isLibrarian || !token) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');

      const [requestsResponse, bookingsResponse] =
        await Promise.all([
          axios.get(`${API_URL}/borrow-requests/admin/all`, {
            headers,
          }),
          axios.get(`${API_URL}/bookings/admin/all`, {
            headers,
          }),
        ]);

      setRequests(
        Array.isArray(requestsResponse.data)
          ? requestsResponse.data
          : [],
      );

      setBookings(
        Array.isArray(bookingsResponse.data)
          ? bookingsResponse.data
          : [],
      );
    } catch (err) {
      setError(
        err.response?.status === 403
          ? 'You are not authorized to access librarian information.'
          : err.response?.data?.message ||
              'Unable to load dashboard information.',
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isLibrarian && token) {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, []);

  async function updateRequestStatus(requestId, status) {
    let dueDate;

    if (status === 'RETURNED') {
      dueDate = window.prompt(
        'Enter the book due date (YYYY-MM-DD):',
      );

      if (!dueDate) {
        return;
      }

      const validDate =
        /^\d{4}-\d{2}-\d{2}$/.test(dueDate) &&
        !Number.isNaN(Date.parse(`${dueDate}T00:00:00.000Z`)) &&
        new Date(`${dueDate}T00:00:00.000Z`)
          .toISOString()
          .startsWith(dueDate);

      if (!validDate) {
        setError('Please enter a valid date in YYYY-MM-DD format.');
        return;
      }
    }

    try {
      setError('');
      setMessage('');

      const body = { status };

      if (dueDate) {
        body.dueDate = new Date(
          `${dueDate}T00:00:00.000Z`,
        ).toISOString();
      }

      await axios.patch(
        `${API_URL}/borrow-requests/admin/${requestId}/status`,
        body,
        { headers },
      );

      setMessage('Borrowing request updated successfully.');
      await fetchDashboardData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to update borrowing request.',
      );
    }
  }

  // Prevent patrons and unauthenticated users from viewing this page.
  if (!isLibrarian) {
    return (
      <main className="page-container">
        <h1>Access Denied</h1>
        <p>
          You do not have permission to access the Librarian Dashboard.
        </p>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="page-container">
        <h1>Librarian Dashboard</h1>
        <p>Loading dashboard information...</p>
      </main>
    );
  }

  return (
    <main className="page-container">
      <h1>Librarian Dashboard</h1>

      <p>
        Manage borrowing requests and study-space bookings.
      </p>

      {error && <p className="error">{error}</p>}
      {message && <p>{message}</p>}

      <section>
        <h2>Borrowing Requests ({requests.length})</h2>

        {requests.length === 0 ? (
          <p>No borrowing requests found.</p>
        ) : (
          requests.map((request) => (
            <article key={request.id} className="book-card">
              <h3>{request.bookTitle}</h3>

              <p>
                <strong>Author:</strong>{' '}
                {request.bookAuthor || 'Unknown'}
              </p>

              <p>
                <strong>Request ID:</strong> {request.id}
              </p>

              <p>
                <strong>Patron:</strong>{' '}
                {request.user?.name || 'Unknown'}
              </p>

              <p>
                <strong>Email:</strong>{' '}
                {request.user?.email || 'Not available'}
              </p>

              <p>
                <strong>Status:</strong> {request.status}
              </p>

              <p>
                <strong>Request Date:</strong>{' '}
                {request.requestDate
                  ? new Date(
                      request.requestDate,
                    ).toLocaleDateString()
                  : 'Not available'}
              </p>

              <p>
                <strong>Fine:</strong> Ksh{' '}
                {request.fineAmount ?? 0}
              </p>

              <label>
                Update Status:{' '}
                <select
                  value={request.status}
                  onChange={(event) =>
                    updateRequestStatus(
                      request.id,
                      event.target.value,
                    )
                  }
                >
                  <option value="REQUESTED">Requested</option>
                  <option value="APPROVED">Approve</option>
                  <option value="BORROWED">Mark as Borrowed</option>
                  <option value="RETURNED">Mark as Returned</option>
                  <option value="OVERDUE">Mark as Overdue</option>
                  <option value="CANCELLED">Cancel / Reject</option>
                </select>
              </label>
            </article>
          ))
        )}
      </section>

      <hr />

      <section>
        <h2>Study-Space Bookings ({bookings.length})</h2>

        {bookings.length === 0 ? (
          <p>No study-space bookings found.</p>
        ) : (
          bookings.map((booking) => (
            <article key={booking.id} className="book-card">
              <h3>Booking #{booking.id}</h3>

              <p>
                <strong>Patron:</strong>{' '}
                {booking.user?.name || 'Unknown'}
              </p>

              <p>
                <strong>Email:</strong>{' '}
                {booking.user?.email || 'Not available'}
              </p>

              <p>
                <strong>Study Space:</strong>{' '}
                {booking.space?.name || 'Study space'}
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
      </section>

      <button type="button" onClick={fetchDashboardData}>
        Refresh Dashboard
      </button>
    </main>
  );
}

export default AdminDashboard;
