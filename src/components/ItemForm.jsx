import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/slices/ItemsSlice";
import "./ItemForm.css";

export default function ItemForm() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    dispatch(addItem(text));
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <input
        type="text"
        placeholder="Enter new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}
