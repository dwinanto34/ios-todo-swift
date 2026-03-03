# Todo App

A minimal todo web application built with Node.js and Express.

## Running Locally

```bash
npm install
npm start
```

The app will start on port 3000.

## Running with Docker

```bash
cd codeCake
docker-compose up
```

The app will be available at http://localhost:3000.

## API Endpoints

- `GET /` - Web UI
- `GET /health` - Health check
- `GET /todos` - List all todos
- `POST /todos` - Create a todo (JSON body: `{"title": "..."}`)
