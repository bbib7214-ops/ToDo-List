// Отримуємо елементи DOM
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Завантажуємо дані з localStorage при запуску
let tasks = JSON.parse(localStorage.getItem('my_tasks')) || [];

// Функція для збереження у localStorage
function saveTasks() {
    localStorage.setItem('my_tasks', JSON.stringify(tasks));
    renderTasks();
}

// Функція для відображення списку
function renderTasks() {
    todoList.innerHTML = '';
    
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">Видалити</button>
        `;
        todoList.appendChild(li);
    });
}

// Додавання завдання
function addTask() {
    const text = input.value.trim();
    if (text !== '') {
        tasks.push({ text, completed: false });
        input.value = '';
        saveTasks();
    }
}

// Видалення завдання
window.deleteTask = function(index) {
    tasks.splice(index, 1);
    saveTasks();
};

// Відмітка про виконання
window.toggleTask = function(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
};

// Обробники подій
addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

// Перший запуск
renderTasks();