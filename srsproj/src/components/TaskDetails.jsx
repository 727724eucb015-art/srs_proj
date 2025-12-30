import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTaskState, useTaskDispatch } from '../context/TaskContext'
import { format, isPast } from 'date-fns'

export default function TaskDetails(){
  const { id } = useParams()
  const { tasks } = useTaskState()
  const actions = useTaskDispatch()
  const navigate = useNavigate()

  const task = tasks.find(t=>t.id===id)
  if(!task) return <div className="card">Task not found</div>

  const overdue = task.deadline && isPast(new Date(task.deadline)) && task.status !== 'Completed'

  return (
    <div className="card">
      <h2>{task.title}</h2>
      <p style={{color:'#6b7280'}}>{task.category} • <strong>{task.priority}</strong></p>
      <p>{task.description}</p>
      <p>Deadline: <span className={overdue? 'overdue':''}>{task.deadline? format(new Date(task.deadline),'yyyy-MM-dd') : 'None'}</span></p>
      <p>Status: {task.status}</p>
      <div style={{marginTop:12}}>
        {task.status !== 'Completed' && <button onClick={async ()=>{await actions.completeTask(task.id)}}>Mark Completed</button>}
        <button onClick={()=>navigate(`/create/${task.id}`)} style={{marginLeft:8}}>Edit</button>
        <button onClick={async ()=>{await actions.deleteTask(task.id); navigate('/')}} style={{marginLeft:8}}>Delete</button>
      </div>
    </div>
  )
}
