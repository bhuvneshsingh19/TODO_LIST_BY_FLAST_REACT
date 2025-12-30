import React, { useState } from 'react';
import { api } from '../api';

const TaskItem = ({ task, onUpdate }) => {
    const [commentInput, setCommentInput] = useState("");
    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editContent, setEditContent] = useState("");

    const handleAddComment = async () => {
        if (!commentInput) return;
        await api.addComment(task.id, commentInput);
        setCommentInput("");
        onUpdate(); // Refresh the parent list
    };

    const handleDeleteComment = async (id) => {
        await api.deleteComment(id);
        onUpdate();
    };

    const handleStartEdit = (comment) => {
        setEditingCommentId(comment.id);
        setEditContent(comment.content);
    };

    const handleSaveEdit = async (id) => {
        await api.updateComment(id, editContent);
        setEditingCommentId(null);
        onUpdate();
    };

    return (
        <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>{task.title}</h3>
                <button onClick={() => api.deleteTask(task.id).then(onUpdate)} style={{ color: 'red' }}>
                    Delete Task
                </button>
            </div>

            <div style={{ marginLeft: '20px' }}>
                <h4>Comments</h4>
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {task.comments.map(comment => (
                        <li key={comment.id} style={{ marginBottom: '8px', background: '#f9f9f9', padding: '5px' }}>
                            {editingCommentId === comment.id ? (
                                <>
                                    <input 
                                        value={editContent} 
                                        onChange={(e) => setEditContent(e.target.value)} 
                                    />
                                    <button onClick={() => handleSaveEdit(comment.id)}>Save</button>
                                    <button onClick={() => setEditingCommentId(null)}>Cancel</button>
                                </>
                            ) : (
                                <>
                                    <span>{comment.content}</span>
                                    <div style={{ fontSize: '0.8em', marginTop: '5px' }}>
                                        <button onClick={() => handleStartEdit(comment)}>Edit</button>
                                        <button onClick={() => handleDeleteComment(comment.id)}>Delete</button>
                                    </div>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
                
                <div style={{ marginTop: '10px' }}>
                    <input 
                        value={commentInput} 
                        onChange={(e) => setCommentInput(e.target.value)}
                        placeholder="Write a comment..." 
                    />
                    <button onClick={handleAddComment}>Post Comment</button>
                </div>
            </div>
        </div>
    );
};

export default TaskItem;