function AddToDo(){
  return (<div className="container text-center">
    <div className="row mt-5">
      <div className="col-4">
        <input type="text" placeholder="Enter task" />
      </div>

      <div className="col-4">
          <input type="date" />
      </div>

      <div className="col-4">
          <button className="btn btn-success">Add</button>
      </div>
    </div>
  </div>
  );
}

export default AddToDo;