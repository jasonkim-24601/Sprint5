import { updateTask, deleteTask } from "../api/api.js";

export default {
  props: ["task"],

  template: `
    <li class="task" :style="{ textDecoration: task.completed ? 'line-through' : 'none' }">
      <div class="task-title">
        {{ task.title }} (Due {{ task.dueDate }})
      </div>

      <div class="task-desc">
        {{ task.description }}
      </div>

      <div class="task-meta">
        {{ task.completed ? "Completed" : "Not completed" }}
      </div>

      <button @click="toggleTask">Toggle</button>
      <button @click="deleteTaskItem">Delete</button>
    </li>
  `,

  methods: {
    async toggleTask() {
      const original = this.task.completed;
      this.task.completed = !this.task.completed;

      try {
        await updateTask(this.task);
        this.$emit("refresh");
      } catch (err) {
        console.error("Toggle failed");
        this.task.completed = original;
      }
    },

    async deleteTaskItem() {
      try {
        await deleteTask(this.task.id);
        this.$emit("refresh");
      } catch (err) {
        console.error("Delete failed");
      }
    }
  }
};