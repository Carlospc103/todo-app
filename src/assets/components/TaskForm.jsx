import React from "react";
import { useState } from "react";

const TaskForm = ({ addTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const regex = /^(?:.*[A-Za-z]){4,}.*$/;
    if (!regex.test(title)) {
      alert("El Titulo es muy corto");
      return;
    } else if (!regex.test(description)) {
      alert("La descripcion es muy corta");
      return;
    }
    const task = {
      id: Date.now(),
      title,
      description,
      completada: false,
    };
    addTask(task);
    setTitle("");
    setDescription("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-3/4 items-center justify-center mx-auto gap-3 flex-col sm:flex-row"
    >
      <div className="flex justify-center items-center flex-col w-max gap-3 my-3.5">
        <input
          type="text"
          placeholder="Titulo de la tarea"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="sm:w-96 w-72 border-2 border-black rounded-full px-4 py-2 text-lg bg-gray-200"
        />
        <input
          type="text"
          placeholder="Detalles de la tarea..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="sm:w-96 w-72 border-2 border-black rounded-full px-4 py-2 text-lg bg-gray-200"
        />
      </div>
      <button className="sm:w-20 sm:h-20 bg-green-500 rounded-full flex items-center justify-center font-bold w-full h-16">
        <i className="fa-solid fa-plus text-4xl"></i>
      </button>
    </form>
  );
};

export default TaskForm;
