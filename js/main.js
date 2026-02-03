import { storage } from "./storage";
import { UI } from "./ui";
import { task } from "./task";


document.addEventListener('DOMContentLoaded', () => {
    const user = Storage.getCurrentUser();
})

// login form

const loginForm = document.getElementById('loginFOrm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const res = login(email,password) 
            if (res.success) {
                window.location.href = 'index.html';
            } else {
                UI.showLoginError(res.message);
            }
    });
    loginForm.addEventListener('input', () => UI.clearLoginError());
}

// form that creates a new task
const taskForm = document.getElementById("task-search");
if (taskForm){
    if(!user) {
        window.location.href = 'index.html';
    }

    UI.displayWelcome(user.name);
    UI.renderBoard(Storage.getTask(userID));

    // the data that the form submits
    taskForm.addEventListener('submit', (e) => {
        const title = document.getElementById('task-title').value;
        const category = document.getElementById('task-category').value;
        const priority = document.getElementById('task-priority').value;
        const status = document.getElementById('task-status').value;
        const date = document.getElementById('task-date').value;

        task.create(title, category, priority, status, date, userID);
        UI.renderBoard(storage.getTask(userID));
        e.target.reset();
    });

    //filter the task by priority
    const filterPriority = document.getElementById('filter-priority');
    if (filterPriority) {
        filterPriority.addEventListener('change', (e) => {
            const task = Storage.getTask(user.id);
            UI.applyFilters(Habits, e.target.value);
        });
    }

    // deleting the task
    document.addEventListener('click', (e) => {
        const id = e.target.dataset.id;

        if(e.target.classList.contains('btn-delete')) {
            if(confirm('Delete this task?'))
                task.deleteTask(id, userID);
            UI.renderBoard(storage.getHabits(userID));
        }
    });
    document.getElementById('logout-btn').addEventListener('click', logout);
}