import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <>
    <header>
      <nav>
        <div>
          Navbar
        </div>
        <div>
          <Link to="/" className='links'>Home</Link>
          <Link to="/about" className='links'>About</Link>
          <Link to="/contact" className='links'>Contact</Link>
          
        </div>
      </nav>
    </header>
    </>  )
}

export default Navbar