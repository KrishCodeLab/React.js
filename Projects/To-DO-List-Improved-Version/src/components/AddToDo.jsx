import { useState } from "react";

function AddToDo({onAdd}){
  const [task,setTask]=useState("")
  const [date,setDate]=useState("")
  
  const addToDo=()=>{
    onAdd(task,date)
    setDate("")
    setTask("")
  }
  const taskContent=(e)=>{
     setTask(e.target.value)
     
  }

  const dateContent=(e)=>{
    setDate(e.target.value)
  }
  return (
  <div className="container text-center">
    <div className="row mt-5">
      <div className="col-4">
        <input type="text" placeholder="Enter task" value={task}onChange={taskContent}/>
      </div>

      <div className="col-4">
          <input type="date" value={date} onChange={dateContent}/>
      </div>

      <div className="col-4">
          <button className="btn btn-success" onClick={addToDo}>Add</button>
      </div>
    </div>
  </div>
  );
}

export default AddToDo;