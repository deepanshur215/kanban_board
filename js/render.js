import { createTaskElement } from './dom.js';

export function renderBoard(tasksByStatus) {
  ['todo', 'in-progress', 'done'].forEach(status => {
    const container = document.getElementById(status);
    container.innerHTML = '';

    tasksByStatus[status].forEach(task => {
      const taskEl = createTaskElement(task);
      container.appendChild(taskEl);
    });
  });
}
