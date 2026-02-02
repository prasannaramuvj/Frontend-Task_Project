import React from 'react'
import Navbar from '../component/Navbar'
import { useSelector } from 'react-redux'

const About = () => {
  const user = useSelector((state)=>state.userInfo.users);


  console.log(user)

  
  return (
    <>
    <Navbar/>
    <div>About</div>
    {user?.map((user,index)=>{
      return(
        <div key={index}>
          <div className="user name">{user.name}</div>
          <div className="user name">{user.age}</div>
          <div className="user name">{user.email}</div>
          <div className="user name">{user.contact}</div>


        </div>
      )
    })}
    </>
    
  )
}

export default About