import React from 'react'
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';

const PublicLayout = () => {
  return (
    <div className='container mx-auto'>
      <Header />
      <Outlet />
    </div>
  )
}

export default PublicLayout;