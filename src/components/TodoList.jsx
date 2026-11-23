// import React from 'react'

import TodoItem from "./TodoItem"

const TodoList = ({tasks , onDelete, onToggle, onEdit, onClearAll}) => {

  if (tasks.length === 0) {
    return <p className="text-center text-violet-400 mt-5" >No task yet. Add your first task above ☝️</p>
  }


  return (
  
    <div className="text-center text-violet-300 mt-5" >

      <button onClick={onClearAll} className="w-full mb-4 py-2.5 rounded-2xl bg-white/10 hover:bg-red-500/80 border obrdeer-white/20 text-hite font-bold cursor-pointer">
        Clear All Tasks 🗑️
      </button>

      {tasks.map((task) =>(
        <TodoItem key={task.id} task={task} onDelete={onDelete} onToggle={onToggle} onEdit={onEdit} />
      ))}

    </div>
  )
}

export default TodoList