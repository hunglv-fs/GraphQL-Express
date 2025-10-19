const {Pool} = require('pg');
require('dotenv').config();
const pool = new Pool({
    user: process.env.POSTGRES_USER,
    host: process.env.POSTGRES_HOST,
    database: process.env.POSTGRES_DATABASE,
    password: process.env.POSTGRES_PASSWORD,
    max: 100, 
    port: process.env.POSTGRES_PORT,
});

// Check connection
(async () => {
  try {
    await pool.query('SELECT NOW()');
    console.log('✅ Connected to PostgreSQL successfully!');
  } catch (err) {
    console.error('❌ PostgreSQL connection failed:', err.message);
    process.exit(1); // Stop the application if cannot connect
  }
})();

module.exports = pool;