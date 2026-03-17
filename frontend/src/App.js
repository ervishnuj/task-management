import { useState, useEffect } from "react";

function App() {

  const [tasks,setTasks] = useState([]);
  const [text,setText] = useState("");

  useEffect(()=>{
    fetch("http://localhost:3000/tasks")
    .then(res => res.json())
    .then(data => setTasks(data));
  },[]);

  const addTask = async () => {

    await fetch("http://localhost:3000/tasks",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({name:text})
    });
    window.location.reload();
    setText("");
  };

  return (
    <div>

      <h1>Mini Task Manager</h1>

      <input
      value={text}
      onChange={(e)=>setText(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>{task.name}</li>
        ))}
      </ul>

    </div>
  );
}

export default App;