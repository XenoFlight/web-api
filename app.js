const express = require('express');
const morgan = require('morgan');
const app = express();
const mongoose = require('mongoose');
const mongoUser = process.env.MONGO_USER;
const mongoPass = process.env.MONGO_PASS;
const mongoServer = process.env.MONGO_SERVER;

const mongoConnstr = `mongodb+srv://${mongoUser}:${mongoPass}@${mongoServer}/?appName=Ecomm`;

mongoose.connect(mongoConnstr).then(()=>{
    console.log('Conneced to Mongo')
});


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