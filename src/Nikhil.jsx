import {useState} from 'react'
const Nikhil=()=>{
  const [count,setCount]=useState(12)
  return(
    <div>
    
    <h3>Nikhil IT:{count}</h3>
    <button onClick={()=>setCount(count+3)}
    >click me</button>
    </div>
  )
}
export default Nikhil ;