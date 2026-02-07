import React from "react";

const FilterTask = ({ value, setFilter }) => {
  const handleChange = (e) => {
    e.preventDefault();
    setFilter(e.target.value);
  };

  return (
    <div>
      <label htmlFor="22">
        SearchTask{" "}
        <input
          onChange={handleChange}
          value={value}
          className="wrappFilter"
          type="text"
        />
      </label>
      <p>{value}</p>
    </div>
  );
};

export default FilterTask;
