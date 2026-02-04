const express = require('express');
const router = express.Router();
const borrowController = require('../controllers/borrowController');
const { authenticate } = require('../middleware/auth');

// All routes require authentication
router.use(authenticate);

// GET /api/borrows - Get all borrow transactions
router.get('/', borrowController.getAllBorrows);

// POST /api/borrows - Create new borrow
router.post('/', borrowController.createBorrow);

// POST /api/borrows/:id/return - Return a book
router.post('/:id/return', borrowController.returnBook);

module.exports = router;