import { useState } from "react";

function TodoItem({ value, indexNumber, todolist, setTodolist }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value.text);

  const deleteRow = () => {
    const finalData = todolist.filter((v, i) => i !== indexNumber);
    setTodolist(finalData);
  };

  const toggleComplete = () => {
    const updatedList = [...todolist];
    updatedList[indexNumber].completed = !updatedList[indexNumber].completed;
    setTodolist(updatedList);
  };

  const saveEdit = () => {
    if (editValue.trim() === "") return;

    const updatedList = [...todolist];
    updatedList[indexNumber].text = editValue;
    setTodolist(updatedList);

    setIsEditing(false);
  };

  return (
    <li>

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

export default TodoItem;
