import { useNavigate, useParams } from "react-router-dom"
import { useState } from "react"
import axios from "axios"
import { useEffect } from "react"

const Update = () => {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [status, setStatus] = useState('')
    const [priority, setPriority] = useState('')
    const [date, setDate] = useState('')
    const navigate = useNavigate()
    const { id } = useParams()
    const token = localStorage.getItem('token')
   // console.log(token)
    useEffect(() => {
        const get = async () => {
            try {
                const response = await axios.get(`http://task-manager-production-80a9.up.railway.app/api/task/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    })
                const data = response.data
                setTitle(data.task.title)
                setDescription(data.task.description)
                setStatus(data.task.status)
                setPriority(data.task.priority)
                setDate(new Date(data.task.date).toISOString().split("T")[0])

            }
            catch (err) {
                console.log(err.response?.data?.message || err.message)
            }
        }
        get()
    }, [id])
    const put = async () => {
        try {
            const response = await axios.put(`http://task-manager-production-80a9.up.railway.app/api/task/${id}`, {
                title,
                description,
                status,
                priority,
                date
            },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

            const data = response.data
            console.log(data.message)
            //setTitle(data.task.title)
           // setDescription(data.task.description)
            //setPriority(data.task.priority)
           // setStatus(data.task.status)
            //setDate(data.task.date)
            navigate('/')

        }

        catch (err) {
            console.log(err.response?.data?.message || err.message)
        }
    }

    return (
        <div>
            <form>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required></input>
                <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="description" required></input>
                <label>Status:</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    {/* <option value=''>Select an option</option> */}
                    <option value='pending'>pending</option>
                    <option value='in-progress'>In-progress</option>
                    <option value='completed'>Completed</option>
                </select>
                <label>Priority:</label>
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                    {/* <option value=''>Select an option</option> */}
                    <option value='low'>Low</option>
                    <option value='medium'>Medium</option>
                    <option value='high'>High</option>
                </select>
                <label>Date:</label>
                <input type='date' value={date} onChange={(e) => setDate((e.target.value))} required></input>
                <button type='button' onClick={put}>Update</button>
            </form>
        </div>
    )
}
export default Update

