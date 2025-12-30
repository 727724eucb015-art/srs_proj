import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTaskState, useTaskDispatch } from '../context/TaskContext'

const priorities = ['High','Medium','Low']
const categories = ['Work','Personal','Errands']
const statuses = ['Not Started','In Progress','Completed']

function validate(values){
  const errors = {}
  if(!values.title) errors.title = 'Title is required'
  if(!values.deadline) errors.deadline = 'Deadline is required'
  if(!values.priority) errors.priority = 'Priority is required'
  return errors
}

export default function TaskForm(){
  const { id } = useParams()
  const { tasks } = useTaskState()
  const actions = useTaskDispatch()
  const navigate = useNavigate()

  const existing = tasks.find(t=>t.id===id)

  const [values, setValues] = useState({
    title:'', description:'', deadline:'', priority:'Medium', category:'Work', status:'Not Started'
  })
  const [errors, setErrors] = useState({})

  useEffect(()=>{
    if(existing) setValues(existing)
  },[existing])

  function handleChange(e){
    const {name,value} = e.target
    setValues(v=>({...v,[name]:value}))
  }

  async function handleSubmit(e){
    e.preventDefault()
    const err = validate(values)
    setErrors(err)
    if(Object.keys(err).length>0) return

    if(existing){
      await actions.updateTask(values)
    } else {
      const toCreate = {...values, createdAt: Date.now()}
      await actions.addTask(toCreate)
    }
    navigate('/')
  }

  return (
    <div className="card">
      <h2>{existing ? 'Edit Task' : 'Create Task'}</h2>
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input name="title" value={values.title} onChange={handleChange} />
        {errors.title && <small style={{color:'red'}}>{errors.title}</small>}

        <label>Description</label>
        <textarea name="description" value={values.description} onChange={handleChange} rows={4} />

        <div className="row">
          <div>
            <label>Deadline</label>
            <input type="date" name="deadline" value={values.deadline} onChange={handleChange} />
            {errors.deadline && <small style={{color:'red'}}>{errors.deadline}</small>}
          </div>
          <div>
            <label>Priority</label>
            <select name="priority" value={values.priority} onChange={handleChange}>
              {priorities.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            {errors.priority && <small style={{color:'red'}}>{errors.priority}</small>}
          </div>
        </div>

        <div className="row" style={{marginTop:8}}>
          <div>
            <label>Category</label>
            <select name="category" value={values.category} onChange={handleChange}>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label>Status</label>
            <select name="status" value={values.status} onChange={handleChange}>
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div style={{marginTop:12}}>
          <button type="submit">{existing ? 'Save' : 'Create'}</button>
          <button type="button" onClick={()=>navigate(-1)} style={{marginLeft:8}}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
