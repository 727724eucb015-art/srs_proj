import React, { useState } from 'react'
import { useTaskState, useTaskDispatch } from '../context/TaskContext'
import TaskItem from './TaskItem'
import CategoryFilter from './CategoryFilter'

export default function TaskList(){
  const { tasks } = useTaskState()
  const actions = useTaskDispatch()
  const [category, setCategory] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const statuses = ['All','Not Started','In Progress','Completed']

  const handleDelete = async id => { await actions.deleteTask(id) }
  const handleComplete = async id => { await actions.completeTask(id) }

  const filtered = tasks.filter(t=>{
    if(category !== 'All' && t.category !== category) return false
    if(statusFilter !== 'All' && t.status !== statusFilter) return false
    return true
  })

  return (
    <div className="grid">
      <div className="card">
        <h2>Tasks</h2>
        <div style={{display:'flex',gap:12,marginBottom:12,flexWrap:'wrap'}}>
          <CategoryFilter value={category} onChange={setCategory} />
          <div style={{flex:1}}>
            <label>Status</label>
            <div className="status-tabs">
              {statuses.map(s=> (
                <button key={s} className={s===statusFilter? 'active':''} onClick={()=>setStatusFilter(s)}>{s}</button>
              ))}
            </div>
          </div>
        </div>
        {filtered.length === 0 ? <p>No tasks found.</p> : filtered.map(t=> (
          <TaskItem key={t.id} task={t} onDelete={handleDelete} onComplete={handleComplete} />
        ))}
      </div>
      <aside className="card">
        <h3>Quick Summary</h3>
        <p>Total: {tasks.length}</p>
        <p>Completed: {tasks.filter(t=>t.status==='Completed').length}</p>
        <p>High priority: {tasks.filter(t=>t.priority==='High').length}</p>
      </aside>
    </div>
  )
}
