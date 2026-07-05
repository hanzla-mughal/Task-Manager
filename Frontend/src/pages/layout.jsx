import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar";

const Layout=()=>{
    return(
        <div>
            <div>
            <Navbar/>
            </div>
            <div>
                <Outlet/>
            </div>

        </div>
    )
}
export default Layout