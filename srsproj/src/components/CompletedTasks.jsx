import React from 'react'
import { useTaskState, useTaskDispatch } from '../context/TaskContext'

export default function CompletedTasks(){
  const { tasks } = useTaskState()
  const actions = useTaskDispatch()

  const completed = tasks.filter(t=>t.status==='Completed')

  return (
    <div className="card">
      <h2>Completed Tasks</h2>
      {completed.length === 0 ? <p>No completed tasks.</p> : completed.map(t=> (
        <div key={t.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0.5rem 0',borderBottom:'1px solid #f0f0f2'}}>
          <div>
            <strong>{t.title}</strong>
            <div style={{color:'#6b7280'}}>{t.category} • {t.priority}</div>
          </div>
          <div>
            <button onClick={async ()=>{await actions.deleteTask(t.id)}}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
