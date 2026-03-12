import React, { useState, useEffect, useCallback } from 'react';
import { Search, BookOpen, Bookmark, Star, Trash2, Library, Loader, ArrowUp } from 'lucide-react';
import './BookNavigator.css';

const BookNavigator = () => {
  const [books, setBooks] = useState([]);
  const [readingList, setReadingList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('Bestsellers');
  const [genre, setGenre] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const closeModal = () => setSelectedBook(null);

  const fetchBooks = useCallback(async (query = '', selectedGenre = '') => {
    setLoading(true);
    // const searchTerm = selectedGenre ? `${query}+subject:${selectedGenre}` : query;
    
    // try {
    //   const response = await fetch(
    //     `https://www.googleapis.com/books/v1/volumes?q=${searchTerm}&maxResults=10&printType=books`
    //   );
    //   const data = await response.json();
      
    //   if (data.items) {
    //     const formattedBooks = data.items.map(item => ({
    //       id: item.id,
    //       title: item.volumeInfo.title,
    //       author: item.volumeInfo.authors ? item.volumeInfo.authors[0] : 'Unknown Author',
    //       image: item.volumeInfo.imageLinks?.thumbnail || 'https://via.placeholder.com/128x192?text=No+Cover',
    //       rating: item.volumeInfo.averageRating || 'N/A',
    //       category: item.volumeInfo.categories ? item.volumeInfo.categories[0] : 'General',
    //       description: item.volumeInfo.description?.substring(0, 100) + '...'
    //     }));
    //     setBooks(formattedBooks);
    //   } else {
    //     setBooks([
    //       { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', rating: 4.5, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400' },
    //       { id: '2', title: '1984', author: 'George Orwell', rating: 4.8, image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400' }
    //     ]);
    //   }
    // } catch (err) {
    //   console.error("API Error:", err);
    // } finally {
    //   setLoading(false);
    // }

    await new Promise(resolve => setTimeout(resolve, 800));

    const mockDatabase = {
      dune: Array.from({ length: 8 }, (_, i) => ({
        id: `dune-${i}`,
        title: i === 0 ? "Dune" : `Dune: Chronicles Vol. ${i + 1}`,
        author: 'Frank Herbert',
        rating: (4.5 + Math.random() * 0.5).toFixed(1),
        category: 'Sci-Fi',
        image: `https://images.unsplash.com/photo-1506466010722-395aa2bef877?w=400&sig=${i}`,
        description: i === 0 
          ? "A sweeping epic of politics, religion, and survival on the desert planet Arrakis." 
          : `The continuation of the Arrakis saga, exploring the complex legacy of Paul Atreides and the fate of the universe in Volume ${i + 1}.`
      })),
      fiction: [
        { id: 'f1', title: 'The Midnight Library', author: 'Matt Haig', rating: 4.2, category: 'Fiction', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', description: "Somewhere out beyond the edge of the universe there is a library that contains an infinite number of books, each one the story of another reality." },
        { id: 'f2', title: 'Where the Crawdads Sing', author: 'Delia Owens', rating: 4.8, category: 'Fiction', image: 'https://images.unsplash.com/photo-1543004218-ee14110497f8?w=400', description: "A touching coming-of-age story and a surprising murder investigation in the marshes of North Carolina." },
        { id: 'f3', title: 'Circe', author: 'Madeline Miller', rating: 4.6, category: 'Fiction', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', description: "In the house of Helios, god of the sun and mightiest of the Titans, a daughter is born. But Circe is a strange child—not powerful, like her father." },
        { id: 'f4', title: 'The Seven Husbands of Evelyn Hugo', author: 'Taylor Jenkins Reid', rating: 4.7, category: 'Fiction', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400', description: "An aging Hollywood movie icon is finally ready to tell the truth about her glamorous and scandalous life." },
        { id: 'f5', title: 'Normal People', author: 'Sally Rooney', rating: 4.1, category: 'Fiction', image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400', description: "The story of mutual fascination, friendship and love between two people who can't seem to stay apart." },
        { id: 'f6', title: 'The Song of Achilles', author: 'Madeline Miller', rating: 4.5, category: 'Fiction', image: 'https://images.unsplash.com/photo-1491843384429-171f1f2079da?w=400', description: "A thrilling, profoundly moving, and utterly unique retelling of the legend of Achilles and the Trojan War." },
        { id: 'f7', title: 'Yellowface', author: 'R.F. Kuang', rating: 4.3, category: 'Fiction', image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', description: "A sharp, satirical thriller about white lies, dark humor, and the erasure of voices in the publishing industry." },
        { id: 'f8', title: 'Tomorrow, and Tomorrow, and Tomorrow', author: 'Gabrielle Zevin', rating: 4.9, category: 'Fiction', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', description: "Two childhood friends become creative partners in the world of video game design, spanning thirty years of love and loss." }
      ],
      default: [
        { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', rating: 4.5, category: 'Classics', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', description: "A classic tale of obsession and the American Dream set in the roaring twenties." },
        { id: '2', title: '1984', author: 'George Orwell', rating: 4.8, category: 'Dystopian', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400', description: "A haunting vision of a totalitarian future where Big Brother is always watching." },
        { id: '3', title: 'Pride and Prejudice', author: 'Jane Austen', rating: 4.7, category: 'Classics', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', description: "The spirited Elizabeth Bennet navigates the complex social hierarchies of 19th-century England." },
        { id: '4', title: 'Brave New World', author: 'Aldous Huxley', rating: 4.4, category: 'Sci-Fi', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400', description: "A terrifyingly prophetic look at a futuristic society built on efficiency and superficial happiness." },
        { id: '5', title: 'The Hobbit', author: 'J.R.R. Tolkien', rating: 4.9, category: 'Fantasy', image: 'https://images.unsplash.com/photo-1506466010722-395aa2bef877?w=400', description: "Bilbo Baggins is whisked away from his comfortable life into a grand adventure involving dragons and treasure." },
        { id: '6', title: 'Frankenstein', author: 'Mary Shelley', rating: 4.3, category: 'Horror', image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', description: "The original science-fiction masterpiece about a creator and his tragic, misunderstood monster." },
        { id: '7', title: 'Moby Dick', author: 'Herman Melville', rating: 4.0, category: 'Classics', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', description: "Captain Ahab's obsessive quest to destroy the white whale that took his leg." },
        { id: '8', title: 'Dracula', author: 'Bram Stoker', rating: 4.5, category: 'Horror', image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400', description: "The legendary vampire Count Dracula attempts to move from Transylvania to England to find new blood." }
      ]
    };

    const q = query.toLowerCase();
    const d = selectedGenre.toLowerCase();

    let results = mockDatabase.default;
    
    if (q.includes('dune')) results = mockDatabase.dune;
    else if (d === 'fiction' || q.includes('fiction')) results = mockDatabase.fiction;

    setBooks(results);
    setLoading(false);
  }, []);

  // Initial Load & LocalStorage
  useEffect(() => {
    fetchBooks('default');
    // const saved = localStorage.getItem('relic-library');
    // if (saved) setReadingList(JSON.parse(saved));
  }, [fetchBooks]);

  useEffect(() => {
    localStorage.setItem('relic-library', JSON.stringify(readingList));
  }, [readingList]);

  // --- HANDLERS ---
  const handleSaveBook = (book) => {
    if (!readingList.find(b => b.id === book.id)) {
      setReadingList([...readingList, book]);
    }
  };

  const removeBook = (id) => {
    setReadingList(readingList.filter(b => b.id !== id));
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="book-app">
      {/* HERO SECTION - Using Grid Overlay to fix zoom gaps */}
      <header className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Explore Your Next <span className="highlight">Adventure</span></h1>
          <div className="search-container">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search by title or author..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchBooks(searchQuery, genre)}
            />
            <select value={genre} onChange={(e) => {setGenre(e.target.value); fetchBooks(searchQuery, e.target.value)}}>
              <option value="">All Genres</option>
              <option value="fiction">Fiction</option>
              <option value="mystery">Mystery</option>
              <option value="sci-fi">Sci-Fi</option>
              <option value="fantasy">Fantasy</option>
            </select>
            <button onClick={() => fetchBooks(searchQuery, genre)}>Search</button>
          </div>
        </div>
      </header>

      <main className="main-layout">
        <section className="discovery-area">
          <h3><BookOpen size={24} style={{ marginRight: '10px', verticalAlign: 'middle' }} /> Recent Finds</h3>
          {loading ? (
            <div className="loader-box">
              <Loader className="spin" size={40} />
            </div>
          ) : (
            <div className="book-grid">
              {books.map(book => (
                <div
                  key={book.id}
                  className="book-card"
                  onClick={() => setSelectedBook(book)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="cover-wrapper">
                    <img src={book.image} alt={book.title} />
                    <span className="genre-badge">{book.category}</span>
                    <button className="save-btn" onClick={(e) => { e.stopPropagation(); handleSaveBook(book); }}>
                      <Bookmark size={18} />
                    </button>
                  </div>
                  <div className="book-details">
                    <h4>{book.title}</h4>
                    <p>{book.author}</p>
                    <div className="rating">
                      <Star size={12} fill="#ff6e06" color="#ff6e06" />
                      <span>{book.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <aside className="library-sidebar">
          <h3><Library size={20} /> Reading List</h3>
          <div className="reading-list">
            {readingList.length === 0 ? (
              <p className="empty-msg">Your library is empty.</p>
            ) : (
              readingList.map(book => (
                <div key={book.id} className="list-item">
                  <img src={book.image} alt="" />
                  <div className="item-info">
                    <span>{book.title}</span>
                    <Trash2 size={24} className="delete-btn" onClick={() => removeBook(book.id)} />
                  </div>
                </div>
              ))
            )}

            {showScrollTop && (
              <button className="scroll-to-top" onClick={scrollToTop}>
                <ArrowUp size={24} />
              </button>
            )}
          </div>
        </aside>
      </main>

      {selectedBook && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeModal}>&times;</button>
            <div className="modal-body">
              <img src={selectedBook.image} alt={selectedBook.title} />
              <div className="modal-text">
                <h2>{selectedBook.title}</h2>
                <p className="modal-author">By {selectedBook.author}</p>
                <div className="modal-rating">
                  <Star size={16} fill="#ff6e06" color="#ff6e06" />
                  <span>{selectedBook.rating} / 5</span>
                </div>
                <div className="modal-description">
                  <p>{selectedBook.description || "No description available for this title."}</p>
                </div>
                <button className="modal-save-btn" onClick={() => { handleSaveBook(selectedBook); closeModal(); }}>
                  Add to Reading List
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookNavigator;