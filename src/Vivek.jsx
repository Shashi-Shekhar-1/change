import{useState} from 'react'
const Vivek=()=>{
  const[count,setCount]=useState(50)
  return(
    <div>
    <h3>Hello Vivek:{count}</h3>
    <button onClick={()=>setCount(count-1)}>Click here</button>
    </div>
  )
}

export default Vivek;