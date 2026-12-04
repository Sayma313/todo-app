export function renderTasks(tasks, onUpdate) {
  const list = document.getElementById('task-list');
  list.innerHTML = ''; 

  
  if (tasks.length === 0) {
    document.getElementById('status').textContent = 'No tasks found. Enjoy your day!';
    document.getElementById('status').style.color = 'gray';
    document.getElementById('count').textContent = '0 of 0 completed';
    return;
  }

 
  tasks.forEach(task => {
    const li = document.createElement('li');
    
    
    const span = document.createElement('span');
    span.textContent = task.title;

    
    if (task.completed) {
      span.classList.add('done');
    }

    
    const btn = document.createElement('button');
    btn.textContent = task.completed ? 'Undo' : 'Complete';
    btn.addEventListener('click', () => {
      task.completed = !task.completed; 
      onUpdate(); 
    });

    
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
      const index = tasks.indexOf(task);
      tasks.splice(index, 1);
      onUpdate();
    });

    
    li.appendChild(span);
    li.appendChild(btn);
    li.appendChild(delBtn);
    list.appendChild(li);
  });

 
  const doneCount = tasks.filter(task => task.completed).length;
  const totalCount = tasks.length;
  
  const countMsg = document.getElementById('count');
  countMsg.textContent = `${doneCount} of ${totalCount} completed`;
}