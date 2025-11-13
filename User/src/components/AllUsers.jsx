import React, { useEffect, useState } from 'react'
import axios from "axios";
import { Link } from "react-router-dom";

const AllUsers = () => {

    const[users,setUsers]=useState([]);
    const[getting,setgetting]=useState(true);
    const[error,setError]=useState("");


    useEffect(()=>{
         axios.get("https://jsonplaceholder.typicode.com/users")
         .then((res)=>{
            setUsers(res.data);
            setgetting(false);
         })
         .catch(()=>{
            setError("Problem to fetch in data");
            setgetting(false);
         })
    },[]);
  
     const handleDelete=(id)=>{
        axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(()=>{
            setUsers(users.filter((k)=> k.id !=id));
        })
        .catch(()=>alert("Error deleting user"))
     };
    
    if(getting) return <p>getting users...</p>;
    if(error) return <p>{error}</p>;


  return (
    <div>
       
       <h2>All USers </h2>
{users.map((user) => (
        <div key={users.id} className="user-ka-card">
          <p>
            <strong>{user.name}</strong> <br />
            {user.email} <br />
            {user.phone}
          </p>
          <Link to={`/user/${user.id}`}>View</Link> |{" "}
          <Link to={`/edit/${user.id}`}>Edit</Link> |{" "}
          <button onClick={() => handleDelete(user.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default AllUsers
