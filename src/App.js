import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [todolist, setTodolist] = useState([]);
  const [toname, setToname] = useState("");
  const [filter, setFilter] = useState("All"); // All | Active | Completed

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

  // Add new todo
  const saveToDoList = (event) => {
    event.preventDefault();
    if (toname.trim() === "") return;

    if (!todolist.some(todo => todo.text === toname)) {
      setTodolist([...todolist, { text: toname, completed: false }]);
    } else {
      alert("ToDo Name Already exists!");
    }

    setToname("");
  };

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

        <div className="myForm">
          <form onSubmit={saveToDoList}>
            <input
              type="text"
              value={toname}
              onChange={(e) => setToname(e.target.value)}
              placeholder="Enter todo..."
            />
            <button>Save</button>
          </form>
        </div>

        {/* FILTER BUTTONS */}
        <div className="filters">
          <button onClick={() => setFilter("All")}>All</button>
          <button onClick={() => setFilter("Active")}>Active</button>
          <button onClick={() => setFilter("Completed")}>Completed</button>
        </div>

        <div className="outerDiv">
          <ul>
            {filteredList.map((value, index) => (
              <ToDoListItems
                key={index}
                value={value}
                indexNumber={index}
                todolist={todolist}
                setTodolist={setTodolist}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;

function ToDoListItems({ value, indexNumber, todolist, setTodolist }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value.text);

  // Delete todo
  const deleteRow = () => {
    const finalData = todolist.filter((v, i) => i !== indexNumber);
    setTodolist(finalData);
  };

  // Toggle complete
    const toggleComplete = () => {
    const updatedList = [...todolist];
    updatedList[indexNumber].completed = !updatedList[indexNumber].completed;
    setTodolist(updatedList);
  };

  // Save edited todo
  const saveEdit = () => {
    if (editValue.trim() === "") return;

    if (todolist.some(todo => todo.text === editValue && todo.text !== value.text)) {
      alert("ToDo Name Already exists!");
      return;
    }

    const updatedList = [...todolist];
    updatedList[indexNumber].text = editValue;
    setTodolist(updatedList);
    setIsEditing(false);
  };

  return (
    <li>

      {/* Checkbox for Complete */}
      <input
        type="checkbox"
        checked={value.completed}
        onChange={toggleComplete}
      />

      {isEditing ? (
        <>
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
          />
          <button onClick={saveEdit}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <span
            className="val"
            style={{
              textDecoration: value.completed ? "line-through" : "none",
              opacity: value.completed ? 0.6 : 1
            }}
          >
            {value.text}
          </span>

          <button onClick={() => setIsEditing(true)}>Edit</button>

          <span onClick={deleteRow} className="delete">
            &times;
          </span>
        </>
      )}
    </li>
  );
}
