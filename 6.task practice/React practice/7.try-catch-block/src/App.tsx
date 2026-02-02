
import { useState } from 'react'
import './App.css'

function App() {

  interface LoginCredentials {
    email:string,
    password:string
  }
  interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
}

  const [data,setData] = useState({initialValue})

  return (
    <>
        <div>
          <form action="">
            <label htmlFor="">Name</label>
            <input type="text" />
            <br />
            <label htmlFor="">Password</label>
            <input type="text" />
            <br />\
          </form>
        </div>
    </>
  )
}

export default App
