import React, { useEffect, useState } from 'react'
import './Profile.css'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout ,userEdit ,userUpload , removeUpload} from '../../redux_toolkit/userSlice'
import { toast } from "react-toastify";


const Profile = () => {


    
    const user = JSON.parse(localStorage.getItem("user"))
   const imgUrl = useSelector((state) => state.userRegister.imgUrl)
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [pop, setPop] = useState(false)
    const [edit , setEdit] = useState(false);
    const [name , setName] = useState("")
    const [email ,setEmail] = useState("")




    const handleEdit = async (e) => {
        e.preventDefault();
          if(!name || !email) {
                toast.error("Something Missing!")
                return;
            }
        try{
        await dispatch(userEdit({name , email , id : user._id})).unwrap()
          toast.success('Edit profile sucessfully')
          setEdit(false)

        }catch(error) {
            toast.error(error || "Something Wrong!")
        }

    }

   const handleImg =async (e) => {
   
    const file = e.target.files[0];

    if(!file) {
        toast.error("File Missing!")
        return;
    }

    const formData = new FormData();
    formData.append("image", file)
    formData.append("id", user._id)

    try{
        const data = await dispatch(userUpload({formData})).unwrap()
        toast.success("Img Uploaded Successfully")
    }catch(error) {
        toast.error(error || "Something Wrong!")
    }
   }

   const cancelImg = async () => {
    

    try{
        console.log(user)
        await dispatch(removeUpload({id : user._id})).unwrap();
        toast.success("Image Remove Successfully")
    }catch(error) {
        toast.error(error || "Something Wrong!")
    }
   }

  return (
    <div className="profile-body">
     <div className="profile-top">
       <h1>
        <i className="fa-solid fa-arrow-left" onClick={() => navigate('/user/home') }></i> Back to Home
    </h1>
    <button className='profile-logout' onClick={() => setPop(true)}>Logout</button>
</div>
<hr/>


        <div className="profile-main">
            <h1>Your Profile</h1>
            <p>Manage your account information and settings</p>
            <div className="profile-account">
                    <div className="pro-top">
                        <h2>Account Details</h2>
                    </div>
                
            <div className="pro-bottom">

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

                                <div className="account-left">
                    <p>PROFILE PICTURE</p>
                    <div className="letter-div">
                      {imgUrl ? (
      <img src={`http://localhost:3001${imgUrl}`} alt="profile" />
    ) : (
      <span>{user.name.charAt(0)}</span>
    )}
        </div>
                  
                    <div className="left-one" onClick={() => {
                        if(imgUrl) {
                            cancelImg();
                        } else{
                            document.getElementById('input-field').click()
                        }
                     }}>

                        {imgUrl ? 'cancel Image': 'Upload An Image' }
                    </div>

                    <input 
                    type='file'
                    id='input-field'
                    style={{display : 'none'}}
                    onChange={handleImg}/>
                </div>

                <div className="account-right">
                    <h2>USER INFORMATION</h2>

                  {edit && 
                    <form onSubmit={handleEdit}>
                        <div className="form-edit">
                            <label>NAME</label>
                            <input
                            value={name}
                             type='text'
                             onChange={(e) => setName(e.target.value)}
                             />
                            </div>    

                          <div className="form-edit">
                            <label>Email</label>
                            <input
                             type='Email'
                             value={email}
                             onChange={(e) => setEmail(e.target.value)}
                             />
                            </div>  

                            <div className="edit-btn">
                                <button type='submit'  className='edit-save'>Save Changes</button>
                                <button type='button' className='edit-can' onClick={() => setEdit(false)}>cancel</button>
                                </div>       
                        
                    </form>
                    }

                    {!edit && (
        <>
            <div className="pro-div">
            <h2>Name</h2>
            <small>{user.name}</small>
            </div>

            <div className="pro-div">
            <h2>EMAIL</h2>
            <small>{user.email}</small>
            </div>

            <button
            className="edit-profile"
            onClick={() => {setEdit(true) 
                setName(user.name)
             setEmail(user.email)}}
            >
            Edit Profile
            </button>
        </>
)}

                </div>

            </div>
            </div>
        </div>
    </div>
  )
}

export default Profile