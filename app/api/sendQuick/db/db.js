// db.js

const { Pool } = require('pg');

const pool = new Pool({
    user: 'smsapp',
    host: '192.168.51.101',
    database: 'spooldb',
    password: 'Simpra@2024',
    port: 5432, // Default PostgreSQL port
});

module.exports = pool;