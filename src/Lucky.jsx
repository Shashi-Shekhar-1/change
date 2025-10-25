import{useState} from 'react'
const Lucky=()=>{
  const[count,setCount]=useState(20)
  return(
    <div>
    <h3>Lucky:{count}</h3>
    <button onClick={()=>setCount(count*5)}>Hello</button>
    </div>
  )
}

export default Lucky;