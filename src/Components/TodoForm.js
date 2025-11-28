import { useState } from 'react';

function TodoForm({ todolist, setTodolist }) {
  const [toname, setToname] = useState("");

  const saveToDoList = (e) => {
    e.preventDefault();
    const text = toname.trim();
    if (!text) return;

    // duplicate check by text
    if (todolist.some(t => t.text === text)) {
      alert("ToDo Name Already exists!");
      return;
    }

    // Add new todo object with unique id
    const newTodo = { id: Date.now(), text, completed: false };
    setTodolist([...todolist, newTodo]);
    setToname("");
  };

  return (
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
  );
}

export default TodoForm;
