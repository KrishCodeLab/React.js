function Employee({emp_details:{name,emp_id,emp_department,emp_city}}){
  return<>
    <h1>{name}</h1>
    <p>{emp_id}</p>
    <p>{emp_department}</p>
    <p>{emp_city}</p>
  </>
}

export default Employee;