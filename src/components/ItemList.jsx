import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteItem, editItem, toggleStatus } from "../redux/slices/ItemsSlice";
import "./ItemList.css";

export default function ItemList() {
  const dispatch = useDispatch();
  const { list, filter } = useSelector((state) => state.items);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const filteredList = list.filter((item) => {
    if (filter === "completed") return item.completed;
    if (filter === "pending") return !item.completed;
    return true;
  });

  return (
    <div className="item-list">
      {filteredList.length === 0 && <p>No Tasks to Show.</p>}

      {filteredList.map((item) => (
        <div key={item.id} className="item">
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => dispatch(toggleStatus(item.id))}
          />
          {editId === item.id ? (
            <>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button
                onClick={() => {
                  dispatch(editItem({ id: item.id, newText: editText }));
                  setEditId(null);
                }}
              >
                Save
              </button>
            </>
          ) : (
            <span className={item.completed ? "completed" : ""}>
              {item.text}
            </span>
          )}
          <button
            onClick={() => dispatch(deleteItem(item.id))}
            className="delete"
          >
            Delete
          </button>
          <button
            onClick={() => {
              setEditId(item.id);
              setEditText(item.text);
            }}
            className="edit"
          >
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}
