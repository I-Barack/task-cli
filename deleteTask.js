import { positionals } from "./index.js";
import { loadTasks, saveTasks } from "./lib.js";

export default async function deleteTask() {
  try {
    const tasks = await loadTasks();
    const name = positionals[1];
    const position = tasks.findIndex((p) => p.name === name);
    const newTasks = tasks.toSpliced(position, 1);
    await saveTasks(newTasks);
  } catch (err) {
    console.log("An error occured!", err);
  }
}
