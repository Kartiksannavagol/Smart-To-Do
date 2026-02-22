const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const FILE = "./db.json";

// Read data
function readData() {
  return JSON.parse(fs.readFileSync(FILE));
}

// Write data
function writeData(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// GET tasks
app.get("/tasks", (req, res) => {
  res.json(readData());
});

// POST task
app.post("/tasks", (req, res) => {
  const tasks = readData();
  const newTask = {
    id: Date.now(),
    ...req.body
  };
  tasks.push(newTask);
  writeData(tasks);
  res.json(newTask);
});

// PUT toggle
app.put("/tasks/:id", (req, res) => {
  const tasks = readData();
  const id = Number(req.params.id);

  const task = tasks.find(t => t.id === id);
  if (task) {
    task.status =
      task.status === "Pending"
        ? "Completed"
        : "Pending";
  }

  writeData(tasks);
  res.json({ message: "Updated" });
});

// DELETE
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  let tasks = readData();

  tasks = tasks.filter(t => t.id !== id);

  writeData(tasks);
  res.json({ message: "Deleted" });
});

app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);