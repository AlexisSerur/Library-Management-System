const bcrypt = require('bcryptjs');
const db = require('../storage/db');

/**
 * Seed the database with initial data
 */
async function seedDatabase() {
  console.log('🌱 Seeding database...');

  // Check if users already exist
  const users = db.getItem('users');
  
  if (!users || users.length === 0) {
    // Create admin user
    const hashedPassword = await bcrypt.hash('password', 10);
    
    const adminUser = {
      id: '1',
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'ADMIN',
      createdAt: new Date().toISOString()
    };

    // Create employee user for testing
    const employeeUser = {
      id: '2',
      name: 'John Employee',
      email: 'employee@example.com',
      password: await bcrypt.hash('password', 10),
      role: 'EMPLOYEE',
      createdAt: new Date().toISOString()
    };

    db.setItem('users', [adminUser, employeeUser]);
    console.log('✓ Users seeded (admin@example.com / password)');
  } else {
    console.log('✓ Users already exist');
  }

  // Initialize empty collections if they don't exist
  if (!db.getItem('books')) {
    db.setItem('books', []);
    console.log('✓ Books collection initialized');
  }

  if (!db.getItem('customers')) {
    db.setItem('customers', []);
    console.log('✓ Customers collection initialized');
  }

  if (!db.getItem('borrows')) {
    db.setItem('borrows', []);
    console.log('✓ Borrows collection initialized');
  }

  console.log('✅ Database seeding complete!\n');
}

module.exports = seedDatabase;