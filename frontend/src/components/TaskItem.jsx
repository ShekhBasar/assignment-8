function TaskItem({ task, onToggle, onDelete, onRename, isLoading }) {
  const handleRename = () => {
    const nextTitle = window.prompt('Edit task title:', task.title);

    if (nextTitle === null) {
      return;
    }

    if (!nextTitle.trim()) {
      return;
    }

    onRename(task._id, nextTitle.trim(), task.completed);
  };

  return (
    <li className="task-item">
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task._id, task.title, !task.completed)}
          disabled={isLoading}
        />
        <span className={task.completed ? 'done' : ''}>{task.title}</span>
      </label>

      <div className="task-actions">
        <button onClick={handleRename} disabled={isLoading}>Edit</button>
        <button onClick={() => onDelete(task._id)} disabled={isLoading}>Delete</button>
      </div>
    </li>
  );
}

export default TaskItem;
