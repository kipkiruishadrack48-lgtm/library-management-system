import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';
import GenreFilter from '../components/GenreFilter';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');

  return (
    <main className="container">
      <h1>Library Management System</h1>
      <p>Browse and search available books.</p>

      <SearchBar onSearch={setSearch} />

      <GenreFilter
        genreId={genreId}
        onGenreChange={setGenreId}
      />

      <BookGrid search={search} genreId={genreId} />
    </main>
  );
}

export default HomePage;