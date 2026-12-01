
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();

  const isInReadingList = readingList.some(
    (item) => item.id === book.id
  );

  return (
    <article className="book-card">
      <h3>{book.title}</h3>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre?.name || 'Uncategorized'}</p>
      <p><strong>Year:</strong> {book.year}</p>
      <p><strong>Total copies:</strong> {book.totalCopies}</p>

      <Link to={`/books/${book.id}`}>
        View Details
      </Link>

      <button
        type="button"
        onClick={() =>
          isInReadingList
            ? removeBook(book.id)
            : addBook(book)
        }
      >
        {isInReadingList
          ? 'Remove from Reading List'
          : 'Add to Reading List'}
      </button>
    </article>
  );
}

export default BookCard;
