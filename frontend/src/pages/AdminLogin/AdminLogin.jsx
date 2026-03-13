import React from 'react'
import "./AdminLogin.css";
import { useDispatch, useSelector } from "react-redux";
import { useState} from 'react';
import { useNavigate } from "react-router-dom";
import { AdminLoginPage } from '../../redux_toolkit/adminSlice';
import { useEffect } from 'react';
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";


const AdminLogin = () => {

  const {loading , error, isAuthenticated} = useSelector((state) => state.adminAuth)
  const [email , setEmail] = useState("")
  const [pass , setPass] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!email || !pass) {
    return toast.error("Please fill all fields");
  }

  try {
    await dispatch(AdminLoginPage({ email, pass })).unwrap();
    // toast.success("Login successfully");
  } catch (err) {
    toast.error(err || "Login failed");
  }
};

useEffect(() => {
  if (isAuthenticated) {
    navigate("/admin/dashboard");
  }
}, [isAuthenticated]);

  return (
    <>
    <div className="container">
        <div className="main-body">
            <div className="top">
             
               <div className="text-top">
                 <div className="left">
                <h1>ADMIN</h1>
                </div>
                <div className="right">
                  <h1>LOGIN</h1>
                </div>
               </div>
                <div className="text-bottom">
                <p>Access administrative dashboard</p>
                </div>
              

            </div>
            <div className="bottom">
                 
                    <div className="header">
                      <h2 className='login-h2'>Log In</h2>
                      <p className='login-p'>Enter your credentials to continue</p>
                    </div>

                      <form onSubmit={handleSubmit} noValidate>
                      <div className="form-group">
                      <label htmlFor="">EMAIL</label>
                      <input
                       type="email" 
                       value={email}
                       onChange={(e) => setEmail(e.target.value)}
                       
                       />
                    </div>

                      <div className="form-group">
                      <label htmlFor="">PASSWORD</label>
                      <input 
                      type="password"
                      color='#fff'
                      value={pass} 
                      onChange={(e) => setPass(e.target.value)}/>
                    </div>

                  <button type="submit" className="btn" disabled={loading}>
                    {loading ? <ClipLoader size={20} color="#000" />  : 'SIGN IN'}
                  
                  </button>
              </form>
                  <small>🔒 Secure admin access with encryption</small>
            </div>
        </div>
    </div>
    
    </>
  )
}

export default AdminLogin