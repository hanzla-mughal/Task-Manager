import { Outlet, Navigate } from "react-router-dom"

const ProtectedRoute=()=>{
    const token=localStorage.getItem('token')
    return(
         <div>
            {token ? <Outlet/>:<Navigate to="/login"></Navigate>}


         </div>
         
    )
}
export default ProtectedRoute