import React from 'react'
import { useSelector } from 'react-redux'

const Navbar = () => {


  const {taskList} = useSelector((state)=>state.task)
  return (
    <>
    <h1 className='text-center my-4 text-primary'>Task Management</h1>
    <p className='text-center lead'>{`Currently ${taskList.length} Task pending`}</p>
    </>
  )
}

export default Navbar