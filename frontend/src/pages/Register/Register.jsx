import { useState } from "react";
import "./Register.css";
import { toast } from "react-toastify";
import { userRegister } from "../../redux_toolkit/userSlice";

import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Register = () => {

  const [name , setName] = useState("")
  const [email , setEmail] = useState("")
  const [pass, setPass] = useState("")
  const navigate = useNavigate();

  const {error, isAuthenticated , loading} = useSelector((state) => state.userRegister)
  const dispatch = useDispatch();


  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!name || !email || !pass) {
      toast.error("Please fill all fields")
      return;
    }
    try{
      await dispatch(userRegister({name , email, pass})).unwrap()

    }catch(error) {
      toast.error(error || "Register failed");
    }

  }

  useEffect(() => {
    if(isAuthenticated) {
      navigate("/user/home")
    }
  } , [isAuthenticated])

  return (
    <div className="register-body">
    <div className="register-main">
        <div className="main-top">
            <h1>User Management</h1>
            <small>Create your Account</small>
        </div>

        <div className="main-bottom">
            <h1>REGISTER</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-register">
                    <label>USERNAME</label>
                    <input
                     type="text" 
                     placeholder="username"
                     value={name}
                     onChange={(e) => setName(e.target.value)}
                     ></input>
                </div>

                  <div className="form-register">
                    <label>EMAIL</label>
                    <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email"
                    ></input>
                </div>

                  <div className="form-register">
                    <label>PASSWORD</label>
                    <input 
                    type="password"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                     placeholder="password"
                     ></input>
                </div>

                  <button  type="submit" className="register-btn">SIGN UP </button>
                  <h2 onClick={() => navigate('/user/login')}>You have an account? Sign in</h2>
            </form>
           
        </div>
         <h3>Join thousands of users managing their accounts securely</h3>
    </div>


</div>
  )
}

export default Register