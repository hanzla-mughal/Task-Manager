import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const CreateTask = () => {
    const token = localStorage.getItem('token')
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [status, setStatus] = useState('pending')
    const [priority, setPriority] = useState('medium')
    const [date, setDate] = useState('')
    const [err, setErr] = useState('')
    const navigate=useNavigate()
    const Task = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://task-manager-production-80a9.up.railway.app/api/task', {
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
                }
            )

            setTitle('')
            setDescription('')
            setPriority('medium')
            setStatus('pending')
            setDate('')
            setErr('')
            navigate('/')
        }
        catch (error) {
            console.log(error.response?.data?.message || error.message)
            setErr(error.response?.data?.message)
        }

    }
    return (
        <div>
            <form onSubmit={Task}>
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
                {err && <p>{err}</p>}

                <button>Create Task</button>
            </form>
        </div>
    )
}
export default CreateTask
