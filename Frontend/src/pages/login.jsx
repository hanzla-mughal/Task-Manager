import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"


const Login=()=>
{
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [message,setMessage]=useState('')
          const [error, setError] = useState('')
          const navigate=useNavigate()

    const login=async(e)=>{
     e.preventDefault()
     try{
        const response=await axios.post("http://task-manager-production-80a9.up.railway.app/api/auth/login",
            {
               email,
               password 
            }
        )
        const data=response.data;
        setMessage(data.message)
        setEmail('')
        setPassword('')
        setError('')
        localStorage.setItem('token',data.token)
        navigate('/')
        
     }
     catch(err){
        console.log(err.message)
        setMessage('')
        setError(err.response?.data?.message|| err.message)
     }
    }
    return(
        <div>
  <form onSubmit={login}>
          {message && <p>{message}</p>}
                <input type="email" placeholder="Enter your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />

                {error && <p>{error}</p>}
                <button type="submit">Login</button>
  </form>
          <p>Did't have an account?<Link to="/register">Register</Link></p>

        </div>
    )
}
export default Login
