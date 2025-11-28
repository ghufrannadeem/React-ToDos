import TodoItem from "./TodoItem";

function TodoList({ todolist, filteredList, setTodolist }) {
  return (
    <div className="outerDiv">
      <ul>
        {filteredList.map((value, index) => (
          <TodoItem
            key={index}
            value={value}
            indexNumber={index}
            todolist={todolist}
            setTodolist={setTodolist}
          />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
