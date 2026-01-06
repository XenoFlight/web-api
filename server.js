require('dotenv').config();
const http=require('http');
const app = require('./app');
const srv=http.createServer(app);
const port=process.env.SERVER_PORT;

srv.listen(port,()=>{
    console.log("Server is Running");
})