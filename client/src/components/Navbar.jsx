
import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();

  const token = localStorage.getItem('access_token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  function handleLogout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Library Management System
      </Link>

      <div className="navbar-links">
        <Link to="/">Catalog</Link>

        <Link to="/reading-list">
          Reading List ({readingList.length})
        </Link>

        {token ? (
          <>
            <Link to="/my-requests">My Requests</Link>
            <Link to="/booking">Space Booking</Link>

            {user?.role === 'LIBRARIAN' && (
              <Link to="/admin">Admin Dashboard</Link>
            )}

            <span>{user?.name || 'Account'}</span>

            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
