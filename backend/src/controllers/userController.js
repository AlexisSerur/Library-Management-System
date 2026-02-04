const bcrypt = require('bcryptjs');
const db = require('../storage/db');

/**
 * Get all users (Admin only)
 */
exports.getAllUsers = (req, res) => {
  try {
    const users = db.getItem('users') || [];
    
    // Remove passwords from response
    const usersWithoutPasswords = users.map(user => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });

    res.json(usersWithoutPasswords);
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Create new user (Admin only)
 */
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    if (role && !['ADMIN', 'EMPLOYEE'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const users = db.getItem('users') || [];

    // Check if email already exists
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = {
      id: String(Date.now()),
      name,
      email,
      password: hashedPassword,
      role: role || 'EMPLOYEE',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    db.setItem('users', users);

    // Return without password
    const { password: _, ...userWithoutPassword } = newUser;
    res.status(201).json(userWithoutPassword);
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Update user (Admin only)
 */
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, role } = req.body;

    const users = db.getItem('users') || [];
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check if email is being changed to an existing email
    if (email && email !== users[userIndex].email) {
      if (users.find(u => u.email === email)) {
        return res.status(400).json({ error: 'Email already exists' });
      }
    }

    // Update user fields
    if (name) users[userIndex].name = name;
    if (email) users[userIndex].email = email;
    if (role && ['ADMIN', 'EMPLOYEE'].includes(role)) {
      users[userIndex].role = role;
    }
    if (password) {
      users[userIndex].password = await bcrypt.hash(password, 10);
    }

    db.setItem('users', users);

    const { password: _, ...userWithoutPassword } = users[userIndex];
    res.json(userWithoutPassword);
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Delete user (Admin only)
 */
exports.deleteUser = (req, res) => {
  try {
    const { id } = req.params;

    // Prevent deleting yourself
    if (id === req.user.id) {
      return res.status(400).json({ error: 'Cannot delete your own account' });
    }

    const users = db.getItem('users') || [];
    const filteredUsers = users.filter(u => u.id !== id);

    if (filteredUsers.length === users.length) {
      return res.status(404).json({ error: 'User not found' });
    }

    db.setItem('users', filteredUsers);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};