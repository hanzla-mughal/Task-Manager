import { Link, useNavigate } from "react-router-dom"

const Navbar=()=>{
    const token=localStorage.getItem('token')
    const navigate=useNavigate()
    const logout=()=>{
        localStorage.removeItem('token')
        navigate('/login')
    }
    return(
        <div>
             <Link to='/'>Dashboard</Link>
         {token ? (
            <>
            <Link to='/create'>Create Task</Link>
            <button type="submit" onClick={logout}>Logout</button>
            </>
         ):(
            <>
            <Link to='/register'>Register</Link>
            <Link to='/login'>Login</Link>
            </>
         )}
           
           
            
            <Link to='/update'></Link>
            
            

        </div>
    )
}
export default Navbar