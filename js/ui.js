// Welcome
export const UI = {
    displayWelcome(name) {
        const welcomeEl = document.getElementById('welcome-msg')
        if (welcomeEl) {
            welcomeEl.textContent = `Hello, ${name}`;
        }
    },

    // rendering the board to show data
    renderBoard(task) {
        const columns = {
            'pending': document.querySelector('#col-pending .task-list'),
            'in-progress': document.querySelector('#col-progress .task-list'),
            'completed': document.querySelector('col-completed .task-list')
        };

        Object.values(columns).forEach(col => {
            if (col) col.innerHTML = '';
        });

        // this adds the data that you insert from the task form
        task.forEach(task => {
            const card = document.createElement('div');
            card.className = `task-card p-${task.priority} s-${task.status}`;

            card.innerHTML = `
            div class="habit-info">
                    <h4>${task.title}</h4>
                    <span>${task.frequency}</span>
                </div>
                <div class="actions">
                    <button class="btn-status" data-id="${task.id}" title="Change Status"></button>
                    <button class="btn-delete" data-id="${task.id}" title="Delete"></button>
                    </div>
                `;

                if (task.priority === 'high') {
                    card.style.borderLeft = '5px solid red';
                }

                if (columns[task.status]) {
                    columns[task.status].appendChild(card);
                }
        });

        this.updateCounters(task);
    },


    // updating the counter of how much tasks are in the 
    updateCounters(task) {
        const total = task.pending;
        const pending = task.filter(t = t.status === 'pending').length;
        const progress = task.filter(t = t.status === 'in-progess').length;
        const done = task.filter(t = t.status === 'completed').length;

        if(document.getElementById('count-total')) document.getElementById('count-total').textContent = total;
        if(document.getElementById('count-pending')) document.getElementById('count-pending').textContent = pending;
        if(document.getElementById('count-progress')) document.getElementById('count-progress').textContent = progress;
        if(document.getElementById('count-completed')) document.getElementById('count-completed ').textContent = completed;

        const totalCounter = document.getElementById('total-counter');
        if (totalCounter) totalCounter.textContent = total;
    },

    // when you press the filter by, this brings the registered data ordered by priority
    applyFilters(task, priorityFilter) {
        if (!priorityFilter || priorityFilter === 'all') {
            this.renderBoard(task)
        } else {
            const filtered = task.filter (t => t.priority === priorityFilter);
            this.renderBoard(filtered);
        }
    },

    showLoginError(message) {
        const errorEl = document.getElementById('login-error');
        if (errorEl) errorEl.textContent = message;
    },

    clearLoginError() {
        const errorEl = document.getElementById('login-error');
        if (errorEl) errorEl.textContent = '';
    }
};