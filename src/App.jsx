// import React from 'react'
import { useEffect, useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

const App = () => {
  const [tasks, setTasks] = useState(() => { const saved = localStorage.getItem("my-tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('Select');
  const [editingId, setEditingId] = useState(null)
  
  useEffect(() => {
    localStorage.setItem("my-tasks", JSON.stringify(tasks));
  }, [tasks]);
  
  const addTask = () => {
    if (editingId !== null) {
      saveEdit();
      return;
    }
    if (input.trim() === "")  return;
    const newTask = {
      id: Date.now(),
      text: input,
      priority: priority, 
      completed: false, 
    };
    setTasks([...tasks, newTask]);
    setInput('');
    setPriority('Select');
  }
  
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));


    if (id === editingId) {
      setInput('');
      setPriority('Select');
      setEditingId(null)
    }
  }
  
  const ToggleTask = (id) => {
    setTasks(tasks.map((task) => 
      task.id === id ? {...task, completed: !task.completed} : task)
  );
  }

  const startEdit = (task) =>  {
    setInput(task.text);
    setPriority(task.priority);
    setEditingId(task.id);
  }

  const cancelEdit = () => {
    setInput('');
    setPriority('Select');
    setEditingId(null);
  }

  const saveEdit = () => {
    if(input.trim() === "") return;
    setTasks(
      tasks.map((task) => task.id === editingId ? {...task, text: input, priority: priority} : task)
    )

    setInput('');
    setPriority('Select');
    setEditingId(null);
  };

  const clearAll = () => {
    setTasks([]);
    localStorage.removeItem("my-tasks");
  }



  return (
    <div className='min-h-screen bg-linear-to-br from-[#1a1033] via-[#2d1b69] to-[#0f0a2e] flex justify-center pt-10 px-4 font-sans text-white '>
      <div className='w-full max-w-137.5 h-fit bg-white/10 backdrop-blur-md border border-white/15 rounded-[20px] p-7 shadow-2xl'>
        <h1 className="text-center text-[20px] font-bold mb-6" >My To-Do <span className='text-violet-400'>List</span></h1>
        
        <TodoForm input={input}
        setInput={setInput} 
        priority={priority} 
        setPriority={setPriority} 
        addTask={addTask} 
        isEditing={editingId !== null} 
        onCancel={cancelEdit}/>

        <div className='max-h-87.5 overflow-y-auto pr-1 todo-scroll '>
          <TodoList tasks={tasks} 
          onDelete={deleteTask}
          onToggle={ToggleTask} 
          onEdit={startEdit}
          onClearAll={clearAll} />
        </div>
      </div>
    </div>
  )
}

export default App