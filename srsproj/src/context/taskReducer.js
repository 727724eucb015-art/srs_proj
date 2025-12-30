export const initialState = {
  tasks: []
}

export function taskReducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return { ...state, tasks: action.payload }
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] }
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t => (t.id === action.payload.id ? { ...t, ...action.payload } : t))
      }
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) }
    case 'COMPLETE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t => (t.id === action.payload ? { ...t, status: 'Completed' } : t))
      }
    default:
      return state
  }
}
