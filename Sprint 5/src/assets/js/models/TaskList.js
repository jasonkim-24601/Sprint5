/*
 * Author: Jason Kim
 * Module: TaskList model
 * Purpose: Manages collection of tasks
 * Inputs: Task objects
 * Outputs: updated task array
 */

import Task from "./Task.js";

export default class TaskList {
  constructor() {
    this.tasks = [];
  }

  add(task) {
    if (this.existsByTitle(task.title)) {
      throw new Error("Duplicate title");
    }
    this.tasks.unshift(task);
  }

  remove(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  toggle(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) task.toggleComplete();
  }

  existsByTitle(title) {
    return this.tasks.some(
      t => t.title.toLowerCase() === title.toLowerCase()
    );
  }

  toJSON() {
    return this.tasks.map(t => t.toJSON());
  }

  static fromJSON(jsonArray) {
    const list = new TaskList();
    jsonArray.forEach(obj => {
      const task = new Task(
        obj.id,
        obj.title,
        obj.description,
        obj.dueDate,
        obj.completed
      );
      list.tasks.push(task);
    });
    return list;
  }
}