/*
 * Author: Jason Kim
 * Module: Storage
 * Purpose: Handles localStorage persistence
 */

import TaskList from "../models/TaskList.js";

const STORAGE_KEY = "task-manager-v1";

export function save(taskList) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(taskList.toJSON()));
}

export function load() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return new TaskList();

  return TaskList.fromJSON(JSON.parse(data));
}

export function clear() {
  localStorage.removeItem(STORAGE_KEY);
}