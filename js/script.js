document.addEventListener('DOMContentLoaded', () => {
  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const dateInput = document.getElementById('date-input');
  const todoList = document.getElementById('todo-list');
  const deleteAllBtn = document.getElementById('delete-all-btn');
  const filterBtn = document.getElementById('filter-btn');

  let todos = [];

  // Render function
  function renderTodos(filter = '') {
    todoList.innerHTML = '';

    let filtered = todos.filter((todo) => todo.task.toLowerCase().includes(filter.toLowerCase()));

    if (filtered.length === 0) {
      todoList.innerHTML = `
        <tr><td colspan="4" class="empty">No task found</td></tr>
      `;
      return;
    }

    filtered.forEach((todo, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${todo.task}</td>
        <td>${todo.date}</td>
        <td>${todo.completed ? 'Done' : 'Pending'}</td>
        <td>
          <button class="complete-btn">${todo.completed ? 'Undo' : 'Complete'}</button>
          <button class="delete-btn danger">Delete</button>
        </td>
      `;

      // Complete button
      tr.querySelector('.complete-btn').addEventListener('click', () => {
        todos[index].completed = !todos[index].completed;
        renderTodos(filter);
      });

      // Delete button
      tr.querySelector('.delete-btn').addEventListener('click', () => {
        todos.splice(index, 1);
        renderTodos(filter);
      });

      todoList.appendChild(tr);
    });
  }

  // Add Task
  todoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (task === '' || date === '') {
      alert('Please fill in both fields!');
      return;
    }

    todos.push({ task, date, completed: false });
    todoInput.value = '';
    dateInput.value = '';
    renderTodos();
  });

  // Delete All
  deleteAllBtn.addEventListener('click', () => {
    todos = [];
    renderTodos();
  });

  // Filter (prompt input)
  filterBtn.addEventListener('click', () => {
    const keyword = prompt('Enter keyword to filter:');
    renderTodos(keyword || '');
  });

  // Initial render
  renderTodos();
});
