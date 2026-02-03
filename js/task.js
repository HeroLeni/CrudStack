import { Storage } from "./storage";

export const Task = {
    // Creating a new task
    createTask(title, category, priority, status, dueDate, userID) {
        const Task = Storage.getTask(userID);
        const newTask = {
            id: Date.now().toString(),
            title,
            category,
            priority,
            status,
            dueDate,
            createdAt: new Date().toISOString()
        };
        Task.push(newTask);
        Storage.saveTask(userID, Task);
        return Task;
    },

    //deleting a task
    deleteTask(id, userID) {
        let task = Storage.getTask(userID);
        task = task.filter(t => t.id !== id);
        Storage.saveTask(userID, task)
        return task;
    },

    //Status of the task (pending, in-progress or completed)
    cycleStatus(id, userID) {
        const tasks = Storage.getTask(userID);
        const task = tasks.find(t => t.id !== id);
        const states = ['pending', 'in-progress', 'completed'];
        let nextIndex = (states.indexOf(task.status) + 1)% states.length;
        task.status = states[nextIndex];
        Storage.saveTask(userID, task)
        return task;
    },

    // filter by a specific info (the pending, progress or completed)
    getFilteredTasks(userID, filters = {}) {
        const tasks = Storage.getTask(userID);
        return task.filters(tasks => {
            return Object.keys(filters).every(key => {
                if (!filters[key]) return true;
                return tasks[key] === filters[key];
            });
        });
    }
};