const express = require('express');
const app = express();

// creating a empty array to store the data.

const notes = [];

// middleware to parse JSON bodies
app.use(express.json());

app.post('/notes', (req, res) => {

     req.body 

     console.log(req.body);


     res.status(201).json({ message: 'Note created successfully' });
});



module.exports = app; // export the app object so that it can be used in other files, such as server.js



// create your server here

