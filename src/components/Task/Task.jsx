import React from "react";

const Task = ({ item, deleteTask }) => {
  return (
    <div>
      <p style={{ margin: "10px" }}>{item.text}</p>
      <button onClick={() => deleteTask(item.id)} className="btn" type="button">
        Delete
      </button>
    </div>
  );
};

export default Task;
