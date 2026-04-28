import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

let UserRegister = () => {


    let navigate =  useNavigate();
    let [state, setState] = useState({
        user: {
            username: "",
            password: "",
            cfmPassword: '',
            email: '',
            term : false
        } 
    })
        
    
    let [errors, setErrors] = useState({})

    let [msg, setMsg] = useState("");


    let updateInput = (event) => {
         setState((prevState) => ({
             user: {
            ...prevState.user,
            [event.target.name] : event.target.value
           }
        }))
    }

    let updateTerm = (event) => {
         setState((prevState) => ({
             user: {
            ...prevState.user,
                 [event.target.name]: event.target.checked
           }
        }))
    }

    let validateForm = () => {
        
        let tempErro = {};
         let {username, password, cfmPassword , email} = state.user;  //object destructuring

        if (!username.trim())  //true : if username is empty
            tempErro.username = "Username is required";
        
        const passwordRegx = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

          if (!password.trim())  //true : if password is empty
            tempErro.password = "Password is required";
        else if (!passwordRegx.test(password))
            tempErro.password = "Pasword must include uppercase letter, number and special character";   
        
          if (!cfmPassword)  //true : if password is empty
            tempErro.cfmPassword = "Please confirm your Pasword";
        else if (cfmPassword !== password)
            tempErro.cfmPassword = "Pasword do not match";  
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email)  //true : if password is empty
            tempErro.email = "Email is required";
        else if(!emailRegex.test(email))
            tempErro.email = "Invalid Email Format";  


        setErrors(tempErro);

        return Object.keys(tempErro).length === 0; 
    }


    let dataUrl = "http://localhost:9090/user/register";

    let registerUser = (user) => {
        return axios.post(dataUrl, user)
    }

    let submiteRegister = async(e) => {
        e.preventDefault();

        if (validateForm()) {
            try {
                await registerUser(state.user)
                console.log( "Register Form data ::" , state.user);                
                setMsg("Registration Successfull!!!!")
                alert('Registration Successfull!!!!')
            } catch (error) {
                setMsg("Registration Failed. Please try again")
            }

            navigate("users/login/")
        }
    }

    return (
        <React.Fragment>
            {/* <pre>{JSON.stringify(state.user) }</pre> */}
            <div className="container mt-3">
                <div className="row">
                    <div className="col-md-4">
                        <div className="card bg-light mt-2">
                            <div className="card-header bg-primary">
                                <h3 className="text-danger">Admin Register</h3>
                            </div>

                            <div className="card-body">
                                <form action=""  onSubmit={submiteRegister}>
                                    <div className="form-group mb-3">
                                        <input
                                            name="username"
                                            value={state.user.username}
                                             onChange={updateInput} 
                                            type="text" placeholder="Username" className="form-control" />
                                        
                                        {errors.username && (
                                            <span className="text-danger">{errors.username}</span>
                                         )}
                                    </div>
                                     <div className="form-group mb-3">
                                        <input
                                         name="password"
                                            value={state.user.password}
                                             onChange={updateInput} 
                                            type="password" placeholder="Password" className="form-control" />
                                        
                                         {errors.password && (
                                            <span className="text-danger">{errors.password}</span>
                                         )}
                                    </div>

                                     <div className="form-group mb-3">
                                        <input
                                             name="cfmPassword"
                                            value={state.user.cfmPassword}
                                             onChange={updateInput} 
                                            type="password" placeholder="CfmPassword" className="form-control" />
                                        
                                         {errors.cfmPassword && (
                                            <span className="text-danger">{errors.cfmPassword}</span>
                                         )}
                                    </div>
                                     <div className="form-group mb-3">
                                        <input
                                         name="email"
                                            value={state.user.email}
                                             onChange={updateInput} 
                                            type="email" placeholder="Email Id" className="form-control" />
                                         {errors.email && (
                                            <span className="text-danger">{errors.email}</span>
                                         )}
                                    </div>
                                     <div className="form-group m-3">
                                        <input
                                             name="term"
                                            value={state.user.term}
                                             onChange={updateTerm} 
                                            type="checkbox" placeholder="Email Id" className="form-form-check" />
                                        &nbsp; <label>Accept Terms</label>
                                    </div>
                                     <div className="form-group mt-2 p-3">
                                        <input type="submit"   className="btn btn-primary btn-sm"/>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    </React.Fragment>)
}

export default UserRegister;