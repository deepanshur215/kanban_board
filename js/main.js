import { saveTasks, loadTasks } from './storage.js';
import { renderBoard } from './render.js';
import { enableDragAndDrop } from './dragdrop.js';

const taskForm = document.getElementById('add-task');
const titleInput = document.getElementById('task-title');
const descInput = document.getElementById('task-desc');

// STEP 1: Define empty status groups
let tasksByStatus = {
  'todo': [],
  'in-progress': [],
  'done': []
};

// STEP 2: Load tasks (flat array) from storage
const loadedTasks = loadTasks();

if (Array.isArray(loadedTasks)) {
  loadedTasks.forEach(task => {
  const status = task.status;
  if (!tasksByStatus[status]) {
    tasksByStatus[status] = []; // <- Fallback just in case
  }
  tasksByStatus[status].push(task);
});

}

// STEP 3: Render and enable drag
renderBoard(tasksByStatus);
enableDragAndDrop(tasksByStatus);

// STEP 4: Handle new task
taskForm.addEventListener('click', () => {
  const title = titleInput.value.trim();
  const description = descInput.value.trim();
  if (!title || !description) return;

  const newTask = {
    id: Date.now().toString(),
    title,
    description,
    status: 'todo',
  };

  tasksByStatus['todo'].push(newTask);

  const flatTasks = Object.values(tasksByStatus).flat();
  saveTasks(flatTasks);

  renderBoard(tasksByStatus);
  enableDragAndDrop(tasksByStatus);

  titleInput.value = '';
  descInput.value = '';
});

export function removeTask(taskId) {
  const allTasks = loadTasks().filter(item => item.id !== taskId);
  console.log(allTasks);
  console.log(taskId);
    const flatTasks = Object.values(allTasks).flat();
  saveTasks(flatTasks);

  renderBoard(flatTasks); 
  
  
}