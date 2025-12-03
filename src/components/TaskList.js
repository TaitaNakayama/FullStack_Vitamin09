import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteTask } from '../store';

function TaskList() {
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  if (tasks.length === 0) {
    return <p className="text-muted">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="list-group">
      {tasks.map((task, index) => (
        <li
          key={index}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <span>{task}</span>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => dispatch(deleteTask(index))}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
