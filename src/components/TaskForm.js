import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../store';

function TaskForm() {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = text.trim();
    if (!trimmed) return; // don't add empty tasks

    // Dispatch an action to add the task to Redux
    dispatch(addTask(trimmed));

    // Clear the input
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex gap-2 mb-3">
      <input
        type="text"
        className="form-control"
        placeholder="Enter a task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        Add
      </button>
    </form>
  );
}

export default TaskForm;
