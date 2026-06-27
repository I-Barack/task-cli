import { values, positionals } from "./index.js";
import { loadTasks, saveTasks } from "./lib.js";

export default async function updateTask() {
  try {
    const name = positionals[1];
    const field = positionals[2];
    const newValue = positionals[3];

    if (!name || !field) {
      console.log("Usage: update <name> <field> <value>");
      return;
    }

    const tasks = await loadTasks();
    const taskIndex = tasks.findIndex((t) => t.name === name);
    if (taskIndex === -1) {
      console.log(`Task "${name}" not found`);
      return;
    }

    tasks[taskIndex][field] = newValue;

    await saveTasks(tasks);
    console.log("Task updated:", tasks[taskIndex]);
  } catch (err) {
    console.log("Couldn't update task", err);
  }
}
