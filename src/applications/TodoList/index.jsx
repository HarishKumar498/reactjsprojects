import React, { useState } from "react";
import "./TodoList.css";

const TodoList = () => {
  const [todo, setTodo] = useState("");
  const [todoList, setTodoList] = useState([]);

  const handleChange = (e) => {
    setTodo(e.target.value);
  };
  const handleClick = () => {
    const trimmedTodo = todo.trim();
    if (!trimmedTodo) return;

    const newTodo = {
      id: crypto.randomUUID(),
      completed: false,
      text: trimmedTodo,
    };

    setTodoList((prev) => [...prev, newTodo]);
    setTodo("");
  };
  const handleComplete = (id) => {
    setTodoList((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };
  const handleDelete = (id) => {
    setTodoList((prev) => prev.filter((task) => task.id !== id));
  };

  const remainingTasks = todoList.filter((task) => !task.completed).length;

  return (
    <div className="page-wrapper">
      <div className="container">
        <h1>My Todo List</h1>
        <div className="todoinput">
          <input
            type="text"
            value={todo}
            onChange={handleChange}
            placeholder="Enter your task"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleClick();
              }
            }}
          />
          <button onClick={handleClick}>➕ Add</button>
        </div>

        <div className="todolist">
          {todoList?.map((task) => (
            <div
              key={task.id}
              className="listview"
            >
              <input
                type="checkbox"
                checked={task.completed}
                onClick={() => handleComplete(task.id)}
              />
              <span
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                }}
              >
                {task.text}
              </span>
              <button onClick={() => handleDelete(task.id)}>🗑️</button>
            </div>
          ))}
        </div>
        <h4>{remainingTasks} {remainingTasks === 1 ? "task" : "tasks"} remaining</h4>
        <button onClick={() => setTodoList([])}>Clear All</button>
      </div>
    </div>
  );
};

export default TodoList;
