import TaskItem from './TaskItem';
import useTasks from '../hooks/useTasks';

const TaskList = () => {
  const { tasks, loading, error } = useTasks();

  if (loading) return <p className="status-msg">Loading tasks...</p>;
  if (error) return <p className="status-msg error">{error}</p>;
  if (tasks.length === 0) return <p className="status-msg">No tasks yet. Add one above!</p>;

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;