import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='min-h-screen bg-blue-800 text-white w-[250px] flex flex-col gap-4 p-4 pt-10'>
      <Link to='create-products'>Create-products</Link>
      <Link to='admin-products'>All products</Link>
    </div>
  )
}

export default Sidebar