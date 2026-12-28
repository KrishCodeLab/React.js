import { useState } from "react";

function DirectUpdate(){
   const [count,setCount]=useState(0);
  
  const increment=()=>{
    setCount(count+1)
  }
  const decrement=()=>{
    setCount(count-1)
  }

  return<>
    <h1>Counter</h1>
    <h3>{count}</h3>
    <button onClick={ ()=>setCount(count+1)}>Increment</button>
    <button onClick={ ()=>setCount(count-1)}>Decrement</button>
    <button onClick={increment}>Increment Function call</button>
    <button onClick={decrement}>Decrement Function call</button>

  </>
}

export default DirectUpdate;