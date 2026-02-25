import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Products from './pages/Products'
import Admin from './pages/Admin'
import Home from './pages/Home'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import ProductDetails from './pages/ProductsDetail'

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/products' element={<Products />} />
        <Route path='/admin/*' element={<Admin />} />
        <Route path='/products/:id' element={<ProductDetails />} />

      </Routes>


      <ToastContainer position="top-right" autoClose={3000} />

    </Router>
  )
}

export default App