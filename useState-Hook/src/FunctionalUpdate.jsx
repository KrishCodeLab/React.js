import { useState } from "react";
function FunctionalUpdate(){

  // Functional Update helps us to get previous state value.
  const [count,setCount]=useState(0);
  
    
    const increment=()=>{
      setCount(prevcount=>prevcount+1)
      setCount(prevcount=>prevcount+1)
      setCount(prevcount=>prevcount+1)
    }

    const increment_without_Functional=()=>{
      setCount(count+1)
      setCount(count+1)
      setCount(count+1)
    }
    const decrement=()=>{
      setCount(prevcount=>prevcount-1)
      setCount(prevcount=>prevcount-1)
      setCount(prevcount=>prevcount-1)

    }

    const decrement_without_Functional=()=>{
      setCount(count-1)
      setCount(count-1)
      setCount(count-1)
    }
  
  
    return<>
      <h1>Counter</h1>
      <h3>{count}</h3>

      <button onClick={increment}>Functional Increment Function call</button>
      <button onClick={increment_without_Functional}>Without Functional Increment Function call</button>
      
      <button onClick={decrement}>Decrement Function call</button>
      <button onClick={decrement_without_Functional}>Without Functional Decrement Function call</button>

      
      <br/>
      <br/>
      <hr />
  
    
  
  
  
    </>
}
export default FunctionalUpdate;