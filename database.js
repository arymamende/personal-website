const { Pool } = require("pg");

// Connects to the database using the private address in .env
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Encrypts the connection. Before going live: add Supabase's certificate too
  ssl: { rejectUnauthorized: false }
});

module.exports = pool;
