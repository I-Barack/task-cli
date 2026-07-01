import { positionals } from "./index.js";
import { loadTasks } from "./lib.js";

async function listAllTasks(tasks) {
  try {
    if (!tasks.length) {
      console.log("No task!");
      return;
    }
    console.log(tasks);
  } catch (err) {
    console.error("Couldn't load tasks", err);
  }
}

async function listTasksByStatus(tasks, status) {
  try {
    const filteredTasks = tasks.filter((task) => task.status === status);
    console.log(
      `${status} tasks length:
      ${filteredTasks.length}\n${status} tasks:`,
      filteredTasks,
    );
  } catch (err) {
    console.error("Couldn't load tasks", err);
  }
}

async function listSimilarTasks(tasks) {
  try {
    const status = positionals[1];
    if (!status) return;

    await listTasksByStatus(tasks, status);
  } catch (err) {
    console.error(err);
  }
}

export default async function taskList() {
  try {
    const tasks = await loadTasks();

    switch (positionals.length) {
      case 1:
        await listAllTasks(tasks);
        break;
      case 2:
        await listSimilarTasks(tasks);
        break;
      default:
        break;
    }
  } catch (err) {
    console.error(err);
  }
}
