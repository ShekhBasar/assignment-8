import { useEffect, useState } from 'react';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import { fetchTasks, addTask, updateTask, deleteTask } from './services/taskApi';

function App() {
  // Main task list state
  const [tasks, setTasks] = useState([]);

  // Search input state
  const [searchText, setSearchText] = useState('');

  // Simple loading + error states
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // This function gets tasks from backend
  // I call this again after add/update/delete so UI stays updated
  const getTasksFromApi = async (queryText = '') => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await fetchTasks(queryText);

      if (response.data && response.data.tasks) {
        setTasks(response.data.tasks);
      } else {
        setTasks([]);
      }
    } catch (error) {
      setErrorMessage('Could not load tasks. Please check backend server.');
      setTasks([]);
    }

    setIsLoading(false);
  };

  // First time page load, fetch all tasks
  useEffect(() => {
    getTasksFromApi();
  }, []);

  // Search tasks while typing
  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchText(value);
    // not using debounce now (kept simple for learning)
    getTasksFromApi(value);
  };

  // Add new task
  const handleAddTask = async (title) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      await addTask({ title, completed: false });
      await getTasksFromApi(searchText);
    } catch (error) {
      setErrorMessage('Could not add task.');
      setIsLoading(false);
    }
  };

  // Toggle complete / incomplete
  const handleToggleTask = async (id, title, completed) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      // send both title and completed to backend update API
      await updateTask(id, { title, completed });
      await getTasksFromApi(searchText);
    } catch (error) {
      setErrorMessage('Could not update task status.');
      setIsLoading(false);
    }
  };

  // Edit title
  const handleRenameTask = async (id, title, completed) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      await updateTask(id, { title, completed });
      await getTasksFromApi(searchText);
    } catch (error) {
      setErrorMessage('Could not update task title.');
      setIsLoading(false);
    }
  };

  // Delete one task
  const handleDeleteTask = async (id) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      await deleteTask(id);
      await getTasksFromApi(searchText);
    } catch (error) {
      setErrorMessage('Could not delete task.');
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1>To-Do List App</h1>
      <p className="subtitle">Node + Express + MongoDB + React</p>

      <AddTask onAdd={handleAddTask} isLoading={isLoading} />

      <input
        className="search-input"
        type="text"
        placeholder="Search tasks"
        value={searchText}
        onChange={handleSearch}
      />

      {isLoading && <p className="info-text">Loading...</p>}
      {errorMessage && <p className="error-text">{errorMessage}</p>}

      <TaskList
        tasks={tasks}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
        onRename={handleRenameTask}
        isLoading={isLoading}
      />
    </div>
  );
}

export default App;
