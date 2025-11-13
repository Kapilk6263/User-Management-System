import React, { useEffect, useState } from 'react'
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";


const ManageUser = () => {


 const [user ,setUser]=useState({name:"",email:"",phone:""});
 const {id}=useParams();
 const navigate=useNavigate();

 useEffect(()=>{
    if(id){
        axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res)=> setUser(res.data))
        .catch(()=>alert("Unable to load details"));
    }
 },[id]);

   const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      axios
        .put(`https://jsonplaceholder.typicode.com/users/${id}`, user)
        .then(() => {
          alert("User updated successfully!");
          navigate("/");
        })
        .catch(() => alert("Update failed"));
    } else {
      axios
        .post("https://jsonplaceholder.typicode.com/users", user)
        .then(() => {
          alert("User created successfully!");
          navigate("/");
        })
        .catch(() => alert("Failed to create user"));
    }
  };



  return (
    <div>
      <h2>{id ? "Edit User" : "Add User"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={user.name}
          onChange={handleChange}
          placeholder="Enter name"
          required
        />
        <input
          name="email"
          value={user.email}
          onChange={handleChange}
          placeholder="Enter email"
          required
        />
        <input
          name="phone"
          value={user.phone}
          onChange={handleChange}
          placeholder="Enter phone"
          required
        />
        <button type="submit">{id ? "Update" : "Create"}</button>
      </form>
    </div>
  )
}

export default ManageUser
