import React from 'react'
// import '.App.css'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from './views/Home'
import About from './views/About'
import Cart from './views/Cart'
import Contact from './views/Contact'
import Details from './views/Details'
import Navbar from './component/Navbar'
import AddProduct from './views/AddProduct'


  function App() {
    return (
      <>
        <Router>
          <Navbar/>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/cart' element={<Cart/>}/>
            <Route path='/contact' element={<Contact/>}/>
            <Route path='/details/:id' element={<Details/>}/>
            <Route path='/addproduct' element={<AddProduct/>}/>
          </Routes>
        </Router>
      </>
    )
  }
  
  export default App
  