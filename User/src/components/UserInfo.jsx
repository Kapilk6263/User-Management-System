import React ,{useEffect,useState}from 'react'
import axios from "axios";
import { useParams } from "react-router-dom";


const UserInfo = () => {
   const {id}=useParams();
   const [user,setUSer]=useState(null);

   useEffect(()=>{
    axios
   .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setUser(res.data))
      .catch(() => alert("Error fetching user info"));
   },[id]);
   

 if(!user)return <p>getting...</p>;



  return (
    <div className='user-detail-container'>
        <h3>{user.name}</h3>

      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
      <p>
        <strong>Website:</strong> {user.website}
      </p>
    </div>
  )
}

export default UserInfo
