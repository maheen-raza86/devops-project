const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://mongodb-service:27017/todos')

const todoSchema = new mongoose.Schema({
  task: String,
})

const Todo = mongoose.model('Todo', todoSchema)

app.get('/', (req, res) => {
  res.json({ message: 'DevOps Todo API is running!' })
})

app.get('/todos', async (req, res) => {
  const todos = await Todo.find()
  res.json(todos)
})

app.post('/todos', async (req, res) => {
  const todo = new Todo({
    task: req.body.task,
  })

  await todo.save()

  res.json(todo)
})

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`)
})
