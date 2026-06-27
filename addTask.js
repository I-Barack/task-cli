import { randomUUID } from "crypto";
import { format } from "date-fns";
import { values, positionals } from "./index.js";
import { loadTasks, ensureUniqueTaskName, saveTasks } from "./lib.js";

export default async function addTask() {
  try {
    const id = randomUUID({ disableEntropyCache: true });
    const name = positionals[1];
    const disc = positionals[2];
    const createdAt = format(new Date(), "PPPPpp");
    let taskStatus;

    await ensureUniqueTaskName(name);

    if (!disc) {
      console.log("Description required");
      process.exit(1);
    }

    if (values.progress) {
      taskStatus = "In progress";
    } else if (values.done) {
      taskStatus = "Done";
    } else {
      taskStatus = "Not Started";
    }

    const tasks = await loadTasks();
    tasks.push({
      id,
      name,
      status: taskStatus,
      description: disc,
      createdAt,
    });

    await saveTasks(tasks);
    console.log("Task added successfully");
    console.log(tasks[tasks.length - 1]);
  } catch (err) {
    console.error("Error writing the file", err);
  }
}
