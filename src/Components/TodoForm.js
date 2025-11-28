import { useState } from "react";

function TodoForm({ todolist, setTodolist }) {
  const [toname, setToname] = useState("");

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
