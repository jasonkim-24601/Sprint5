/*
 * Author: Jason Kim
 * Module: API
 * Purpose: Handles communication with JSON Server
 */

const BASE_URL = "http://localhost:3000/tasks";

// GET all tasks
export async function getAllTasks() {
  try {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error("Failed to fetch tasks");
    return await res.json();
  } catch (err) {
    console.error("GET error:", err);
    throw err;
  }
}

// POST new task
export async function createTask(task) {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task.toJSON())
    });

    if (!res.ok) throw new Error("Failed to create task");
    return await res.json();
  } catch (err) {
    console.error("POST error:", err);
    throw err;
  }
}

// PUT update
export async function updateTask(task) {
  try {
    const res = await fetch(`${BASE_URL}/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },








      body: JSON.stringify(task.toJSON())









      
    });


    if (!res.ok) throw new Error("Failed to update task");
    return await res.json();
  } catch (err) {
    console.error("PUT error:", err);
    throw err;
  }
}

// DELETE
export async function deleteTask(id) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE"
    });

    if (!res.ok) throw new Error("Failed to delete task");
  } catch (err) {
    console.error("DELETE error:", err);
    throw err;
  }
}