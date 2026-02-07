import { nanoid } from "nanoid";
const AddForm = ({ addTasks }) => {
  const taskId = nanoid();

  const handleEdd = (event) => {
    event.preventDefault();
    const data = event.target.elements.taskName.value;
    if (data.trim() === "") {
      return;
    }
    addTasks({ text: data, id: taskId });
    event.target.reset();
  };
  return (
    <div className="wrapForm">
      <form onSubmit={handleEdd}>
        <input name="taskName" className="Addinp" type="text" />
        <button className="Addbtn" type="submit">
          Add task
        </button>
      </form>
    </div>
  );
};

export default AddForm;
