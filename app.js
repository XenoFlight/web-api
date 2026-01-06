const express = require('express');
const morgan = require('morgan');
const app = express();
const mongoose = require('mongoose');

const mySQLUser = process.env.MYSQL_USER
const mySQLPass = process.env.MYSQL_PASS
const mySQLDBname = process.env.MYSQL_DB
const mySQLServer = process.env.MYSQL_SERVER

var mysql = require('mysql2');
var connection = mysql.createConnection({
    host: mySQLServer,
    user: mySQLUser,
    password: mySQLPass,
    database: mySQLDBname
});

// connection.connect((err) => {
//     if (err == null)
//         console.log('Good MySQL Connection');
//     else
//         console.log(err);
// });
// let sql = "select * from t_products";
// connection.promise().query(sql).then((results, fields) => {
//     console.log(results[0]);
// });

connection.end();



app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const productsRoutes = require('./api/v1/routes/products');
const ordersRoutes = require('./api/v1/routes/orders');
const categoryRoutes = require('./api/v1/routes/category');
app.use('/products', productsRoutes);
app.use('/orders', ordersRoutes);
app.use('/category', categoryRoutes);

app.use((req, res, next) => {
    const error = new Error(`Resource Not Found: ${req.originalUrl}`);
    error.status = 404;
    next(error);
});



module.exports = app;