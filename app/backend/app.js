const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

let todos = [
  { id: 1, task: "Learn Docker" },
  { id: 2, task: "Learn Kubernetes" }
];

app.get('/', (req, res) => {
  res.json({ message: "DevOps Todo API is running!" });
});

app.get('/todos', (req, res) => {
  res.json(todos);
});

app.post('/todos', (req, res) => {
  const todo = { id: todos.length + 1, task: req.body.task };
  todos.push(todo);
  res.json(todo);
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
