// src/components/ListTask.js
import React from 'react';
import { useSelector } from 'react-redux';
import { ListGroup } from 'react-bootstrap';
import Task from './Task';

function ListTask() {
  const tasks = useSelector(state => state.todos.tasks);
  const filter = useSelector(state => state.todos.filter);

  // Application dynamique du filtre Redux
  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.isDone;
    if (filter === 'notDone') return !task.isDone;
    return true; // 'all'
  });

  if (filteredTasks.length === 0) {
    return <p className="text-center text-muted my-4">Aucune tâche à afficher.</p>;
  }

  return (
    <ListGroup className="border-0">
      {filteredTasks.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </ListGroup>
  );
}

export default ListTask;
