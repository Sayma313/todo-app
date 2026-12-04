# To-Do Application (CSE-2340)

## What it does
A simple to-do app built with plain HTML, CSS, and vanilla JavaScript. It lets users add, complete, and delete tasks. It also shows the total number of completed tasks and handles loading, error, and empty states.

## API Used
I used the JSONPlaceholder API: `https://jsonplaceholder.typicode.com/todos?_limit=10`

## File Responsibilities
- **api.js**: Fetches the task data from the API. It does not touch the DOM.
- **ui.js**: Renders the tasks on the screen (DOM manipulation). It handles the UI for adding, completing, and deleting tasks. It does not fetch data.
- **main.js**: The entry point that imports functions from `api.js` and `ui.js`. It manages the application state (the `tasks` array) and handles form submissions.