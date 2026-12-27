function Student(props){
  return <>
     <h1>{props.name}</h1>
     <h2>{props.company}</h2>
     <h3>{props.role}</h3>
     <p>{props.info}</p>
     <p>{props.course}</p>
  </>
}

export default Student;