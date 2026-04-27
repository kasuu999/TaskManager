import { useState } from 'react';
import useTasks from '../hooks/useTasks';

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { addTask } = useTasks();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      setSubmitting(true);
      await addTask(title.trim());
      setTitle('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={submitting}
      />
      <button className="btn-add" type="submit" disabled={submitting || !title.trim()}>
        {submitting ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
};

export default TaskForm;