import { useState } from "react";
import "./App.css";

import { RiPageSeparator, RiPlayListAddFill } from "react-icons/ri";
import { MdDelete, MdEdit } from "react-icons/md";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    if (editingIndex !== null) {
      const updatedTodos = [...todos];
      updatedTodos[editingIndex].text = text;
      setTodos(updatedTodos);
      setEditingIndex(null);
    } else {
      setTodos([...todos, { text, completed: false }]);
    }

    setText("");
  };

  const toggleComplete = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const editTodo = (index) => {
    setText(todos[index].text);
    setEditingIndex(index);
  };

  return (
    <div className="app">
      <div className="todo-list">
        <h1 className="name">Todo List</h1>
        <h3 className="title">
          {editingIndex !== null ? "Edit Todo" : "Add Todo"}
        </h3>

        <form onSubmit={handleSubmit}>
          <input
            className="text"
            type="text"
            placeholder="Enter your task..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="btn" type="submit">
            {editingIndex !== null ? "Update" : <RiPageSeparator />}
          </button>
        </form>

        <ul>
          {todos.map((todo, index) => (
            <li key={index}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(index)}
              />
              <span className={todo.completed ? "completed" : ""}>
                {todo.text}
              </span>
              <button
                className="edit-btn"
                onClick={() => editTodo(index)}
                title="Edit"
              >
                <MdEdit />
              </button>
              <button onClick={() => deleteTodo(index)}>
                <MdDelete />
              </button>
            </li>
          ))}
        </ul>

        {todos.length > 0 && (
          <button onClick={() => setTodos([])}>Clear All</button>
        )}
      </div>
    </div>
  );
}

export default App;