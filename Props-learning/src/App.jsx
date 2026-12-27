import Student from "./Student";
import Student_Destructing from "./Student_Destructing";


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

    
  </>
}

export default App;