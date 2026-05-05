/*
 * Author: Jason Kim
 * Module: Task model
 * Purpose: Represents a single task
 * Inputs: constructor params
 * Outputs: Task object, JSON-safe object
 */

export default class Task {
  constructor(id, title, description, dueDate, completed = false) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.completed = completed;
  }

  toggleComplete() {
    this.completed = !this.completed;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      dueDate: this.dueDate,
      completed: this.completed
    };
  }
}