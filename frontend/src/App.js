import React from 'react';
import './App.css';
import TaskList from './components/TaskList'; // Added 'components/' to the path

function App() {
  return (
    <div className="App">
      <TaskList />
    </div>
  );
}

export default App;