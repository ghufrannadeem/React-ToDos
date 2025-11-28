import './App.css';
import { useState, useEffect } from 'react';
import TodoForm from './Components/TodoForm';
import TodoList from './Components/TodoList';

function App() {
  const [todolist, setTodolist] = useState([]);
  const [filter, setFilter] = useState("All");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("todolist");
    if (saved) {
      setTodolist(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todolist", JSON.stringify(todolist));
  }, [todolist]);

  // Filter logic
  const filteredList = todolist.filter(todo => {
    if (filter === "All") return true;
    if (filter === "Active") return !todo.completed;
    if (filter === "Completed") return todo.completed;
    return true;
  });

  return (
    <div className="App">
      <div className="container">

        <h1>ToDo List</h1>

        {/* Form Component */}
        <TodoForm todolist={todolist} setTodolist={setTodolist} />

        {/* Filters */}
        <div className="filters">
          <button onClick={() => setFilter("All")}>All</button>
          <button onClick={() => setFilter("Active")}>Active</button>
          <button onClick={() => setFilter("Completed")}>Completed</button>
        </div>

        {/* Todo List Component */}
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
