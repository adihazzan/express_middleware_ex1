const express = require('express');
// const html = require('html')
// const logger = require('./logger');
const path = require('path');
const fs = require('fs');


const html1 = fs.readFileSync(__dirname+'/html1.html','utf-8');
const html2 = fs.readFileSync(__dirname+'/html2.html','utf-8');
const app = express();
const port = 3000;

const hello1Middleware = (req, res, next) => {
    console.log('Hello1');
    next();
};

const hello2Middleware = (req, res, next) => {
    console.log('Hello2');
    next();
};

app.use('/user/',hello1Middleware,hello2Middleware,(req,res)=>{
    res.send(html1);
});
app.use(hello1Middleware,hello2Middleware,(req,res)=>{
    res.send(html2);
});


// Start the server
app.listen(port, () => {
	console.log(`The application is running on port ${port}`);
});