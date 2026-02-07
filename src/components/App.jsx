import "./App.css";
import initialTasks from ".././tasks.json";
import TaskList from "./TaskList/TaskList";
import { useState } from "react";
import AddForm from "./AddForm/AddForm";
import FilterTask from "./FilterTask/FilterTask";
function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("");
  const addTasks = (newTask) => setTasks((prev) => [...prev, newTask]);

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((item) => item.id !== id));
  };
  const onFilteredTask = tasks.filter((item) =>
    item.text.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div className="wrapper">
      <h1>Task-list</h1>
      <AddForm addTasks={addTasks} />
      <FilterTask value={filter} setFilter={setFilter} />
      <TaskList deleteTask={deleteTask} tasks={onFilteredTask} />
      {!tasks.length && <p>Відсутні будь-які задачі</p>}
    </div>
  );
}

export default App;
