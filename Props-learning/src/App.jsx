import Student from "./Student";
import Student_Destructing from "./Student_Destructing";
import Employee from "./Employee";
import Skills from "./Skills";

  let emp_objects=[
    {name:'Dnyanda Sisodia',emp_id:103,emp_department:'IOT and Robotics Innovation',emp_city:'Pune'},
    {name:'Sania Dalvi',emp_id:102,emp_department:"Databas and Cyber Security ",emp_city:'Mumbai'},
    {name:'Saroj Chaudhary',emp_id:101,emp_department:"Frontend Development",emp_city:'Banglore'}];

  let skills=['Web-Dev','App-Dev','Cyber-Security','Cloud-Engineer','Machine-Learning','Generative-AI','Internet-of-Things','System-Design']

function App(){
  //  Props : 
  // Props are used to pass data from one react component to another react component.
  // In react we create ibe reusable component called 'xyz' and different information using props.

  return<>
    <Student name='Krushna Govardhane' info="Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, iste consequatur. Laborum odit optio cum, quos rerum numquam, unde exercitationem quam eaque asperiores, delectus eius quas adipisci iste aperiam harum." course="CSE-AI" company="Google" role="AI Scientist"/>

    <Student name="Sara Tendulkar" info="Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, iste consequatur. Laborum odit optio cum, quos rerum numquam, unde exercitationem quam eaque asperiores, delectus eius quas adipisci iste aperiam harum." course="AIML" company="Microsoft" role="Big Data Engineer" />

    <Student name="Ash Patil" info="Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, iste consequatur. Laborum odit optio cum, quos rerum numquam, unde exercitationem quam eaque asperiores, delectus eius quas adipisci iste aperiam harum." course="Cyber Security" company="JP Morgan" role="Software Engineer" />
    

    <Student_Destructing name='Krushna Govardhane' info="Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, iste consequatur. Laborum odit optio cum, quos rerum numquam, unde exercitationem quam eaque asperiores, delectus eius quas adipisci iste aperiam harum." course="CSE-AI" company="Google" role="AI Scientist" />
    <Student_Destructing name="Sara Tendulkar" info="Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, iste consequatur. Laborum odit optio cum, quos rerum numquam, unde exercitationem quam eaque asperiores, delectus eius quas adipisci iste aperiam harum." course="AIML" company="Microsoft" role="Big Data Engineer" />
    <Student_Destructing name="Ash Patil" info="Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, iste consequatur. Laborum odit optio cum, quos rerum numquam, unde exercitationem quam eaque asperiores, delectus eius quas adipisci iste aperiam harum." course="Cyber Security" company="JP Morgan" role="Software Engineer" />
    
    {/* Passing Data to employee component */}
    {emp_objects.map((emp) => (
        <Employee key={emp.emp_id} emp_details={emp} />
      ))}
   
    {/* Passing Array Data to Skills component  */}
    <Skills skills={skills} />

  </>
}

export default App;