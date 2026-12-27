function App(){
  
  // Transforms array items into JSX
  // Directly inside jsx (Inline Rendering)

  let items=["Dal","Rice","Milk","Ghee","Roti","Yogurt"];

  return <>
    <h1>Healthy Food </h1>
    <ul className="list-group">
      {items.map((item)=>(
        <li key={item} className="list-group-item">{item}</li>
      ))}
    </ul>
  </>

}

export default App;