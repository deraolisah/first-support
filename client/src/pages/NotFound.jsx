import React from 'react'
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className='h-screen flex flex-col items-center justify-center gap-2'>
      Page Not Found

      <Link to="/" className='bg-yellow py-2 px-4 rounded-lg'> Go Back </Link>
    </div>
  )
}

export default NotFound;