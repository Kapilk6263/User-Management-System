import React from 'react'
import AllUsers from './components/AllUsers'
import ManageUser from './components/ManageUser'
import UserInfo from './components/UserInfo'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";


const App = () => {
  return (
   <Router>
    <div className='main-div'>
      <h1>User Management System</h1> 
       <nav>
        <Link to='/' >Home</Link>
        <Link to='/add' >Add user</Link>
       </nav>


       <Routes>
        <Route path='/' element={<AllUsers/>} />
        <Route path='/add' element={<ManageUser/>}/>
        <Route path='/edit/:id' element={<ManageUser/>} />
        <Route path='/user/:id' element={<UserInfo/>} />
       </Routes>
    </div>
    </Router>
  )
}

export default App
