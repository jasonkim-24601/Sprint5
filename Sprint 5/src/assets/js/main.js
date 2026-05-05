import Task from "./models/Task.js";
import TaskList from "./models/TaskList.js";
import {
  getAllTasks,
  createTask
} from "./api/api.js";

import TaskItem from "./components/TaskItem.js";

const { createApp } = Vue;

// Vue App
const app = createApp({
  components: {
    TaskItem
  },

  data() {
    return {
      tasks: [],
      taskList: new TaskList()
    };
  },

  methods: {
    async loadTasks() {
      try {
        const data = await getAllTasks();
        this.taskList = TaskList.fromJSON(data);
        this.tasks = this.taskList.tasks;
      } catch (err) {
        console.error("Failed to load tasks");
      }
    }
  },

  mounted() {
    this.loadTasks();
  }
});

const vm = app.mount("#app");

// FORM LOGIC
const form = document.getElementById("taskForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const dueDate = document.getElementById("due").value;
  const completed = document.getElementById("completed").checked;

  // Constraint validation
  if (title.length < 5) return alert("Title too short");
  if (vm.taskList.existsByTitle(title)) return alert("Duplicate title");
  if (!description) return alert("Description required");

  try {
    const tempTask = new Task(null, title, description, dueDate, completed);

    await createTask(tempTask);
    // only updates ui after api works
    await vm.loadTasks(); 

    form.reset();
  } catch (err) {
    console.error("Create failed");
  }
});