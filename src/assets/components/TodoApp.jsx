import React from "react";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";
import { useState } from "react";
import TodoLogo from "../components/img/todoLogo.png";

const TodoApp = () => {
  const [tasks, setTasks] = useState([]);

  function addTask(newTask) {
    setTasks([...tasks, newTask]);
  }
  function remove(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }
  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completada: !task.completada } : task
      )
    );
  }
  function editTask(id, newTitle, newDescription) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, title: newTitle, description: newDescription }
          : task
      )
    );
  }

  return (
    <div className="m-4">
      <div className="flex justify-center items-center gap-3">
        <h1 className="text-5xl font-semibold">To Do List</h1>
        <img className="w-20" src={TodoLogo} alt="Logo de la aplicacion" />
      </div>
      <TaskForm addTask={addTask} />
      {tasks.map((task) => (
        <TaskItem
          task={task}
          key={task.id}
          remove={remove}
          toggleTask={toggleTask}
          editTask={editTask}
        />
      ))}
    </div>
  );
};

export default TodoApp;
