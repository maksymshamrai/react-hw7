import React, { Component } from "react";
import "./TaskList.css";

class TaskList extends Component {
  static tasks = [
    { id: 1, text: "Завдання 1" },
    { id: 2, text: "Завдання 2" },
    { id: 3, text: "Завдання 3" }
  ];

  deleteTask = (id) => {
    TaskList.tasks = TaskList.tasks.filter(task => task.id !== id);
    this.forceUpdate();
  };

  render() {
    return (
      <div className="task-container">
        <h2>Список завдань</h2>
        <ul>
          {TaskList.tasks.map(task => (
            <li key={task.id} className="task-item">
              {task.text}
              <button
                className="delete-btn"
                onClick={() => this.deleteTask(task.id)}
              >
                Видалити
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default TaskList;
