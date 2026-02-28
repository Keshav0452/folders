import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Collection from './pages/Collection'
import Login from './pages/Login'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import Orders from './pages/Orders'
import Home from './pages/Home'
import PlaceHolder from './pages/PlaceHolder'
import Product from './pages/Product'
import Navbar from './components/Navbar'
import About from './pages/About'

function App() {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <Navbar />
      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/about' element={<About />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<Login />} />
          <Route path='/place-holder' element={<PlaceHolder />} />
          <Route path='/orders' element={<Orders />} />
          <Route path='/product/:productId' element={<Product />} />
          <Route path='/collection' element={<Collection />} />
      </Routes>

    </div>
  )
}

export default App
