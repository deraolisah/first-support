import { ArrowLeft } from 'lucide-react';
import React from 'react';
import { Link } from "react-router-dom";
// import { BsArrowLeft } from "react-icons/bs";

const BackBtn = () => {
  return (
    <div className='flex'>
      <Link to="/" className='bg-sky-800 text-white px-4 py-1 rounded-lg w-fit'>
        {/* <BsArrowLeft className="text-2xl" /> */}
        <ArrowLeft size={18} strokeWidth={1.5} />
      </Link>
    </div>
  )
}

export default BackBtn;