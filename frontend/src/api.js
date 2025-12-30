const BASE_URL = 'http://127.0.0.1:5000/api';

export const api = {
    getTasks: () => fetch(`${BASE_URL}/tasks`).then(res => res.json()),
    
    createTask: (title) => fetch(`${BASE_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
    }).then(res => res.json()),

    deleteTask: (id) => fetch(`${BASE_URL}/tasks/${id}`, { method: 'DELETE' }),

    addComment: (taskId, content) => fetch(`${BASE_URL}/tasks/${taskId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
    }).then(res => res.json()),

    // ADD THIS FUNCTION BELOW:
    updateComment: (id, content) => fetch(`${BASE_URL}/comments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
    }).then(res => res.json()),

    deleteComment: (id) => fetch(`${BASE_URL}/comments/${id}`, { method: 'DELETE' })
};