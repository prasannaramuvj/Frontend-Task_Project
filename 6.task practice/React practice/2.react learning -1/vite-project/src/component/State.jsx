import React from 'react'
import { useState } from 'react';

function State() {

  // let count = 0;


  function statefunction(){
    console.log("100");

    return 100
  }

  let [count , setCount] = useState(0);
  // let [update, setUpdate] = useState(()=>{ return statefunction() })
  let [update, setUpdate] = useState( statefunction)
  // let [update, setUpdate] = useState( statefunction())

setUpdate()
 
  let handleIncrement = ()=> { 
    setCount((prev)=>prev+1)
  }
  let handleDecrement = ()=>{
    setCount((prev)=>prev-1)
  }


  return (
    <>
      <div>count value {count}-{update}</div>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick = {handleDecrement}>Decrement</button>
    </>
  )
}

export default State