import { readFile, writeFile } from "fs/promises";

export async function loadTasks() {
  try {
    const data = await readFile("Tasks.json", "utf-8");
    if (!data.trim()) return [];

    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function ensureUniqueTaskName(name) {
  const tasks = await loadTasks();
  if (tasks.some((task) => task.name === name)) {
    console.log(`Task name "${name}" already exists`);
    process.exit(1);
  }
}

export async function saveTasks(tasks) {
  await writeFile("Tasks.json", JSON.stringify(tasks, null, 2));
}
