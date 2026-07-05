import axios from "axios"
import {  useState } from "react"
import { useNavigate } from "react-router-dom"

const Register=()=>
{
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
      const [message, setMessage] = useState("")
    const [password,setPassword]=useState('')
   const navigate=useNavigate();
      const [error, setError] = useState('')
    const register=async(e)=>
        
    {
         e.preventDefault();
        try {
            const response=await axios.post("http://task-manager-production-80a9.up.railway.app/api/auth/register",
                {
                    name,
                    email,
                    password
                }
            )
            const data=response.data;
           
                        setMessage(data.message)
                                setError('')
                 setName('')
        setEmail('')
        setPassword('')
       navigate('/login')       
                 
             
        }
        catch(err){
            setMessage('')
            console.log(err.message)
                    setError(err.response?.data?.message||err.message)
        }
    }
    return(
        <div>
             <form onSubmit={register}>
           <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your Name"></input>
        <input type="email" value={email} placeholder="Enter your Email" onChange={(e) => setEmail(e.target.value)}></input>
        <input type="password" value={password} placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)}></input>
        {message && <p>{message}</p>}
        {error && <p>{error}</p>}
          <button>Create an account</button>
      </form>
        </div>
    )
}
export default Register
