
import React from 'react'
import { useState } from 'react'

function Ternary() {


 let [count,setCount]= useState(0)

  function handleIncrease(){

   

    setCount((prev)=>prev+1)
  }
  return (
    <>
    <div>Conditonsl rendering - {count}</div>
    <button onClick={handleIncrease}>Increase</button>
    { count >10 ? (<p>count must be lower than 10</p>) :("")  }
    </>
  )
}

export default Ternary