import{useState}from "react";

const Counter=()=>{
  const[count,setCount]=useState(0)
  return(
     <div>
<h3 class="h3">Counter:{count}</h3>
<button onClick={()=>setCount(count+1)}>Update counter</button>
    </div>
  )
}

export default Counter;