import "./App.css";
import tasks from ".././tasks.json";
import TaskList from "./TaskList/TaskList";
function App() {
  console.log("ss");
  console.log(tasks);

  return (
    <div className="wrapper">
      <h1>Task-list</h1>
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
