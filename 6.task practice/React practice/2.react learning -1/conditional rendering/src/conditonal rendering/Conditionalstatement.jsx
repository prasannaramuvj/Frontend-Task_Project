import React from 'react'
import { useState } from 'react'

function Conditionalstatement() {


  let [count,setCount] = useState(0);
  let message;


  if(count < 10){
    message = (
       <div>hello your count is above 10</div>
    )
  }


  else if(count > 10){
    message = (
       <div>hello your count is above 20</div>
    )
  }

  else if(count > 20){
    message = (
       <div>hello your count is above 25</div>
    )
  }

  else{
    message = (
      <div>you reach maximum count</div>
    )
  }



  function handleincrement(){

    setCount(( prev)=>prev+1)
  }
  return (
    <>
    <div>todal count {count}</div>
    <button onClick={handleincrement}>increment</button>
    {message}
    </>
  )
}

export default Conditionalstatement