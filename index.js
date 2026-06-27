import { parseArgs } from "util";
import addTask from "./addTask.js";
import deleteTask from "./deleteTask.js";
import updateTask from "./updateTask.js";

export const actions = ["add", "update", "delete"];
export const options = {
  progress: { type: "boolean", short: "p" },
  done: { type: "boolean", short: "d" },
};
export const { values, positionals } = parseArgs({
  options,
  allowPositionals: true,
  strict: false,
});

if (!actions.includes(positionals[0])) {
  console.log("Command not found");
  process.exit(0);
}

switch (positionals[0]) {
  case "add":
    addTask();
    break;
  case "delete":
    deleteTask();
    break;
  case "update":
    updateTask();
    break;
  default:
    console.log(`Command ${positionals[0]} not found`);
}
