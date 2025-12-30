import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import TaskList from './components/TaskList'
import TaskDetails from './components/TaskDetails'
import TaskForm from './components/TaskForm'
import CompletedTasks from './components/CompletedTasks'

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Personal Task Manager</h1>
        <nav>
          <Link to="/">Tasks</Link>
          <Link to="/create">Create</Link>
          <Link to="/completed">Completed</Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/task/:id" element={<TaskDetails />} />
          <Route path="/create" element={<TaskForm />} />
          <Route path="/create/:id" element={<TaskForm />} />
          <Route path="/completed" element={<CompletedTasks />} />
        </Routes>
      </main>
    </div>
  )
}
