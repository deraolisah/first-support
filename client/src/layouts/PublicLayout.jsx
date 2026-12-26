import React from 'react'
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PublicLayout = () => {
  return (
    <div>
      <Header />

      <div className='container mx-auto'>
        <Outlet />
      </div>
      
      <Footer />
    </div>
  )
}

export default PublicLayout;