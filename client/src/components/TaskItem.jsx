import useTasks from '../hooks/useTasks';
import { formatDate } from '../utils/formatDate';

const TaskItem = ({ task }) => {
  const { removeTask, toggleTask } = useTasks();

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-left">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task._id)}
        />
        <div className="task-info">
          <span className="task-title">{task.title}</span>
          <span className="task-date">{formatDate(task.createdAt)}</span>
        </div>
      </div>
      <button className="btn-delete" onClick={() => removeTask(task._id)}>
        Delete
      </button>
    </div>
  );
};

export default TaskItem;