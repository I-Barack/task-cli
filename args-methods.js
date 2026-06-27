import { args } from "./index.js";

class reg {
  constructor(name, status, disc) {
    this.name = name;
    this.status = status;
    this.disc = disc;
  }

  addTask() {
    const data = { name: this.name, status: this.status, disc: this.disc };
  }
}
