import React, { useState } from 'react'
import Navbar from '../component/Navbar'
import { setUsers } from '../slice/userSlice'
import { useDispatch } from 'react-redux'


const Home = () => {

  const dispatch = useDispatch();


  const [formdata,setFormData] = useState({
    name:"",
    age:"",
    email:"",
    contact:""
  })


  const handleChange = (e)=>{

    const{name,value}= e.target;

    setFormData((currInp) => {
      return{
      ...currInp,
      [name]:value,
      }
    });

    // console.log({[name]:value})

  }

  const addUsers = (e) => {
    e.preventDefault()
    dispatch(setUsers(formdata))
    setFormData({ name: "", age: "", email: "", contact: "" })
  }

  
  return (
    <>
     <Navbar/>
    <div>Home</div>
    <form action="">
      <label htmlFor="">Name</label>
      <br />
      <input type="text" name='name' value={formdata.name} onChange={handleChange}/>
      <br />
      <label htmlFor="">Age</label>
      <br />
      <input type="number" name='age' value={formdata.age} onChange={handleChange}/>
      <br />
      <label htmlFor="">Email</label>
      <br />
      <input type="text" name='email' value={formdata.email} onChange={handleChange} />
      <br />
      <label htmlFor="">Contact</label>
      <br />
      <input type="text" name='contact' value={formdata.contact} onChange={handleChange} />
      <br />
      <button onClick={addUsers}>Add</button>
    </form>
    </>
   
  )
}

export default Home