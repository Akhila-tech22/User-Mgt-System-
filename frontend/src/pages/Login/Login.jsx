import { useNavigate } from 'react-router-dom'
import './Login.css'
import React, { useEffect } from 'react'
import { useState } from 'react';
import { userLogin } from '../../redux_toolkit/userSlice';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';


const Login = () => {
    const navigate = useNavigate();

    const [email , setEmail] = useState("");
    const [pass, setPass] = useState("");
    const dispatch = useDispatch();

    const {isAuthenticated } = useSelector((state) => state.userRegister)

    
    const handleLogin = async (e) => {
     e.preventDefault();
        if(!email || !pass) {
            toast.error("Require all fields")
            return;
        }
        try{
            await dispatch(userLogin({email, pass})).unwrap()
            // toast.success("Login Successfully")
        
        }catch(error) {
             toast.error(error || "Login failed");
        }
        
    }

    useEffect(() => {
        if(isAuthenticated) {
            navigate('/user/home')
        }
    }, [isAuthenticated])


  return (
    <div className="login-body">
        <div className="login-main">
            <div className="login-top">
            <h1>User Management</h1>
            <h2>Sign in to your account</h2>
            </div>
            <div className="login-bottom">
                <h1>LOGIN</h1>
                <form onSubmit={handleLogin} noValidate>
                    <div className="login-form">
                        <label>Email</label>
                        <input
                         type='email'
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                          placeholder='Enter your email'
                          ></input>
                    </div>

                     <div className="login-form">
                        <label>Password</label>
                        <input 
                      type= "password"
                      value={pass}
                      onChange={(e) => setPass(e.target.value)}
                       placeholder='Enter your Password'
                       ></input>
                    </div>
                    
                    <button type='submit' className='login-btn'>SIGN In</button>

                    <h3 onClick={() => navigate('/user/register')}>Don't have an account? Sign In</h3>
                </form>

            </div>
            <p className='login-p'>Secure login with industry-standard encryption</p>
        </div>
    </div>
  )
}

export default Login