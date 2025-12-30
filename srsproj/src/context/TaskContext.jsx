import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { taskReducer, initialState } from './taskReducer'
import { loadFromStorage, saveToStorage } from '../utils/storage'
import * as api from '../api/tasksApi'

const TaskStateContext = createContext()
const TaskDispatchContext = createContext()

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState)

  useEffect(() => {
    let mounted = true
    async function init(){
      try{
        const list = await api.getTasks()
        if(mounted) dispatch({ type: 'INIT', payload: list })
      }catch(e){
        const stored = loadFromStorage('ptm_tasks')
        if (stored) dispatch({ type: 'INIT', payload: stored })
      }
    }
    init()
    return ()=>{ mounted = false }
  }, [])

  useEffect(() => {
    saveToStorage('ptm_tasks', state.tasks)
  }, [state.tasks])

  // Provide async action helpers instead of raw dispatch
  const actions = {
    addTask: async (task) => {
      const created = await api.createTask(task)
      dispatch({ type: 'ADD_TASK', payload: created })
      return created
    },
    updateTask: async (task) => {
      const updated = await api.updateTask(task.id, task)
      dispatch({ type: 'UPDATE_TASK', payload: updated })
      return updated
    },
    deleteTask: async (id) => {
      await api.deleteTask(id)
      dispatch({ type: 'DELETE_TASK', payload: id })
      return true
    },
    completeTask: async (id) => {
      const patched = await api.patchTask(id, { status: 'Completed' })
      dispatch({ type: 'COMPLETE_TASK', payload: id })
      return patched
    }
  }

  return (
    <TaskStateContext.Provider value={state}>
      <TaskDispatchContext.Provider value={actions}>{children}</TaskDispatchContext.Provider>
    </TaskStateContext.Provider>
  )
}

export function useTaskState() {
  const ctx = useContext(TaskStateContext)
  if (!ctx) throw new Error('useTaskState must be used within TaskProvider')
  return ctx
}

export function useTaskDispatch() {
  const ctx = useContext(TaskDispatchContext)
  if (!ctx) throw new Error('useTaskDispatch must be used within TaskProvider')
  return ctx
}
