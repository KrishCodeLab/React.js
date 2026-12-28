import { useState } from "react";

function DirectUpdate(){
  const [count,setCount]=useState(0);
  const[name,setName]=useState("Krushna")
  const[show,setShow]=useState(false)
  
  const increment=()=>{
    setCount(count+1)
  }
  const decrement=()=>{
    setCount(count-1)
  }

  const toGovardhane=()=>{
    setName("Govardhane")
  }

  const toPatil=()=>{
    setName("Patil")
  }

  const toggle_password=()=>{
    setShow(!show)
  }

  return<>
    <h1>Counter</h1>
    <h3>{count}</h3>
    <button onClick={ ()=>setCount(count+1)}>Increment</button>
    <button onClick={ ()=>setCount(count-1)}>Decrement</button>
    <button onClick={increment}>Increment Function call</button>
    <button onClick={decrement}>Decrement Function call</button>

    <br/>
    <br/>
    <hr />
    <h1>{name}</h1>
    <button onClick={()=>setName("Govardhane")}>Change Name to Govardhane</button>
    <button onClick={()=>setName("Patil")}>Change Name to Patil</button>
    <button onClick={toGovardhane}>Change Name to Govardhane Function call</button>
    <button onClick={toPatil}>Change Name to Patil Function call</button>
    <br/>
    <br/>
    <hr />

    <input type={show ? "text" : "password"}/>
    <button onClick={()=>setShow(!show)}>Toggle Password</button>
    <button onClick={toggle_password}>Toggle Password Function call</button>



  </>
}

export default DirectUpdate;