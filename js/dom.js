import { removeTask } from "./main.js";
export function createTaskElement(task) {
  const el = document.createElement('div');
  el.className = 'task';
  el.draggable = true;
  el.dataset.id = task.id;
  
  el.innerHTML = `
    <strong>${task.title}</strong>
    <p>${task.description}</p>
    <button id='removeItem'>X</button>
  `;

    // Add event listener to remove button
  const btn = el.querySelector('#removeItem');
  btn.addEventListener('click', () => {
    const taskId = task.id;
    removeTask(taskId);
  });


  return el;
}


