
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from 'react';

const ReadingListContext = createContext(null);

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const exists = state.some(
        (book) => book.id === action.payload.id
      );

      if (exists) return state;

      return [...state, action.payload];
    }

    case 'UPDATE_BOOK':
      return state.map((book) =>
        book.id === action.payload.id
          ? { ...book, ...action.payload }
          : book
      );

    case 'REMOVE_BOOK':
      return state.filter(
        (book) => book.id !== action.payload
      );

    case 'CLEAR_LIST':
      return [];

    default:
      return state;
  }
}

function getInitialReadingList() {
  try {
    const savedList = localStorage.getItem('readingList');
    return savedList ? JSON.parse(savedList) : [];
  } catch (error) {
    console.error('Unable to restore reading list:', error);
    return [];
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    [],
    getInitialReadingList
  );

  useEffect(() => {
    localStorage.setItem(
      'readingList',
      JSON.stringify(readingList)
    );
  }, [readingList]);

  const addBook = (book) => {
    dispatch({ type: 'ADD_BOOK', payload: book });
  };

  const updateBook = (book) => {
    dispatch({ type: 'UPDATE_BOOK', payload: book });
  };

  const removeBook = (bookId) => {
    dispatch({ type: 'REMOVE_BOOK', payload: bookId });
  };

  const clearList = () => {
    dispatch({ type: 'CLEAR_LIST' });
  };

  return (
    <ReadingListContext.Provider
      value={{
        readingList,
        dispatch,
        addBook,
        updateBook,
        removeBook,
        clearList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error(
      'useReadingList must be used inside ReadingListProvider'
    );
  }

  return context;
}
