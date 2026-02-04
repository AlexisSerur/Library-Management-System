const db = require('../storage/db');

/**
 * Get all customers
 */
exports.getAllCustomers = (req, res) => {
  try {
    const customers = db.getItem('customers') || [];
    res.json(customers);
  } catch (error) {
    console.error('Get all customers error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Get single customer by ID
 */
exports.getCustomerById = (req, res) => {
  try {
    const { id } = req.params;
    const customers = db.getItem('customers') || [];
    const customer = customers.find(c => c.id === id);

    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json(customer);
  } catch (error) {
    console.error('Get customer error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Create new customer
 */
exports.createCustomer = (req, res) => {
  try {
    const { fullName, phone, email } = req.body;

    // Validation - at least one contact method required
    if (!fullName || (!phone && !email)) {
      return res.status(400).json({ 
        error: 'Full name and at least one contact method (phone or email) are required' 
      });
    }

    const customers = db.getItem('customers') || [];

    // Check if email already exists (if provided)
    if (email && customers.find(c => c.email === email)) {
      return res.status(400).json({ error: 'Customer with this email already exists' });
    }

    // Create new customer
    const newCustomer = {
      id: String(Date.now()),
      fullName,
      phone: phone || null,
      email: email || null,
      createdAt: new Date().toISOString()
    };

    customers.push(newCustomer);
    db.setItem('customers', customers);

    res.status(201).json(newCustomer);
  } catch (error) {
    console.error('Create customer error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Update customer
 */
exports.updateCustomer = (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, phone, email } = req.body;

    const customers = db.getItem('customers') || [];
    const customerIndex = customers.findIndex(c => c.id === id);

    if (customerIndex === -1) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    const customer = customers[customerIndex];

    // Check if email is being changed to an existing one
    if (email && email !== customer.email) {
      if (customers.find(c => c.email === email)) {
        return res.status(400).json({ error: 'Customer with this email already exists' });
      }
    }

    // Update fields
    if (fullName) customer.fullName = fullName;
    if (phone !== undefined) customer.phone = phone || null;
    if (email !== undefined) customer.email = email || null;

    // Ensure at least one contact method
    if (!customer.phone && !customer.email) {
      return res.status(400).json({ 
        error: 'At least one contact method (phone or email) is required' 
      });
    }

    customers[customerIndex] = customer;
    db.setItem('customers', customers);

    res.json(customer);
  } catch (error) {
    console.error('Update customer error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

/**
 * Delete customer (optional feature)
 */
exports.deleteCustomer = (req, res) => {
  try {
    const { id } = req.params;

    const customers = db.getItem('customers') || [];
    const customer = customers.find(c => c.id === id);

    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // Check if customer has active borrows
    const borrows = db.getItem('borrows') || [];
    const activeBorrows = borrows.filter(
      b => b.customerId === id && !b.returnedAt
    );

    if (activeBorrows.length > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete customer with active borrows',
        activeBorrows: activeBorrows.length
      });
    }

    // Delete customer
    const filteredCustomers = customers.filter(c => c.id !== id);
    db.setItem('customers', filteredCustomers);

    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    console.error('Delete customer error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};