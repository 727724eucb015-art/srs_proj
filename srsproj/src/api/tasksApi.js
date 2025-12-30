const BASE = 'http://localhost:4000/tasks'

async function handleRes(res) {
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || res.statusText)
  }
  return res.json()
}

export async function getTasks() {
  const res = await fetch(BASE)
  return handleRes(res)
}

export async function getTask(id) {
  const res = await fetch(`${BASE}/${id}`)
  return handleRes(res)
}

export async function createTask(task) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  })
  return handleRes(res)
}

export async function updateTask(id, update) {
  const res = await fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(update)
  })
  return handleRes(res)
}

export async function patchTask(id, patch) {
  const res = await fetch(`${BASE}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch)
  })
  return handleRes(res)
}

export async function deleteTask(id) {
  const res = await fetch(`${BASE}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Delete failed')
  return true
}
