function ToDoItem2(){
  let itemName="Go to College"
  let date="14-10-2026"

  return <div className="container text-center mt-5">
    <div className="row">
      <div className="col-4">
        <h4>{itemName}</h4>
      </div>
      <div className="col-4">
      <h4>{date}</h4>
      </div>
      <div className="col-4">
          <button className="btn btn-danger">Delete</button>
      </div>
    </div>
  </div>
}

export default ToDoItem2;