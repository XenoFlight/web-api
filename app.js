const express = require('express');
const morgan = require('morgan');
const app = express();
const mongoose = require('mongoose');
// const mongoUser = process.env.MONGO_USER;
// const mongoPass = process.env.MONGO_PASS;
// const mongoServer = process.env.MONGO_SERVER;

const mysqlUser = process.env.MYSQL_USER
const mysqlPass = process.env.MYSQL_PASS

// const mongoConnstr = `mongodb+srv://${mongoUser}:${mongoPass}@${mongoServer}/?appName=Ecomm`;

// mongoose.connect(mongoConnstr).then(()=>{
//     console.log('Conneced to Mongo')
// });


var mysql      = require('mysql2');
var connection = mysql.createConnection({
  host     : 'localhost',
  user     : mysqlUser,
  password : mysqlPass,
  database : 'ecommdb'
});
 
connection.connect();
 
connection.query('SELECT 1 + 1 AS solution', function (error, results, fields) {
  if (error) throw error;
  console.log('The solution is: ', results[0].solution);
});
 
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



module.exports=app;