
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();

  return (
    <main className="container">
      <h1>My Reading List</h1>

      {readingList.length === 0 ? (
        <p>Your reading list is empty.</p>
      ) : (
        <>
          <button type="button" onClick={clearList}>
            Clear Reading List
          </button>

          <section className="book-grid">
            {readingList.map((book) => (
              <article className="book-card" key={book.id}>
                <h3>{book.title}</h3>
                <p><strong>Author:</strong> {book.author}</p>

                <Link to={`/books/${book.id}`}>
                  View Details
                </Link>

                <button
                  type="button"
                  onClick={() => removeBook(book.id)}
                >
                  Remove
                </button>
              </article>
            ))}
          </section>
        </>
      )}
    </main>
  );
}

export default ReadingListPage;
