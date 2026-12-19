
const TaskCard = ({ task, onToggleComplete, onDelete, onEdit }) => {
  return (
    <div className="task-card">
      <div className="task-details">
        <h3 className={task.isCompleted ? "completed" : ""}>
          {task.title}
        </h3>

        <p>{task.description || "No description provided."}</p>

        {task.dueDate && (
          <p>
            Due date: {new Date(task.dueDate).toLocaleDateString()}
          </p>
        )}

        <span className={task.isCompleted ? "status-completed" : "status-pending"}>
          {task.isCompleted ? "Completed" : "Pending"}
        </span>
      </div>

      <div className="task-actions">
        <button onClick={() => onToggleComplete(task)}>
          {task.isCompleted ? "Mark Pending" : "Mark Completed"}
        </button>

        <button onClick={() => onEdit(task)}>
          Edit
        </button>

        <button onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
