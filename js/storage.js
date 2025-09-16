const STORAGE_KEY = 'kanban-tasks';

export function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function loadTasks() {
    const raw = localStorage.getItem('kanban-tasks');
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

// export function removeTask(e) {
//     return function () {
//         const raw = localStorage.getItem('kanban-tasks');
//         console.log(e.target)
//     }
// }
