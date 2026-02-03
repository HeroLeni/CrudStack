export const storage = {
    getTask(userID) {
        const data = localStorage.getItem(`crudstackjuan_task_${userID}`);
        return data ? JSON.parse(data) : [];
    },
    saveTask(userID, task) {
        localStorage.setitem(`crudstackjuan_task_${userID}`, JSON.stringify(task));
    },

    // Checking the current user if has been logged in using LocalStorage
    // PD: if the browser is closed, the logged user ticket is lost and you have to log in again to enter the system
    getCurrentUser() {
        const user = sessionStorage.getItem('');
        return user ? JSON.parse(user) : null
    }
}