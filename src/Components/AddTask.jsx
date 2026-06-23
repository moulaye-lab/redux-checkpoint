// src/components/AddTask.js
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, setFilter } from '../redux/todoSlice';
import { Form, Button, InputGroup, ButtonGroup } from 'react-bootstrap';

function AddTask() {
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const currentFilter = useSelector(state => state.todos.filter);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;

    dispatch(addTask({
      id: Date.now(),
      description: text,
      isDone: false
    }));
    setText("");
  };

  return (
    <div className="mb-4">
      {/* Formulaire d'ajout */}
      <Form onSubmit={handleSubmit} className="mb-3">
        <InputGroup>
          <Form.Control
            type="text"
            placeholder="Ajouter une nouvelle tâche..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Button type="submit" variant="primary">Ajouter</Button>
        </InputGroup>
      </Form>

      {/* Boutons de filtrage */}
      <div className="d-flex justify-content-center align-items-center">
        <span className="me-2 text-muted small">Filtrer par :</span>
        <ButtonGroup size="sm">
          <Button 
            variant={currentFilter === 'all' ? 'dark' : 'outline-dark'} 
            onClick={() => dispatch(setFilter('all'))}
          >
            Toutes
          </Button>
          <Button 
            variant={currentFilter === 'done' ? 'success' : 'outline-success'} 
            onClick={() => dispatch(setFilter('done'))}
          >
            Faites
          </Button>
          <Button 
            variant={currentFilter === 'notDone' ? 'danger' : 'outline-danger'} 
            onClick={() => dispatch(setFilter('notDone'))}
          >
            Pas faites
          </Button>
        </ButtonGroup>
      </div>
    </div>
  );
}

export default AddTask;
