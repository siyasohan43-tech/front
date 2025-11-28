import React from 'react'
import{BrowserRouter as Router, Routes,Route,Link} from 'react-router-dom'
import Home from './components/Home'
import Products from './components/Products'
import AddProduct from './components/AddProduct'
const App = (props) => {
  return (
  
    <Router>


   <nav className='bg-gray-800 shadow-1g'>
     
    <div className='max-w-7x1 mx-auto px-4 sm:px-6 1g:px-8'>
      <ul
        className='flex space-x-6 py-4'>
          <li>
            <Link to="/" className='text-white hover:text-gray-300'>Home</Link>
            </li>
            <li>
             <Link to="/products" className='text-white hover:text-gray-300'>Products</Link>
            </li>
            <li>
               <Link to="/addproduct" className='text-white hover:text-gray-300'>Add Product</Link>
            </li>

         
      </ul>

     </div>
   </nav>
  
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/addProduct' element={<AddProduct/>}/>
      
    </Routes>

   </Router>
   
  )
}

export default App
