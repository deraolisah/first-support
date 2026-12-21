// Import Express framework
import express from "express";
// Import Book Model
import { Book } from '../models/bookModels.js';

// Define a variable to be the express router
const router = express.Router();



// HTTP Route to Save a new Book to Database
router.post('/add-book', async (req,res) => {
  try {
    if(!req.body.title || !req.body.author || !req.body.publishYear){
      return res.status(400).send({
        message: "Send all required fields: title, author publishYear",
      });
    }

    const newBook = {
      title: req.body.title,
      author: req.body.author,
      publishYear: req.body.publishYear,
    }

    const result = await Book.create(newBook);
    return res.status(201).send(result);
    
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ message: error.message });
  }
});


// HTTP Route to Get All Books from Database
router.get('/get-books', async (req,res) => {
  try {
    const allBooks = await Book.find({});
    return res.status(200).json({
      count: allBooks.length,
      data: allBooks
    });
    
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ message: error.message });
  }
});


// HTTP Route to Get a Single Book from Database
router.get('/get-book/:id', async (req,res) => {
  try {
    const id = req.params.id;
    // const { id } = req.params;

    const book = await Book.findById(id);

    if(!book){
      return res.status(404).send({ message: "Book not found" });
    }
    return res.status(200).json(book);
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ message: error.message });
  } 
});


// HTTP Route to Update a Book in Database
router.put('/update-book/:id', async (req,res) => {
  try {
    if(
      !req.body.title ||
      !req.body.author ||
      !req.body.publishYear
    ){
      return res.status(400).send({ message: 'Send all required filds: title, author, publishYear', });
    }
    
    const { id } = req.params;

    const result = await Book.findByIdAndUpdate(id, req.body);

    if(!result) {
      return res.status(404).send({ message: "Book not Updated" });
    }

    return res.status(200).send({ message: "Book Updated Succesfully" });
    
  } catch (error) {
    console.log(error.message)
    res.status(500).send({ message: error.message });
  }
});



// HTTP Route to Delete a Book from Database
router.delete('/delete-book/:id', async (req,res) => {
  try {
    const { id } = req.params;

    const result = await Book.findByIdAndDelete(id);

    if(!result) {
      return res.status(404).send({ message: "Book not found" });
    }
    return res.status(200).send({ message: "Book Deleted Succesfully" });
  } catch (error) {
    console.log(error.message)
    res.status(500).send({ message: error.message });
  }
});


export default router;