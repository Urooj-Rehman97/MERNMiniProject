import React from 'react'
import { useNavigate } from 'react-router'

const Dashboard = () => {
    const navigate = useNavigate()
    const logout = ()=>{
        localStorage.removeItem("token")
        localStorage.removeItem("UserName")
        navigate("/login")
    }
  return (
    <div>
      <h1>Admin Dashboard...</h1>
      <button className='btn btn-info' onClick={logout}>Logout</button>
    </div>
  )
}

export default Dashboard
