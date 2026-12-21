// Import Expressjs Framework
import express from "express";
// Import the Port from Config
import { PORT, mongoDBURL } from "./config.js";
// Import Mongoose
import mongoose from "mongoose";
// Import Cors
import cors from "cors";

// Import Router for Books
import bookRoutes from "./routes/bookRoutes.js";

// Connect to database
mongoose
  .connect(mongoDBURL)
    .then(() => {
      console.log("Connected to MongoDB database");

    })
    .catch((error) =>{
      console.log(error);
    });


// Define a variable for Express
const app = express();

// CORS POLICY
// Cross Origin Resource Sharing
// CORS Error: Access to XMLHttpRequest at 'http://localhost:5555/books' from origin 'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.


// Middleware for handling CORS POLICY
// Option 1: Allow All Origins with Default of cors(*)
app.use(cors());

// Option 2: Allow Custom Progins
// app.use(
//   cors({
//     origin: 'http://localhost:3000',
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowedHeaders: ['Content-Type', 'Authorization'],
//   })
// );


// Middleware for parsing request body
app.use(express.json());



// Create your first HTTP Route using get method
app.get('/', (req, res) => {
  console.log(req);
  return res.status(234).send('Welcome to my first MERN Stack Project - BookStore');
});

app.use('/books', bookRoutes);



// Listen to a port
app.listen(PORT, () => {
  console.log(`Server is running and listening on port: ${PORT} !!!`);
});