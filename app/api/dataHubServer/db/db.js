// db.js

const { Pool } = require('pg');

// const SessionPool = new Pool({
//     user: 'postgres',
//     host: 'localhost',
//     database: 'WMPDB_Dev',
//     password: 'NXCpThfwt6DPQJKaw',
//     port: 5432, // Default PostgreSQL port
// });

const SessionPool = new Pool({
    user: 'postgres',
    host: '192.168.51.49',
    database: 'session_db',
    password: 'POS_gres@2026',
    port: 5432, // Default PostgreSQL port
});

module.exports = SessionPool;