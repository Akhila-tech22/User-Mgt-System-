import React from 'react'
import "./Dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from 'react';
import { useState } from 'react';
import { fetchData , addData, editData , deleteData} from '../../redux_toolkit/adminFetchData';
import { logout } from '../../redux_toolkit/adminSlice';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
   const { 
  dashboardData, 
  error,
  fetchDataLoading,
  addDataLoading,
  editDataLoading,
  deleteDataLoading
} = useSelector(state => state.dashboardAuth)

   const dispatch = useDispatch();
   const navigate = useNavigate();

    const [search , setSearch] = useState('');
    const [add, setAdd] = useState(false)
    const [name , setName] = useState("")
    const [email , setEmail] = useState('')
    const [pass, setPass] = useState("")
    const [edit, setEdit] =useState(false)
    const [item , setItem] = useState({})
    const [del, setDel] =useState(false)
    const [show , setShow] = useState({})
    const [showpop , setShowPop] = useState(false)

    const [currentPage, setCurrentPage] = useState(1);
const usersPerPage = 5;

// total users
const totalUsers = dashboardData?.length || 0;

// total pages
const totalPages = Math.ceil(totalUsers / usersPerPage);

// index calculation
const indexOfLastUser = currentPage * usersPerPage;
const indexOfFirstUser = indexOfLastUser - usersPerPage;

// sliced users
const currentUsers = dashboardData?.slice(indexOfFirstUser, indexOfLastUser);

    useEffect(() => {
        dispatch(fetchData(search))
    }, [search])
     
    const handleAddUser = async (e) => {
        e.preventDefault();

      if(!name || !email || !pass) {
        toast.error("Required All fields")
        return
      }

      try{
        await dispatch(addData({name , email ,pass})).unwrap()
         toast.success("Login successfully");
             setName("");
             setEmail("");
             setPass("");
        await dispatch(fetchData(search));
         setAdd(false)
      }catch(error) {
        toast.error(error || "Something went wrong!");
      }
    }

    const handleEdit = async (e) => {
        e.preventDefault();
        if(!item.name || !item.email) {
            toast.error("Required All Fields")
            return;
        }
        try{
       await dispatch(editData({
        id: item._id,
        name: item.name,
        email: item.email
        }))
        .unwrap()
        toast.success("edit user successfully")
        setEdit(false)
        setItem({})
        await dispatch(fetchData(search))

        }catch(error) {
            toast.error(error || "Something went wrong!");
        }
    }

    const closeEditModal = () => {
   setEdit(false)
   setItem({})
}

