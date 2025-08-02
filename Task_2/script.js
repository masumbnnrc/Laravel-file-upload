document.addEventListener('DOMContentLoaded', function () {
  const taskInput = document.getElementById('taskInput');
  const addTaskBtn = document.getElementById('addTaskBtn');
  const taskList = document.getElementById('taskList');
  const taskCount = document.getElementById('taskCount');
  const alertPlaceholder = document.getElementById('alertPlaceholder');

  function showAlert(message, type) {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div class="alert alert-${type} alert-dismissible fade show" role="alert">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>`;
    alertPlaceholder.append(wrapper);
    setTimeout(() => wrapper.remove(), 3000);
  }

  function updateTaskCount() {
    taskCount.textContent = taskList.querySelectorAll('li').length;
  }

  addTaskBtn.addEventListener('click', function () {
    const taskValue = taskInput.value.trim();
    if (taskValue === '') {
      showAlert('Please enter a task!', 'danger');
      return;
    }

    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = taskValue;
    
    const completeBtn = document.createElement('button');
    completeBtn.className = 'btn btn-sm btn-success me-2';
    completeBtn.textContent = '✔';
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-sm btn-danger';
    deleteBtn.textContent = '✖';

    completeBtn.addEventListener('click', () => {
      span.style.textDecoration = span.style.textDecoration === 'line-through' ? 'none' : 'line-through';
      showAlert('Task status updated!', 'info');
    });

    deleteBtn.addEventListener('click', () => {
      li.remove();
      updateTaskCount();
      showAlert('Task deleted successfully!', 'warning');
    });

    li.appendChild(span);
    li.appendChild(document.createElement('div')).append(completeBtn, deleteBtn);
    taskList.appendChild(li);
    
    taskInput.value = '';
    updateTaskCount();
    showAlert('Task added successfully!', 'success');
  });
});