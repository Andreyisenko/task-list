import React from "react";
import Task from "../Task/Task";

const TaskList = ({ tasks, deleteTask }) => {
  return (
    <div>
      <ul className="wrapperList">
        {tasks.map((item) => {
          return (
            <li className="item" key={item.id}>
              <Task deleteTask={deleteTask} item={item} />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TaskList;
