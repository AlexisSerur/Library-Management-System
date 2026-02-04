const db = require('../storage/db');

// Default borrow duration in days
const DEFAULT_BORROW_DAYS = 14;

// Penalty rate per day
const PENALTY_PER_DAY = 2;

/**
 * Get all borrow transactions
 */
exports.getAllBorrows = (req, res) => {
  try {
    const borrows = db.getItem('borrows') || [];
    const { status } = req.query;

    let filteredBorrows = borrows;

    // Filter by status (active/returned)
    if (status === 'active') {
      filteredBorrows = borrows.filter(b => !b.returnedAt);
    } else if (status === 'returned') {
      filteredBorrows = borrows.filter(b => b.returnedAt);
    }

    // Populate customer and book details
    const customers = db.getItem('customers') || [];
    const books = db.getItem('books') || [];

    const populatedBorrows = filteredBorrows.map(borrow => {
      const customer = customers.find(c => c.id === borrow.customerId);
      const book = books.find(b => b.id === borrow.bookId);
      
      return {
        ...borrow,
        customerName: customer ? customer.fullName : 'Unknown',
        bookTitle: book ? book.title : 'Unknown'
      };
    });

    res.json(populatedBorrows);
  } catch (error) {
    console.error('Get all borrows error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Create new borrow transaction
 */
exports.createBorrow = (req, res) => {
  try {
    const { customerId, bookId, durationDays } = req.body;

    // Validation
    if (!customerId || !bookId) {
      return res.status(400).json({ error: 'Customer ID and Book ID are required' });
    }

    // Verify customer exists
    const customers = db.getItem('customers') || [];
    if (!customers.find(c => c.id === customerId)) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // Verify book exists and has available copies
    const books = db.getItem('books') || [];
    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const book = books[bookIndex];

    if (book.availableCopies <= 0) {
      return res.status(400).json({ error: 'No copies available for this book' });
    }

    // Calculate due date
    const borrowedAt = new Date();
    const dueAt = new Date();
    dueAt.setDate(dueAt.getDate() + (durationDays || DEFAULT_BORROW_DAYS));

    // Create borrow record
    const newBorrow = {
      id: String(Date.now()),
      customerId,
      bookId,
      borrowedAt: borrowedAt.toISOString(),
      dueAt: dueAt.toISOString(),
      returnedAt: null,
      penaltyAmount: 0
    };

    // Update book available copies
    book.availableCopies -= 1;
    books[bookIndex] = book;

    // Save borrow and updated book
    const borrows = db.getItem('borrows') || [];
    borrows.push(newBorrow);
    db.setItem('borrows', borrows);
    db.setItem('books', books);

    res.status(201).json(newBorrow);
  } catch (error) {
    console.error('Create borrow error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Return a borrowed book
 */
exports.returnBook = (req, res) => {
  try {
    const { id } = req.params;

    const borrows = db.getItem('borrows') || [];
    const borrowIndex = borrows.findIndex(b => b.id === id);

    if (borrowIndex === -1) {
      return res.status(404).json({ error: 'Borrow transaction not found' });
    }

    const borrow = borrows[borrowIndex];

    // Check if already returned
    if (borrow.returnedAt) {
      return res.status(400).json({ error: 'Book already returned' });
    }

    // Calculate penalty
    const returnedAt = new Date();
    const dueDate = new Date(borrow.dueAt);
    let penaltyAmount = 0;

    if (returnedAt > dueDate) {
      // Calculate days late
      const daysLate = Math.ceil((returnedAt - dueDate) / (1000 * 60 * 60 * 24));
      penaltyAmount = daysLate * PENALTY_PER_DAY;
    }

    // Update borrow record
    borrow.returnedAt = returnedAt.toISOString();
    borrow.penaltyAmount = penaltyAmount;
    borrows[borrowIndex] = borrow;

    // Update book available copies
    const books = db.getItem('books') || [];
    const bookIndex = books.findIndex(b => b.id === borrow.bookId);

    if (bookIndex !== -1) {
      books[bookIndex].availableCopies += 1;
      db.setItem('books', books);
    }

    // Save updated borrow
    db.setItem('borrows', borrows);

    res.json(borrow);
  } catch (error) {
    console.error('Return book error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};