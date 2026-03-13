import React, { useState } from 'react'
import './Home.css'
import { useNavigate } from 'react-router-dom'
import { logout } from '../../redux_toolkit/userSlice'
import { useDispatch } from 'react-redux'
const Home = () => {
  const user = JSON.parse(localStorage.getItem("user"))
  const navigate = useNavigate();
  const [pop, setPop] = useState(false)
  const dispatch = useDispatch();

  return (
    <div className="home-body">
        <div className="home-header">
            <h1>User Management System</h1>

            
           <div className="home-right">
            <button className='profile-home'><span onClick={() => navigate('/user/profile')}>Profile</span></button>
            <button className='home-logout'><span onClick={() => setPop(true)}>Logout</span></button>
        </div>
        </div>
           <hr/>

    

        <div className="home-main">

                 {pop && 
            <div className="logout-body">
                           <div className="logout-main">
                               <p style={{color :'black'}}>Do you want to Logout?</p>
                               <div className="logout-btn">
                                   <div className="logout-no" onClick={() => setPop(false)}>No</div>
                                   <div className="logout-yes" onClick={() => {dispatch(logout()); setPop(false); navigate("/user/login", { replace: true });}}>Yes</div>
                               </div>
                           </div>
                       </div>

           }


            <h1>Welcome Back, {user?.name}</h1>
            <p>Your personalized dashboard for managing your account</p>
        </div>
        <hr/>
        <footer>© 2024 User Management System. All rights reserved. Built with security and user experience in mind.</footer>
    </div>

    
  )
}

export default Home