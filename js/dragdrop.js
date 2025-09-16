import { renderBoard } from './render.js';
import { saveTasks } from './storage.js';

export function enableDragAndDrop(tasksByStatus) {
  document.querySelectorAll('.task').forEach(task => {
    task.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', task.dataset.id);
    });
  });

  document.querySelectorAll('.task-container').forEach(container => {
    container.addEventListener('dragover', e => e.preventDefault());

    container.addEventListener('drop', e => {
      e.preventDefault();
      const taskId = e.dataTransfer.getData('text/plain');

      // Find task
      const task = Object.values(tasksByStatus)
        .flat()
        .find(t => t.id === taskId);

      if (!task) return;

      // Remove task from all statuses
      Object.keys(tasksByStatus).forEach(status => {
        tasksByStatus[status] = tasksByStatus[status].filter(t => t.id !== taskId);
      });

      // Add task to new column
      const newStatus = container.id;
      task.status = newStatus;
      tasksByStatus[newStatus].push(task);

      // Save flat array
      saveTasks(Object.values(tasksByStatus).flat());

      // Re-render
      renderBoard(tasksByStatus);
      enableDragAndDrop(tasksByStatus); // rebind events
    });
  });
}
