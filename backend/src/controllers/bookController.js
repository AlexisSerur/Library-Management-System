const db = require('../storage/db');

/**
 * Get all books with optional search
 */
exports.getAllBooks = (req, res) => {
  try {
    const books = db.getItem('books') || [];
    const { search, category } = req.query;

    let filteredBooks = books;

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filteredBooks = filteredBooks.filter(book =>
        book.title.toLowerCase().includes(searchLower) ||
        book.author.toLowerCase().includes(searchLower) ||
        book.isbn.includes(searchLower)
      );
    }

    // Apply category filter
    if (category) {
      filteredBooks = filteredBooks.filter(book => 
        book.category.toLowerCase() === category.toLowerCase()
      );
    }

    res.json(filteredBooks);
  } catch (error) {
    console.error('Get all books error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get single book by ID
 */
exports.getBookById = (req, res) => {
  try {
    const { id } = req.params;
    const books = db.getItem('books') || [];
    const book = books.find(b => b.id === id);

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json(book);
  } catch (error) {
    console.error('Get book error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Create new book
 */
exports.createBook = (req, res) => {
  try {
    const { title, author, isbn, category, totalCopies } = req.body;

    // Validation
    if (!title || !author || !isbn || !category || totalCopies === undefined) {
      return res.status(400).json({ 
        error: 'All fields are required: title, author, isbn, category, totalCopies' 
      });
    }

    if (totalCopies < 0) {
      return res.status(400).json({ error: 'Total copies must be non-negative' });
    }

    const books = db.getItem('books') || [];

    // Check if ISBN already exists
    if (books.find(b => b.isbn === isbn)) {
      return res.status(400).json({ error: 'Book with this ISBN already exists' });
    }

    // Create new book
    const newBook = {
      id: String(Date.now()),
      title,
      author,
      isbn,
      category,
      totalCopies: parseInt(totalCopies),
      availableCopies: parseInt(totalCopies),
      createdAt: new Date().toISOString()
    };

    books.push(newBook);
    db.setItem('books', books);

    res.status(201).json(newBook);
  } catch (error) {
    console.error('Create book error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Update book
 */
exports.updateBook = (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, isbn, category, totalCopies } = req.body;

    const books = db.getItem('books') || [];
    const bookIndex = books.findIndex(b => b.id === id);

    if (bookIndex === -1) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const book = books[bookIndex];

    // Check if ISBN is being changed to an existing one
    if (isbn && isbn !== book.isbn) {
      if (books.find(b => b.isbn === isbn)) {
        return res.status(400).json({ error: 'Book with this ISBN already exists' });
      }
    }

    // Update fields
    if (title) book.title = title;
    if (author) book.author = author;
    if (isbn) book.isbn = isbn;
    if (category) book.category = category;
    
    if (totalCopies !== undefined) {
      const totalCopiesNum = parseInt(totalCopies);
      if (totalCopiesNum < 0) {
        return res.status(400).json({ error: 'Total copies must be non-negative' });
      }
      
      // Calculate borrowed copies
      const borrowedCopies = book.totalCopies - book.availableCopies;
      
      // Ensure new total is not less than borrowed copies
      if (totalCopiesNum < borrowedCopies) {
        return res.status(400).json({ 
          error: `Cannot set total copies below ${borrowedCopies} (currently borrowed)` 
        });
      }
      
      // Update available copies proportionally
      book.availableCopies = totalCopiesNum - borrowedCopies;
      book.totalCopies = totalCopiesNum;
    }

    books[bookIndex] = book;
    db.setItem('books', books);

    res.json(book);
  } catch (error) {
    console.error('Update book error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Delete book
 */
exports.deleteBook = (req, res) => {
  try {
    const { id } = req.params;

    const books = db.getItem('books') || [];
    const book = books.find(b => b.id === id);

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // Check if book has active borrows
    const borrows = db.getItem('borrows') || [];
    const activeBorrows = borrows.filter(
      b => b.bookId === id && !b.returnedAt
    );

    if (activeBorrows.length > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete book with active borrows',
        activeBorrows: activeBorrows.length
      });
    }

    // Delete book
    const filteredBooks = books.filter(b => b.id !== id);
    db.setItem('books', filteredBooks);

    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    console.error('Delete book error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};