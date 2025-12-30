import React from 'react'

const categories = ['All','Work','Personal','Errands']

export default function CategoryFilter({ value, onChange }){
  return (
    <div>
      <label>Category</label>
      <select value={value} onChange={e=>onChange(e.target.value)}>
        {categories.map(c=> <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
  )
}
