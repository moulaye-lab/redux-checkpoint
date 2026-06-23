// src/components/Task.js
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/todoSlice';
import { ListGroup, Form, Button } from 'react-bootstrap';

function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.description);

  const handleSave = () => {
    if (newText.trim() === "") return;
    dispatch(editTask({ id: task.id, newDescription: newText }));
    setIsEditing(false);
  };

  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center bg-white p-3 border rounded-3 mb-2 shadow-sm">
      <div className="d-flex align-items-center flex-grow-1 me-3">
        <Form.Check 
          type="checkbox"
          checked={task.isDone}
          onChange={() => dispatch(toggleTask(task.id))}
          className="me-3"
        />
        {isEditing ? (
          <Form.Control 
            type="text" 
            value={newText} 
            onChange={(e) => setNewText(e.target.value)}
            className="form-control-sm"
          />
        ) : (
          <span style={{ textDecoration: task.isDone ? 'line-through' : 'none', color: task.isDone ? '#adb5bd' : '#212529' }}>
            {task.description}
          </span>
        )}
      </div>

      <div>
        {isEditing ? (
          <>
            <Button variant="success" size="sm" className="me-2" onClick={handleSave}>Enregistrer</Button>
            <Button variant="secondary" size="sm" onClick={() => setIsEditing(false)}>Annuler</Button>
          </>
        ) : (
          <Button variant="outline-primary" size="sm" onClick={() => setIsEditing(true)}>Modifier</Button>
        )}
      </div>
    </ListGroup.Item>
  );
}

export default Task;
