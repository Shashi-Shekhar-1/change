import { useState } from "react";
import './App.css'
function App() {
  const [fruit,setFruit]=useState("Apple");
  const handleFruit=()=>{
    setFruit("Banana");
  }
  

  return (
    <div>
      <h1>Hello</h1>
      <h1>{fruit}</h1>
      <button onClick={handleFruit}>Change</button>
      </div>
        
    
  )
}

export default App
