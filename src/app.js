const express = require('express');
const app = express();

// creating a empty array to store the data.

const notes = [];

// middleware to parse JSON bodies
app.use(express.json());

app.post('/notes', (req, res) => {

   notes.push(req.body);         // this will push the data into the notes array.

     console.log(req.body);

 
     res.status(201).json({ message: 'Note created successfully' });
});


app.get('/notes/:index', (req, res) => {  
    const index = req.params.index
res.status(200).json(notes[index]);  // this will return the specific note based on the index provided in the request parameters.

})

app.get('/notes', (req, res) => {  
    res.status(200).json(notes); // this will return all the notes stored in the notes array.
});


app.delete('/notes/:index', (req, res) => {  //  delete the specific note based on the index provided in the request parameters.
    const index = req.params.index;
    
    delete notes[index]; // this will delete the specific note based on the index provided in the request parameters.

    res.status(200).json({ message: 'Note deleted successfully' });
})


// if you want get secific note then you can use index of the array to get that specific note.





module.exports = app; // export the app object so that it can be used in other files, such as server.js



// create your server here

