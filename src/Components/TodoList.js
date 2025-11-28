import TodoItem from './TodoItem';

function TodoList({ todolist, filteredList, setTodolist }) {
  return (
    <div className="outerDiv">
      <ul>
        {filteredList.map((todo, idx) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            indexInFiltered={idx}
            todolist={todolist}
            setTodolist={setTodolist}
          />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
