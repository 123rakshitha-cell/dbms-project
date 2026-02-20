const mysql = require('mysql2');   // ✅ fixed
require('dotenv').config();

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {   // ✅ fixed parameter name
    if (err) {
        console.error("DB connection Failed:", err);
    } else {
        console.log("MySQL Connected Successfully");
    }
});

module.exports = db;
