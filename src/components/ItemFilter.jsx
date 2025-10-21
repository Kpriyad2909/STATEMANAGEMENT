import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../redux/slices/ItemsSlice";
import "./ItemFilter.css";

export default function ItemFilter() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.items.filter);

  return (
    <div className="filter-container">
      <button
        onClick={() => dispatch(setFilter("all"))}
        className={filter === "all" ? "active" : ""}
      >
        All
      </button>
      <button
        onClick={() => dispatch(setFilter("completed"))}
        className={filter === "completed" ? "active" : ""}
      >
        Completed
      </button>
      <button
        onClick={() => dispatch(setFilter("pending"))}
        className={filter === "pending" ? "active" : ""}
      >
        Pending
      </button>
    </div>
  );
}
