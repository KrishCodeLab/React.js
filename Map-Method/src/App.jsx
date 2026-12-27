function App(){
  // map(): 
  // Transforms array items into JSX
  // Directly inside jsx (Inline Rendering)

  let items=["Dal","Rice","Milk","Ghee","Roti","Yogurt"];
  // let items=[];
  
  // conditional Rendering : 
  // Displaying content based on certain conditions.
  // Allows for dynamic user interface
  // methods : 1-->if-else 2-->ternary operator 3-->logical operator


  // if-else
  // if(items.length===0){
  //   return <h1>Nothing to display ... You can try again</h1>
  // }else{

  // return <>
  //   <h1>Healthy Food </h1>
  //   <ul className="list-group">
  //     {items.map((item)=>(
  //       <li key={item} className="list-group-item">{item}</li>
  //     ))}
  //   </ul>
  // </>
  // }


  // ternary operator : 
  // let msg=items.length===0 ?<h1>Nothing to display</h1>:<h1>There is lot of elements to display</h1> 

  // return <>
  //    <h1>Healthy Food </h1>
  //    {/* {msg} */}
  //    {items.length===0 ? <h1>Nothing to display</h1>:<h1>There is lot of elements to display</h1>}
  //    <ul className="list-group">
  //      {items.map((item)=>(
  //       <li key={item} className="list-group-item">{item}</li>
  //     ))}
  //   </ul>
  // </>

  // logical expression :
  return <>
   <h1>Healthy Food </h1>
    {items.length===0 && <h1>There is nothing to display</h1> }
      <ul className="list-group">
        {items.map((item)=>(
        <li key={item} className="list-group-item">{item}</li>
      ))}
    </ul>
  </>
}

export default App;