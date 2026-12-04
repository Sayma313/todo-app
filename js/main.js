import { fetchTasks } from './api.js';
import { renderTasks} from './ui.js';

let tasks=[];
function render(){
    renderTasks(tasks, render);
}


async function loadData(){

  const statusMsg = document.getElementById('status');
  
  
  statusMsg.textContent = 'Loading tasks...';
  statusMsg.style.color = 'black';

  try {
    tasks = await fetchTasks();
    
    
    statusMsg.textContent = ''; 
    render(); 
    
  } catch (error) {
   
    statusMsg.textContent = 'Could not load tasks. Please check your connection.';
    statusMsg.style.color = 'red';
  }
}
    

loadData();

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const statusMsg = document.getElementById('status');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const title = input.value.trim(); 

  
  if (!title) {
    statusMsg.textContent = 'Task title cannot be empty!'; 
    statusMsg.style.color = 'red'; 
    return; 
  }

  
  const newTask = {
    id: Date.now(), 
    title: title,
    completed: false
  };

  tasks.push(newTask); 
  
  
  input.value = '';
  statusMsg.textContent = ''; 
  
  render(); 
});