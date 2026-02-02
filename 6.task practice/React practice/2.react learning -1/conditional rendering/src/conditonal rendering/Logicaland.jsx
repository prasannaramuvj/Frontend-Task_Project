import React from 'react'
import { useState } from 'react'

function Logicaland() {


  let [count ,setCount] = useState(0)

  function handleincrement(){

    setCount((prev)=>prev+1)
  }

  return (

    <>
    <div>Logical and {count}</div>
    <button onClick={handleincrement}>Increment</button>
    { count >= 20 && <p> hello count </p>}
    </>
  )
}

export default Logicaland