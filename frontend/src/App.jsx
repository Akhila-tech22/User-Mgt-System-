import React from "react";
import { Route, Routes } from "react-router-dom";
import AdminLogin from "./pages/AdminLogin/AdminLogin";
import Dashboard from "./pages/Dashboard/Dashboard";
import { ToastContainer } from "react-toastify";
import Register from "./pages/register/register";
import "react-toastify/dist/ReactToastify.css";
import Login from "./pages/Login/Login";
import Home from "./pages/Home/Home";
import Profile from "./pages/Profile/Profile";


const App = () => {
  return (
    <>
      <ToastContainer theme="colored" />

      <Routes>
        {/* admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />

        {/* user */}
        <Route path="/user/register" element={<Register />} />
        <Route path="/user/login" element={<Login/>} />
        <Route path="/user/home" element={<Home />} />
        <Route path="/user/profile" element={<Profile/>} />
      </Routes>
    </>
  );
};


export default App;