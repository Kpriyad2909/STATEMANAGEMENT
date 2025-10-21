import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteItem, toggleStatus, editItem } from "../redux/slices/ItemsSlice";
import "./ItemList.css";

export default function ItemList() {
  const dispatch = useDispatch();
  const { list, filter } = useSelector((state) => state.items);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const filteredList = list.filter((item) => {
    if (filter === "completed") return item.completed;
    if (filter === "pending") return !item.completed;
    return true;
  });

  const handleEdit = (item) => {
    setEditId(item.id);
    setEditName(item.name);
    setEditDesc(item.description);
  };

  const handleSave = (id) => {
    dispatch(editItem({ id, name: editName, description: editDesc }));
    setEditId(null);
  };

  return (
    <div className="table-container">
      {filteredList.length === 0 ? (
        <p>No tasks to show.</p>
      ) : (
        <table className="task-table">
          <thead>
            <tr>
              <th>Task ID</th>
              <th>Task Name</th>
              <th>Task Description</th>
              <th>Task Status</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>
                  {editId === item.id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    item.name
                  )}
                </td>
                <td>
                  {editId === item.id ? (
                    <input
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                    />
                  ) : (
                    item.description
                  )}
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => dispatch(toggleStatus(item.id))}
                  />
                </td>
                <td>
                  {editId === item.id ? (
                    <button
                      className="save-btn"
                      onClick={() => handleSave(item.id)}
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                  )}
                </td>
                <td>
                  <button
                    onClick={() => dispatch(deleteItem(item.id))}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
