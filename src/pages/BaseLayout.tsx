import React from 'react'
import MainNavbar from '../components/Header/MainNavbar'
import Footer from '../components/Footer/Footer'
import { Outlet } from 'react-router-dom'

const MainLayout: React.FC = () => {
  return (
    <div className='min-h-screen flex flex-col'>
      <MainNavbar />
      <main className='flex-1 bg-gray-50'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
