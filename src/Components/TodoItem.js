import { useState } from 'react';

function TodoItem({ todo, indexInFiltered, todolist, setTodolist }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);

  // find real index in original todolist using id
  const realIndex = todolist.findIndex(t => t.id === todo.id);

  // Toggle complete by id
  const toggleComplete = () => {
    const updated = todolist.map(t =>
      t.id === todo.id ? { ...t, completed: !t.completed } : t
    );
    setTodolist(updated);
  };

  // Delete by id
  const deleteRow = () => {
    const updated = todolist.filter(t => t.id !== todo.id);
    setTodolist(updated);
  };

  // Save edited text (keeps position same)
  const saveEdit = () => {
    const trimmed = editValue.trim();
    if (!trimmed) return;

    // duplicate check (excluding current item)
    if (todolist.some(t => t.text === trimmed && t.id !== todo.id)) {
      alert("ToDo Name Already exists!");
      return;
    }

    const updated = todolist.map(t =>
      t.id === todo.id ? { ...t, text: trimmed } : t
    );
    setTodolist(updated);
    setIsEditing(false);
  };

  // Move up in original list
  const moveUp = () => {
    if (realIndex <= 0) return;
    const updated = [...todolist];
    [updated[realIndex - 1], updated[realIndex]] = [updated[realIndex], updated[realIndex - 1]];
    setTodolist(updated);
  };

  // Move down in original list
  const moveDown = () => {
    if (realIndex === -1 || realIndex >= todolist.length - 1) return;
    const updated = [...todolist];
    [updated[realIndex + 1], updated[realIndex]] = [updated[realIndex], updated[realIndex + 1]];
    setTodolist(updated);
  };

  return (
    <li>
      <input type="checkbox" checked={todo.completed} onChange={toggleComplete} />

      {isEditing ? (
        <>
          <input value={editValue} onChange={(e) => setEditValue(e.target.value)} />
          <button onClick={saveEdit}>Save</button>
          <button onClick={() => { setIsEditing(false); setEditValue(todo.text); }}>Cancel</button>
        </>
      ) : (
        <>
          <span className={`val ${todo.completed ? 'completed' : ''}`}>{todo.text}</span>

          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={moveUp} title="Move up">&#8593;</button>
          <button onClick={moveDown} title="Move down">&#8595;</button>
          <span onClick={deleteRow} className="delete" title="Delete">&times;</span>
        </>
      )}
    </li>
  );
}

export default TodoItem;
