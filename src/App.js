import './App.css';
import { useState, useEffect } from 'react';
import TodoForm from './Components/TodoForm';
import TodoList from './Components/TodoList';

function App() {
  const [todolist, setTodolist] = useState([]);
  const [filter, setFilter] = useState("All"); // All | Active | Completed

  // Load from localStorage (once on mount)
  useEffect(() => {
    const saved = localStorage.getItem("todolist");
    if (saved) {
      setTodolist(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage whenever todolist changes
  useEffect(() => {
    localStorage.setItem("todolist", JSON.stringify(todolist));
  }, [todolist]);

  // filtered list (for UI)
  const filteredList = todolist.filter(todo => {
    if (filter === "Active") return !todo.completed;
    if (filter === "Completed") return todo.completed;
    return true; // All
  });

  return (
    <div className="App">
      <div className="container">
        <h1>ToDo List</h1>

        {/* Form: add new todo */}
        <TodoForm todolist={todolist} setTodolist={setTodolist} />

        {/* Filter buttons */}
        <div className="filters">
          <button
            className={filter === "All" ? "active" : ""}
            onClick={() => setFilter("All")}
          >All</button>

          <button
            className={filter === "Active" ? "active" : ""}
            onClick={() => setFilter("Active")}
          >Active</button>

          <button
            className={filter === "Completed" ? "active" : ""}
            onClick={() => setFilter("Completed")}
          >Completed</button>
        </div>

        {/* Todo list */}
        <TodoList
          todolist={todolist}
          filteredList={filteredList}
          setTodolist={setTodolist}
        />
      </div>
    </div>
  );
}

export default App;
