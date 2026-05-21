import React, { useState, useEffect } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [task, setTask] = useState('')

  const API_URL = 'http://127.0.0.1:32263'

  useEffect(() => {
    fetch(`${API_URL}/todos`)
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.log(err))
  }, [])

  const addTodo = async () => {
    if (!task) return

    const res = await fetch(`${API_URL}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ task }),
    })

    const newTodo = await res.json()

    setTodos([...todos, newTodo])
    setTask('')
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f4f7fb',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        fontFamily: 'Arial',
      }}
    >
      <div
        style={{
          background: 'white',
          padding: '30px',
          borderRadius: '15px',
          width: '100%',
          maxWidth: '400px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}
      >
        <h1
          style={{
            textAlign: 'center',
            marginBottom: '20px',
            color: '#1e293b',
          }}
        >
          DevOps Todo App
        </h1>

        <div
          style={{
            display: 'flex',
            gap: '10px',
          }}
        >
          <input
            type="text"
            placeholder="Enter task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #ccc',
            }}
          />

          <button
            onClick={addTodo}
            style={{
              background: '#2563eb',
              color: 'white',
              border: 'none',
              padding: '12px 18px',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            Add
          </button>
        </div>

        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            marginTop: '20px',
          }}
        >
          {todos.map((todo) => (
            <li
              key={todo.id}
              style={{
                background: '#eff6ff',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '10px',
                color: '#1e3a8a',
                fontWeight: 'bold',
              }}
            >
              {todo.task}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
