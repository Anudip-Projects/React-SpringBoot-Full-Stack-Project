import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";



let Navbar = () => {



let [isLoggedIn, setIsLoggedIn] = useState(false);


useEffect(() => {

  //function to check login status

  let checkLogin = () => {
    let user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  }

  //raising the event : to check user login or not
  window.addEventListener("storage", checkLogin);

  //cleanup logic
  return () => {
    window.removeEventListener("storage",checkLogin)
  }

  checkLogin();
}, [])

  let navigate = useNavigate();

  let handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false)
    navigate("users/login")
  }
    return (
        <React.Fragment>
            <React.Fragment>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
                        <Link className="navbar-brand" to="/">Bigbasket</Link>
                        
   
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to="/products/list">Product</Link>
        </li>
                  {isLoggedIn && (
                     <li className="nav-item">
          <Link className="nav-link active" to="/products/admin">Admin</Link></li>   
       )}    
              </ul>
              
              <ul className= "navbar-nav ms-auto">                
              
                  {!isLoggedIn ? (
                    <>
                       <li className='nav-item'>
                  <Link to="/users/register"  className='nav-link active'>Register</Link>
                </li>

                 <li className='nav-item'>
                  <Link to="/users/login"  className='nav-link active'>Login</Link>
                </li>
                    </>
                  ) : (<li><button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>Logout</button></li>)}
              </ul>
    </div>
  </div>
</nav>
      </React.Fragment>
    </React.Fragment>)
}

export default Navbar;