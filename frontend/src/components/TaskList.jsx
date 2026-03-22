import TaskItem from './TaskItem';

function TaskList({ tasks, onToggle, onDelete, onRename, isLoading }) {
  if (!tasks.length) {
    return <p className="info-text">No tasks found.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onRename={onRename}
          isLoading={isLoading}
        />
      ))}
    </ul>
  );
}

export default TaskList;
