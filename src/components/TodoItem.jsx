// import React from 'react'

const TodoItem = ({task, onDelete, onToggle, onEdit}) => {

  const badgeColor =  task.priority === 'Select' ? "text-violet-300" : task.priority === 'High' ? "bg-red-200 text-red-700" : task.priority === "Medium" ? "bg-amber-200 text-amber-700" : "bg-green-300 text-green-700"
  return (
    <div className= {`flex  items-center rounded-2xl gap-3 bg-white/10 border border-white/20 px-4 py-3.5 mb-3 ${task.completed ? 'opacity-60' : ''}`} >

      <input className="w-5 h-5 accent-violet-500 cursor-pointer shrink-0" type='checkbox' checked={task.completed} onChange={() => onToggle(task.id)} />

      
    <span className={`flex-1 text-[16px] ${task.completed ? 'line-through' : ''}`} >{task.text}</span>
    <span className={`px-2.5 py-1 rounded-full text-sm font-bold shrink-0 ${badgeColor}`}>{task.priority}</span>
    
    
    
    <button className="px-3.5 py-1.5 rounded-full bg-blue-500 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer" onClick={() => onEdit(task)}>Edit</button>
    <button className="px-3.5 py-1.5 rounded-full bg-red-500 hover:bg-red-700 text-white font-bold text-sm cursor-pointer" onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  )
}

export default TodoItem