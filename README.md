# Blog Web Application

**Author:** Jordon Jackson
**Course:** CS 312

A simple blog web application built with **Node.js**, **Express.js**, and **EJS**. Users can create, view, edit, and delete blog posts. Posts are stored in memory on the server, so they will not persist between server restarts (no database is used).

## Features

- Create a new post with author name, title, and content (creation timestamp is added automatically)
- View all posts on the home page, newest first
- Edit an existing post
- Delete any post
- Responsive layout that works on desktop and mobile

## Tech Stack

- Node.js
- Express.js
- EJS (templating engine)
- method-override (to support PUT/DELETE from HTML forms)
- Plain CSS (no framework)

## Project Structure

```
blog-app/
├── server.js              # Express app & routes
├── package.json
├── views/
│   ├── index.ejs           # Home page (create form + post list)
│   ├── edit.ejs             # Edit post form
│   └── partials/
│       ├── header.ejs
│       └── footer.ejs
└── public/
    └── css/
        └── style.css
```

## Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/jkj823/CS-312-MiniProject-1.git
   cd CS-312-MiniProject-1
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Open your browser and go to:
   ```
   http://localhost:3000
   ```

## Routes

| Method | Route              | Description                  |
|--------|---------------------|-------------------------------|
| GET    | `/`                 | Home page: list posts + create form |
| POST   | `/posts`            | Create a new post              |
| GET    | `/posts/:id/edit`   | Show edit form for a post      |
| PUT    | `/posts/:id`        | Update a post                  |
| DELETE | `/posts/:id`        | Delete a post                  |

## Notes

- No database is used — all posts are stored in a plain in-memory array on the server, so restarting the server clears all posts.
- `method-override` is used so that HTML forms (which only support GET/POST) can send PUT and DELETE requests for editing and deleting posts.
