import React, { useState } from 'react';
import BackBtn from '../components/BackBtn';
import Spinner from '../components/Spinner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from "notistack";



const CreateBook = () => {

  const [title, setTitle] = useState({});
  const [author, setAuthor] = useState({});
  const [publishYear, setPublishYear] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { enqueueSnackbar } = useSnackbar();

  const handleSaveBook = () => {
    const data = {
      title,
      author,
      publishYear,
    };

    setLoading(true);
    axios
    .post('http://localhost:5555/books/add-book/', data)
    .then(() => {
      setLoading(false);
      enqueueSnackbar("Book Created Successfully", { variant: 'success'}); 
      navigate('/');
    })
    .catch((error) => {
      setLoading(false);
      enqueueSnackbar("Error", { variant: 'error'}); 
      // alert("An error occured, Please Check Console!");
      console.log(error);
    });
  };

  return (
    <div className="p-4">
      <BackBtn />
      <h1 className='text-3xl my-4'> Create A New Book </h1>

      {loading ? <Spinner /> : "" }

      <div className="flex flex-col gap-6 border-2 border-sky-400 rounded-xl w-[600px] p-4 mx-auto">
        <div className='text-start'>
          <label className='text-xl text-gray-500'> Title </label>
          <input
          type="text"
          // value={title}
          placeholder="Enter Book Title"
          className="py-2 px-4 w-full border-2 border-gray-500 rounded-md"
          onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className='text-left'>
          <label className='text-xl mr-4 text-gray-500'> Author </label>
          <input
          type="text"
          // value={author}
          placeholder="Enter Book Author"
          className="py-2 px-4 w-full border-2 border-gray-500 rounded-md"
          onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <div className='text-start'>
          <label className='text-xl mr-4 text-gray-500'> Publish year </label>
          <input
          type="number"
          value={publishYear}
          placeholder="Enter Book Publish Year"
          className="py-2 px-4 w-full border-2 border-gray-500 rounded-md"
          onChange={(e) => setPublishYear(e.target.value)}
          />
        </div>

        <button className='p-2.5 text-white bg-sky-300 hover:bg-sky-400 transition duration-200 rounded-md' onClick={handleSaveBook}>
          Save Book
        </button>
      </div>
    </div>
  )
}

export default CreateBook;