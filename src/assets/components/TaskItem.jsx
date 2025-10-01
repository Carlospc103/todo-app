import React from "react";
import { useState } from "react";

const TaskItem = ({ task, remove, toggleTask, editTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);
  const [newDescription, setNewDescription] = useState(task.description);

  function handleEditClick() {
    setIsEditing(true);
  }

  function handleSaveClick() {
    editTask(task.id, newTitle, newDescription);
    setIsEditing(false);
  }

  return (
    <div>
      <div
        className={`sm:w-96 mx-auto rounded-4xl px-3 py-5 my-6 ${
          task.completada ? "bg-red-800" : "bg-blue-300"
        }`}
      >
        {isEditing ? (
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-2xl font-semibold m-1">Edita la tarea</h2>
            <input
              type="text"
              placeholder="Nuevo Titulo"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-11/12 border-2 border-black rounded-full px-4 py-2 text-lg bg-gray-200"
            />
            <input
              type="text"
              placeholder="Nueva Descripcion"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              className="w-11/12 border-2 border-black rounded-full px-4 py-2 text-lg bg-gray-200"
            />
            <button
              onClick={handleSaveClick}
              className="w-max px-3 py-2 rounded-2xl cursor-pointer bg-green-500 border-2 border-black font-semibold"
            >
              Guardar
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div
              className={`text-center ${
                task.completada ? "line-through" : "no-underline"
              }`}
            >
              <h2 className="text-2xl font-semibold m-1">{task.title}</h2>
              <p className="text-lg">{task.description}</p>
            </div>
            <div className="flex w-full justify-around m-2">
              <button
                onClick={() => toggleTask(task.id)}
                className="completada material-symbols-outlined cursor-pointer"
              >
                {task.completada ? "cancel" : "check_box"}
              </button>
              <button
                className="material-symbols-outlined delete-btn cursor-pointer"
                onClick={() => remove(task.id)}
              >
                delete
              </button>
              <button
                className="material-symbols-outlined delete-btn cursor-pointer"
                onClick={handleEditClick}
              >
                edit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
