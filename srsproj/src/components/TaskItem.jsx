import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { format, isPast } from 'date-fns'

export default function TaskItem({ task, onDelete, onComplete }) {
  const navigate = useNavigate()
  const overdue = task.deadline && isPast(new Date(task.deadline)) && task.status !== 'Completed'
  return (
    <div className="task-item">
      <div>
        <Link to={`/task/${task.id}`}><strong>{task.title}</strong></Link>
        <div className="meta">
          <span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
          <span style={{color:'#6b7280'}}>{task.category}</span>
          <span style={{marginLeft:8}} className={overdue? 'overdue':''}>{task.deadline? format(new Date(task.deadline),'yyyy-MM-dd') : 'No deadline'}</span>
        </div>
      </div>
      <div className="controls">
        {task.status !== 'Completed' && <button onClick={()=>onComplete(task.id)}>Complete</button>}
        <button onClick={()=>navigate(`/create/${task.id}`)}>Edit</button>
        <button onClick={()=>onDelete(task.id)}>Delete</button>
      </div>
    </div>
  )
}
