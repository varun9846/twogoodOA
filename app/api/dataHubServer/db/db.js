// db.js

const { Pool } = require('pg');

const SessionPool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'SessionDBTest',
    password: 'pass',
    port: 5432, // Default PostgreSQL port
});

module.exports = SessionPool;