import React, { useState, useEffect } from 'react';
import { api } from '../api'; // Note: '../' goes UP one folder to find api.js in src/
import TaskItem from './TaskItem';

const TaskList = () => {
    const [tasks, setTasks] = useState([]);
    const [taskTitle, setTaskTitle] = useState("");

    useEffect(() => { loadTasks(); }, []);

    const loadTasks = async () => {
        const data = await api.getTasks();
        setTasks(data);
    };

    const handleCreateTask = async () => {
        if (!taskTitle) return;
        await api.createTask(taskTitle);
        setTaskTitle("");
        loadTasks();
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
            <div style={{ marginBottom: '30px', textAlign: 'center' }}>
                <input 
                    value={taskTitle} 
                    onChange={(e) => setTaskTitle(e.target.value)}
                    placeholder="Enter new task name"
                    style={{ padding: '8px', width: '70%' }}
                />
                <button onClick={handleCreateTask} style={{ padding: '8px 15px' }}>Add Task</button>
            </div>

            {tasks.map(task => (
                <TaskItem key={task.id} task={task} onUpdate={loadTasks} />
            ))}
        </div>
    );
};

export default TaskList;