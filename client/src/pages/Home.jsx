import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import useTasks from '../hooks/useTasks';

const Home = () => {
  const { tasks } = useTasks();
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <main className="home">
      <div className="container">
        <div className="header">
          <h1 className="page-title">My Tasks</h1>
          <span className="task-count">{completed}/{tasks.length} completed</span>
        </div>
        <TaskForm />
        <TaskList />
      </div>
    </main>
  );
};

export default Home;