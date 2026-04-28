
import Navbar from './layout/Navbar';
import {Route, BrowserRouter as Router, Routes} from 'react-router-dom'
import  './App.css'

import CreateProduct from './product/CreateProduct';
import ProductAdmin from './product/ProductAdmin';
import ProductList from './product/ProductList';
import UpdateProduct from './product/UpdateProduct';
import UserRegister from './user/UserRegister';
import UserLogin from './user/UserLogin';
import Home from './layout/Home';
function App() {

  return (
    <div className="App">
      
      <Router>
        <Navbar></Navbar>
        <Routes>
          <Route path='/' element={<Home/>} />

          <Route path='/products/create' element={<CreateProduct/>} />
          <Route path='/products/admin' element={<ProductAdmin/>} />
           <Route path='/products/list' element={<ProductList/>}/>
          <Route path='/products/update/:id' element={<UpdateProduct/>} />
          

          <Route path='/users/register' element={<UserRegister/>} />
           <Route path='/users/login' element={<UserLogin/>}/>

        </Routes>
      </Router>
    </div>
  );
}

export default App;
