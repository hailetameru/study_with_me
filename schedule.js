// Load tasks from database
function loadTasks() {
    const formData = new FormData();
    formData.append('action', 'get');

    fetch('../PHP/tasks.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        const taskList = document.getElementById('taskList');
        taskList.innerHTML = '';

        if (data.success && data.tasks.length > 0) {
            data.tasks.forEach(task => {
                const isDone = task.is_done == 1;
                taskList.innerHTML += `
                    <div class="task-row ${isDone ? 'selected' : ''}" id="task-${task.id}">
                        <div class="circle-check" onclick="toggleTask(${task.id}, ${isDone ? 0 : 1})"></div>
                        <span class="task-name">${task.task_name}</span>
                        <button onclick="deleteTask(${task.id})"
                            style="margin-left:auto; background:none; 
                            border:none; color:red; cursor:pointer;">✕</button>
                    </div>`;
            });
        } else {
            taskList.innerHTML = '<p>No tasks yet. Add one!</p>';
        }
    });
}

// Add new task
function addTask() {
    const name = prompt("Enter task name:");
    if (!name) return;

    const formData = new FormData();
    formData.append('action', 'add');
    formData.append('task_name', name);

    fetch('../PHP/tasks.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            loadTasks();
        } else {
            alert("Error: " + data.error);
        }
    });
}

// Toggle task done/undone
function toggleTask(id, newStatus) {
    const formData = new FormData();
    formData.append('action', 'toggle');
    formData.append('id', id);
    formData.append('is_done', newStatus);

    fetch('../PHP/tasks.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) loadTasks();
    });
}

// Delete task
function deleteTask(id) {
    if (!confirm("Delete this task?")) return;

    const formData = new FormData();
    formData.append('action', 'delete');
    formData.append('id', id);

    fetch('../PHP/tasks.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) loadTasks();
    });
}

// AM/PM Toggle
const am = document.getElementById('am');
const pm = document.getElementById('pm');
am.onclick = () => { am.classList.add('active'); pm.classList.remove('active'); };
pm.onclick = () => { pm.classList.add('active'); am.classList.remove('active'); };

// Timer Logic
const hIn = document.getElementById('hh');
const mIn = document.getElementById('mm');
const sIn = document.getElementById('ss');
const startBtn = document.getElementById('okTimer');
let interval = null;

startBtn.onclick = () => {
    if (interval) return;
    let h = parseInt(hIn.value);
    let m = parseInt(mIn.value);
    let s = parseInt(sIn.value);
    startBtn.innerText = "Running...";

    interval = setInterval(() => {
        if (s > 0) s--;
        else if (m > 0) { m--; s = 59; }
        else if (h > 0) { h--; m = 59; s = 59; }
        else {
            clearInterval(interval);
            interval = null;
            alert("⏰ Timer Done!");
            startBtn.innerText = "OK";
        }
        hIn.value = h.toString().padStart(2, '0');
        mIn.value = m.toString().padStart(2, '0');
        sIn.value = s.toString().padStart(2, '0');
    }, 1000);
};

document.getElementById('cancelTimer').onclick = () => {
    clearInterval(interval);
    interval = null;
    startBtn.innerText = "OK";
    hIn.value = "00"; mIn.value = "20"; sIn.value = "00";
};

// Load tasks on page load
window.addEventListener('DOMContentLoaded', function() {
    loadTasks();
});