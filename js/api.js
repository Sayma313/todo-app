export async function fetchTasks(){
    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10');

    if(!response.ok){
        throw new Error('Failed to lead tasks');
    }

    const data = await response.json();
    return data;
}