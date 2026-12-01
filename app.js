//adi hazzan sharbel jadoun
const express = require('express');
const path = require('path');
const fs = require('fs');

// Load HTML files at startup
const html1 = fs.readFileSync(__dirname + '/html1.html', 'utf-8');
const html2 = fs.readFileSync(__dirname + '/html2.html', 'utf-8');

const app = express();
const port = 3000;

// Middleware functions that log messages and continue the chain
const hello1Middleware = (req, res, next) => {
    console.log('Hello1');
    next();
};

const hello2Middleware = (req, res, next) => {
    console.log('Hello2');
    next();
};

// Serve html1 for /user routes
app.use('/user/', hello1Middleware, hello2Middleware, (req, res) => {
    res.send(html1);
});

// Serve html2 for all other routes
app.use(hello1Middleware, hello2Middleware, (req, res) => {
    res.send(html2);
});

// Start the server
app.listen(port, () => {
	console.log(`The application is running on port ${port}`);
});