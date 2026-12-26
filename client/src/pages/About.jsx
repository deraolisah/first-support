import { useEffect, useState } from 'react';
import axios from "axios";
import  { useParams } from "react-router-dom";
import Spinner from '../components/Spinner';


const About = () => {

  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:5555/books/get-book/${id}`)
    .then((response) => {
      setBook(response.data);
      setLoading(false);      
    })
    .catch((error) => {
      console.log(error);
      setLoading(false);
    });
  }, []);

  return (
    <div className='py-4'>
      <h1 className='text-xl md:text-3xl'> About First Right Support </h1>

      {loading ? (
        <Spinner />
        ) : (
          ""
        )}  
    </div>
  )
}

export default About;