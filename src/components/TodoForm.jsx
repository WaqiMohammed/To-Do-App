// import React from 'react'

const TodoForm = ({input , setInput , priority , setPriority, addTask , isEditing, onCancel }) => {

  const onChange = (e) => {
    setPriority(e.target.value);
  }
  const inputChange = (e) => {
    setInput(e.target.value)
  }
    return (
    <div className='flex gap-2.5 mb-6'>
      <input className='flex-1 px-4 py-3 rounded-xl border border-white/20 bg-white/10 text-white text-[15px] outline-none placeholder:text-violet-300 focus:border-violet-400 focus:bg-white/15 ' value={input} onChange={inputChange} type="text" placeholder='Add new task...' />

      <select className='px-3 py-3 rounded-2xl border border-white/20 bg-[#2d1b69] text-white text-sm outline-none cursor-pointer ' value={priority}  onChange={onChange} id="">
        <option >Select</option>
        <option >High</option>
        <option >Medium</option>
        <option >Low</option>
      </select>


      <button className='px-5 py-3 rounded-2xl bg-violet-500 hover:bg-violet-700 text-white font-bold text-[15px] cursor-pointer ' onClick={addTask}>{isEditing ? "Update" : "Add"}</button>{isEditing && ( <button className="px-4 py-3 rounded-2xl bg-slate-600 hover:bg-slate-600 text-white font-bold cursor-pointer" onClick={onCancel}>
        Cancel
      </button> )}
    </div>
  );
}

export default TodoForm