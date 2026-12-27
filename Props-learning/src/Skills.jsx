function Skills({skills}){
  return<>
  <h1>My Skills</h1>
  {skills.map((skill)=>(
    <h4 key={skill}>{skill}</h4>
  ))}
  </>
}

export default Skills;