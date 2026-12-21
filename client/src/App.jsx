import React, { useEffect} from 'react';
import './App.css';
// import axios from "axios";
import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home.jsx";
import CreateBook from "./pages/CreateBook.jsx";
import ShowBook from "./pages/ShowBook";
import EditBook from "./pages/EditBook";
import Deletebook from "./pages/DeleteBook";

function App() {
  
  // useEffect(() => {
  //   axios.get('http://localhost:5555/').then(
  //     response => console.log(response)
  //   )
  // }, []);

  return (
    <div className='app'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/books/create' element={<CreateBook />} />
        <Route path='/books/details/:id' element={<ShowBook />} />
        <Route path='/books/edit/:id' element={<EditBook />} />
        <Route path='/books/delete/:id' element={<Deletebook />} />
      </Routes>
    </div>
  )
}

export default App;