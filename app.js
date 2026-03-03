const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const todos = [];
let nextId = 1;

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Serve a basic HTML page on root
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>hello</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 600px; margin: 40px auto; padding: 0 20px; }
    h1 { color: #333; }
    ul { list-style: none; padding: 0; }
    li { padding: 8px 0; border-bottom: 1px solid #eee; }
  </style>
</head>
<body>
  <h1>hello</h1>
  <p>Welcome to the Todo application.</p>
  <p>API Endpoints:</p>
  <ul>
    <li>GET /health - Health check</li>
    <li>GET /todos - List all todos</li>
    <li>POST /todos - Create a todo (JSON body: {"title": "..."})</li>
  </ul>
</body>
</html>`);
});

// List todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// Create a todo
app.post('/todos', (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
  }
  const todo = { id: nextId++, title: title.trim(), completed: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// Global error handler - prevents stack trace leaks
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Todo app listening on port ${PORT}`);
});

// Graceful shutdown for Docker container stop signals
process.on('SIGTERM', () => {
  server.close(() => {
    process.exit(0);
  });
});
