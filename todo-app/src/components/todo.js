import { useState, useEffect } from "react";
import React from "react";
import "./todo.scss";
import { IoLogIn } from "react-icons/io5";

const Todo = () => {
  const [data, setData] = React.useState("");
  const [tasks, setTasks] = useState([]);
  const [id, setId] = useState(0);
  const [editTask, setEditTask] = useState(false);

  useEffect(() => {
    console.log("tasks updated:", tasks);
  }, [tasks]);

  const handleIdGenerator = (data) => {
    if (data === "") {
      alert("Please enter a task!");
      return;
    } else if (data.length < 3) {
      alert("Task should be at least 3 characters long!");
      return;
    } else {
      const newTask = {
        id: tasks.length + 1, // auto id
        text: data ? data : "Random Task",
      };
      setTasks((prev) => [...prev, newTask]);
      setData("");
    }
    console.log(tasks);
  };

  const handleDeleteTask = (item) => {
    console.log("Deleting task with id:", item.id);
    const updatedTasks = tasks.filter((task) => task.id !== item.id);
    setTasks(updatedTasks);
  };

  const handleEditTask = (id, text) => {
    console.log("Editing task with id:", id);
    setTasks(tasks.map(task => task.id === id ? { ...task, text } : task));
    // setEditTask(false);
  };

  return (
    <div className="todo-container">
      <div className="todo-box">
        {/* Section 1 */}
        <div className="todo-navbar">
          <h2 className="nav-left">WORKTODO </h2>
          <p className="nav-right"><IoLogIn  /></p>
        </div>
        <div className="todo-header">
          <div className="header-text">
            <h1>Todo App</h1>
            <p>Keep track to Keep it up!</p>
          </div>

          <div className="header-image">
            <p>{tasks.length === 0 ? "" : tasks.length}</p>
          </div>
        </div>

        {/* Section 2 */}
        <div className="input-section">
          <div className="input-field">
            <input type="text" onChange={(e) => setData(e.target.value)} />
          </div>
          <div className="input-add-button">
            <button
              onClick={() => {
                handleIdGenerator(data);
              }}
            >
              Add
            </button>
          </div>
        </div>

        {/* Section 3 */}
        <div className="todo-list">
          {tasks && tasks
            ? tasks.map((task) => (
                <ul className="list-items">
                  <li className="todo-items">
                    <input
                      type="text"
                      id="todo-item-input"
                      value={task.text}
                      onBlur={(e) => {
                        if (editTask) {
                          const editText = e.target.value;
                          handleEditTask(task.id, editText);
                        } else {
                          e.preventDefault();
                        }
                      }}
                    />
                    <button
                      className="edit-button"
                      onClick={() => setEditTask(true)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-button"
                      onClick={() => handleDeleteTask(task)}
                    >
                      Delete
                    </button>
                  </li>
                </ul>
              ))
            : "No Tasks Available"}
        </div>
      </div>

      {/* <div className="todo-item-slect">
        <input
          type="checkbox"
          className="todo-item-checkbox"
          id="todo-item-checkbox"
        />
        <label className="todo-item-label" htmlFor="todo-item-checkbox"></label>
      </div> */}
    </div>
  );
};

export default Todo;

