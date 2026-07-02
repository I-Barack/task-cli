# CLI Task Tracker

## Adding a new task
`task-cli add task-name --todo "description"`
*Output: Task added successfully, {Task JSON}

## Updating and deleting tasks
`task-cli update task-name field "Buy groceries and cook dinner"`
`task-cli delete task-name`

## Listing all tasks
`task-cli list`

## Listing tasks by status
`task-cli list todo`
`task-cli list done`
`task-cli list in-progress`
