import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import AdminProducts from './AdminProducts'
import Create from './Create'



const Admin = () => {
  return (
    <div className='flex'>
      <Sidebar />
      <div>
        <Routes>
        <Route path='create-products' element={<Create />}/>
        <Route path='admin-products' element={<AdminProducts/>}/>
        </Routes>

      </div>
    </div>
  )
}

export default Admin