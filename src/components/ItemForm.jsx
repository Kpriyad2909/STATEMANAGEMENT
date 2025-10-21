import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/slices/ItemsSlice";
import "./ItemForm.css";

export default function ItemForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      alert("Please enter both task name and description.");
      return;
    }
    dispatch(addItem({ name, description }));
    setName("");
    setDescription("");
  };

  return (
    <div className="form-container">
      <h2>Add New Task</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <div className="flex-row">
          <div className="form-group">
            <label>Task Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter task name"
            />
          </div>
          <div className="form-group">
            <label>Task Description:</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
            />
          </div>
        </div>
        <button type="submit" className="add-btn">
          Add Task
        </button>
      </form>
    </div>
  );
}
