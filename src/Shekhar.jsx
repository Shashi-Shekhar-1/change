import{useState} from 'react'
const Shekhar=()=>{
  const[count,setCount]=useState(5)
  return(
    <div>
    <h3>Shekhar:{count}</h3>
    <button onClick={()=>setCount(count+1)}>Click here</button>
    </div>
  )

}
export default Shekhar;