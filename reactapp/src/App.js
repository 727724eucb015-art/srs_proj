import React, { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, name: 'Task One', description: 'First task', status: 'pending' },
    { id: 2, name: 'Task Two', description: 'Second task', status: 'completed' }
  ]);
  const [currentView, setCurrentView] = useState('list');
  const [selectedTask, setSelectedTask] = useState(null);
  const [taskName, setTaskName] = useState('');
  const [taskDescription, setTaskDescription] = useState('');

  const showAddTask = () => setCurrentView('add');
  const showTaskList = () => setCurrentView('list');

  const viewTaskDetails = (task) => {
    setSelectedTask(task);
    setCurrentView('details');
  };

  const updateTaskStatus = (status) => {
    setTasks(tasks.map(task => 
      task.id === selectedTask.id ? { ...task, status } : task
    ));
    setSelectedTask({ ...selectedTask, status });
  };

  return (
    <div>
      <h1>Task Management</h1>
      
      <div>
        <button onClick={showAddTask}>Add Task</button>
        <button onClick={showTaskList}>Task List</button>
      </div>

      {currentView === 'list' && (
        <div>
          {tasks.map(task => (
            <div key={task.id}>
              <span>{task.name} - {task.status}</span>
              <button onClick={() => viewTaskDetails(task)}>View Details</button>
            </div>
          ))}
        </div>
      )}

      {currentView === 'add' && (
        <div>
          <input 
            placeholder="Task Name" 
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
          />
          <input 
            placeholder="Description" 
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
          />
        </div>
      )}

      {currentView === 'details' && selectedTask && (
        <div>
          <h2>Task Details</h2>
          <p>Name: {selectedTask.name}</p>
          <p>Current: {selectedTask.status}</p>
          <button onClick={() => updateTaskStatus('pending')}>Pending</button>
          <button onClick={() => updateTaskStatus('in progress')}>In Progress</button>
          <button onClick={() => updateTaskStatus('completed')}>Completed</button>
        </div>
      )}
    </div>
  );
}

export default App;