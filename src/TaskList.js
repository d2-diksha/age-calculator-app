import React, { useState } from "react";

export const TaskList = () => {
  // Initial tasks
  const [tasks, setTasks] = useState([
    { id: 1, name: "Task 1", status: "done" },
    { id: 2, name: "Task 2", status: "not done" },
    { id: 3, name: "Task 3", status: "done" }
  ]);

  // Function to toggle task status
  const toggleStatus = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, status: task.status === "done" ? "not done" : "done" }
        : task
    );
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h2>Employee Task Management</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              margin: "10px 0",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <span>
              <strong>{task.name}</strong> -{" "}
              <span
                style={{
                  color: task.status === "done" ? "green" : "red",
                  fontWeight: "bold"
                }}
              >
                {task.status}
              </span>
            </span>
            <button
              onClick={() => toggleStatus(task.id)}
              style={{
                padding: "5px 10px",
                border: "none",
                borderRadius: "4px",
                backgroundColor: "#007bff",
                color: "white",
                cursor: "pointer"
              }}
            >
              Toggle Status
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
