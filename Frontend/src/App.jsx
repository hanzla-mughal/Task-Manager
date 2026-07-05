import { Routes,Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Layout from "./pages/layout";
import Login from "./pages/login";
import Register from "./pages/Register";
import CreateTask from "./pages/createTask";
import Update from "./pages/UpdateTask";
import ProtectedRoute from "./components/ProtectedRoute";
const App=()=>{
    
 return(

    <div>
        <Routes>     
                <Route path='/' element={<ProtectedRoute/>}>
                 <Route  element={<Layout/>}>
                 <Route index element={<Dashboard/>}></Route>
                 
                <Route path='/create'  element={<CreateTask/>}></Route>
                <Route path='/update/:id' element={<Update></Update>}></Route>
                </Route>
               
             </Route>
              <Route path='/login' element={<Login/>}></Route>
                <Route path="/register" element={<Register/>}></Route>
        </Routes>
    </div>
 )

}
export default App