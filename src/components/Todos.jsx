import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, removeTodo } from "../features/ToDoList";
import "../styles/todoStyle.css";

function Todo() {
  const [input, setInput] = useState("");
  const todos = useSelector((state) => state.todoList.value);
  const dispatch = useDispatch();
  const handleAddTodo = () => {
    if (input.trim()) {
      dispatch(addTodo(input));
      setInput("");
    }
  };
  return (
    <div className="container">
      <h1>To Do List</h1>
      <div className="ListToDo">
        <ul className="TodoList">
          {todos.map((todo) => (
            <li key={todo.id}>
              {todo.text}
              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="BtnRemove"
              >
                Remove Task 
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <input
          value={input}
          type="text"
          placeholder="Add a Task"
          className="Input-item"
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleAddTodo} className="BtnAdd">
          Add Task
        </button>
      </div>
    </div>
  );
}
export default Todo;
