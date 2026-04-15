import { useEffect, useState } from "react";
import "./App.css";
function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchTasks = async () => {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5"
      );
      const data = await res.json();
      setTasks(data);
      setLoading(false);
    };
    fetchTasks();
  }, []);
  const addTask = () => {
    if (input.trim() === "") return;
    const newTask = {
      id: Date.now(),
      title: input,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setInput("");
  };
  const deleteTask = (id) => {
    const updated = tasks.filter((task) => task.id !== id);
    setTasks(updated);
  };
  return (
    <div className="container">
      <h1>Todo App</h1>
      <input
        type="text"
        placeholder="Enter task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        />
      <button onClick={addTask}>Add</button>
      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.title}
              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default App;