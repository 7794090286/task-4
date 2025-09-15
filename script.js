
window.onload = function() {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => displayTask(task));
};
function addTask() {
    const taskInput = document.getElementById('taskInput');
    const task = taskInput.value.trim();
    if (task === "") {
        alert('Please enter a task!');
        return;
    }
    displayTask(task);
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    taskInput.value = "";
}
function displayTask(task) {
    const ul = document.getElementById('taskList');
    const li = document.createElement('li');
    li.textContent = task;
    li.onclick = function() {
        ul.removeChild(li);
        removeTaskFromStorage(task);
    };
    ul.appendChild(li);
}
function removeTaskFromStorage(task) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks = tasks.filter(t => t !== task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