const handleDelete = async () => {
    try{
        await dispatch(deleteData({ id: show._id })).unwrap()
        toast.success("User delete successfully")
        setShow({})
        setDel(false)
    }catch(error) {
         toast.error(error || "Something went wrong!");
    }
}

  return (
    <>
    <div className="dash-container">
        <div className="dash-header">
            <h1 className='dash-h1'>Admin Dashboard</h1>
            <div className='dash-header-btn' onClick={() => setShowPop(true)} >Logout</div>
        </div>

        <div className="search-area">
            <input
            placeholder='Search users'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{color : '#000'}}
            ></input>
            <div className='addNew' onClick={() => setAdd(true)}>Add New User</div>
        </div>

    {add && 
    
     <div className="addModal">
            <div className="addModal-body">
                <h1 className='addModal-h1'>Add New User</h1>
                <form className= "addModal-from" action="">
                    <div className="addModal-grp">
                        <label style={{color : '#fff'}}>Name</label>
                        <input className='addModal-input'
                        value={name}
                        onChange={(e) => setName(e.target.value)}></input>
                    </div>

                     <div className="addModal-grp">
                        <label style={{color : '#fff'}}>Email</label>
                        <input className='addModal-input'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}></input>
                    </div>

                     <div className="addModal-grp">
                        <label style={{color : '#fff'}}>Password</label>
                        <input 
                        type='password'
                        className='addModal-input'
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}></input>
                    </div>

                    <div className="addModal-btn">
                        <div className="btn-cancel" onClick={() => setAdd(false)}>Cancel</div>
                        <div className="btn-addUser" onClick={handleAddUser}>{addDataLoading ? "Adding..." : "Add User"}</div>
                    </div>
                </form>
            </div>
        </div>
        
        }
       
        {edit && item._id &&
        
             <div className="addModal">
            <div className="editModal-body">
                <h1 className='addModal-h1'>Edit User</h1>
                <form className='addModal-from'>

                    <div className="addModal-grp">
                        <label>Name</label>
                        <input className= "addModal-input" type="text" value={item.name} 
                        onChange={(e) => setItem({...item , name : e.target.value})}/>
                    </div>

                        <div className="editModal-grp">
                        <label>Email</label>
                        <input className= "addModal-input" type="text"  value={item.email}
                        onChange={(e) => setItem({...item , email : e.target.value})}/>
                    </div>

                    <div className="addModal-btn ">
                        <div className="btn-cancel" onClick={closeEditModal}>Cancel</div>
                        <div className="btn-addUser" onClick={handleEdit}>{editDataLoading ? "Updating..." : "Update"}</div>
                    </div>
                </form>
            </div>
        </div>

        }

        {del && show._id && 
        
            <div className="addModal">
                <div className="deleteModal-body">
                    <h1 className="deleteModal-h1">
                        Delete Confirmation
                    </h1>
                    <p>Are you sure you want to delete {show.name} ? This action cannot be undone.</p>
                    <div className="delModal-btn">
                        <div className="btn-cancel" onClick={() => setDel(false)}>Cancel</div>
                        <div className="btn-deleteUser" onClick={handleDelete}>{deleteDataLoading ? "waiting..." : "Delete"}</div>
                    </div>

                </div>
            </div>
            }
    {showpop && 
    
            <div className="logout-body">
                <div className="logout-main">
                    <p>Do you want to Logout?</p>
                    <div className="logout-btn">
                        <div className="logout-no" onClick={() => setShowPop(false)}>No</div>
                        <div className="logout-yes" onClick={() => {dispatch(logout()); setShowPop(false); navigate("/admin/login", { replace: true });}}>Yes</div>
                    </div>
                </div>
            </div>
}

        <div className="dash-main-body">
            {fetchDataLoading ? (<p>Loading Users...</p>) : 
            (

                           <table>
                <thead>
                    <tr>
                        <th>S1</th>
                        <th>NAME</th>
                        <th>EMAIL</th>
                        <th>ROLE</th>
                        <th>ACTIONS</th>
                    </tr>
                </thead>

                <tbody>
                    
               {dashboardData && currentUsers.map((item, index) => (
  <tr key={item._id}>
    <td>{(currentPage - 1) * usersPerPage + index + 1}</td>
    <td>{item.name}</td>
    <td>{item.email}</td>
    <td>{item.role}</td>
    <td>
      <div className="btn-edit" onClick={() => {setEdit(true) , setItem({_id : item._id , name : item.name , email : item.email})}}>Edit</div>
      <div className="btn-delete" onClick={() => {setDel(true), setShow({_id : item._id, name : item.name})}}>Delete</div>
    </td>
  </tr>
))}                                   
                   
                </tbody>
            </table>
            )}
        </div>

       
            <div className="pagination">
  <button 
    disabled={currentPage === 1}
    onClick={() => setCurrentPage(prev => prev - 1)}
  >
    Prev
  </button>

  {[...Array(totalPages)].map((_, i) => (
    <button
      key={i}
      className={currentPage === i + 1 ? "active-page" : ""}
      onClick={() => setCurrentPage(i + 1)}
    >
      {i + 1}
    </button>
  ))}

  <button
    disabled={currentPage === totalPages}
    onClick={() => setCurrentPage(prev => prev + 1)}
  >
    Next
  </button>
</div>



    </div>
    </>
  )
}

export default Dashboard