import { TaskProvider } from './context/TaskContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import './styles/main.css';

const App = () => {
  return (
    <TaskProvider>
      <Navbar />
      <Home />
    </TaskProvider>
  );
};

export default App;