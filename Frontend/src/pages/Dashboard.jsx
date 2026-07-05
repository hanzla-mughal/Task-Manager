import { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"

const Dashboard=()=>{
  //  const {id}=useParams()
    const [tasks,setTask]=useState([])
    const token=localStorage.getItem('token')
    useEffect(()=>{
       
        const dash=async()=>{
          try{
            const response=await axios.get('http://task-manager-production-80a9.up.railway.app/api/task',
                {
                    headers:{
                        Authorization:`Bearer ${token}`

                    }
                }
            )
          const data=response.data
          console.log(data.message)
          setTask(data.task)
          

        }
        catch(err){
            console.log(err.response?.data?.message||err.message)

        }
        
    }
    dash()
   
    } ,[token])
    const del=async(id)=>{
        try{
           const response=await axios.delete(`http://task-manager-production-80a9.up.railway.app/api/task/${id}`,{
            headers:{
                Authorization:`Bearer ${token}`
                }
           }
        )
        const data=response.data
        console.log(data.message)
         setTask(tasks.filter(task => task._id !== id)) 
         
        }
        catch(err){
            console.log(err.response?.data?.message||err.message)
        }
    }
    return(
        <div>
         <ul>
            {tasks.map(task=>
                <div key={task._id}>Title:{task.title}
                <br></br>
                       Description:{task.description} 
                       <br></br>
                       Priority:{task.priority}
                       <br></br>
                       Status:{task.status}
                       <br></br>
                       Date:{new Date(task.date).toLocaleDateString()}
                       <br></br>
                       <button> <Link to={`/update/${task._id}`}>Update</Link></button>
                       <button onClick={()=>del(task._id)}>Delete</button>
                       <br></br>
         
                               
</div>

            )}
         </ul>
        </div>
    )
}
export default  Dashboard
