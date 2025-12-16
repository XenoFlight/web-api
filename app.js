const express=require('express');
const app=express();
const mongoose = require('mongoose');

const mongoConnstr = `mongodb+srv://xeno:12121212@@ecomm.vjrpf1n.mongodb.net/?appName=Ecomm`;

mongoose.connect(mongoConnstr).then(()=>{
    console.log('Conneced to Mongo')
});

const productsRoutes = require('./api/v1/routes/products');
const ordersRoutes = require('./api/v1/routes/orders');
const categoryRoutes = require('./api/v1/routes/category');



app.use('/products', productsRoutes);
app.use('/orders', ordersRoutes);
app.use('/category', categoryRoutes);



app.all('*' , (req,res)=>{
    return res.status(404).json({msg:"Not Found 404"})
});



module.exports=app;