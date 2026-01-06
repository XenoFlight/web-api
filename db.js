const mysql = require('mysql2');
require('dotenv').config(); // מוודא שהגדרות ה-.env נטענות

const connection = mysql.createConnection({
    host: process.env.MYSQL_SERVER,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASS,
    database: process.env.MYSQL_DB
});

connection.connect((err) => {
    if (err == null)
        console.log('Good MySQL Connection');
    else
        console.log(err);
});

module.exports = connection;