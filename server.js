const express = require('express');
const methodOverride = require('method-override');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ----- View engine -----
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ----- Middleware -----
app.use(express.urlencoded({ extended: true })); // parse form submissions
app.use(express.static(path.join(__dirname, 'public'))); // serve CSS/static files
app.use(methodOverride('_method')); // allow PUT/DELETE from HTML forms

// ----- In-memory "database" -----
// Since no real database is used, posts live only in this array
// and will reset whenever the server restarts.
let posts = [];
let nextId = 1;

// ----- Routes -----

// Home page: show the create-post form + list of all posts
app.get('/', (req, res) => {
  // Show newest posts first
  const sortedPosts = [...posts].sort((a, b) => b.id - a.id);
  res.render('index', { posts: sortedPosts });
});

// Create a new post
app.post('/posts', (req, res) => {
  const { author, title, content } = req.body;

  // Basic validation - don't save empty posts
  if (!author || !title || !content) {
    return res.redirect('/');
  }

  const newPost = {
    id: nextId++,
    author: author.trim(),
    title: title.trim(),
    content: content.trim(),
    createdAt: new Date()
  };

  posts.push(newPost);
  res.redirect('/');
});

// Show the edit form for a specific post
app.get('/posts/:id/edit', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));

  if (!post) {
    return res.redirect('/');
  }

  res.render('edit', { post });
});

// Update an existing post
app.put('/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  const { author, title, content } = req.body;

  if (post && author && title && content) {
    post.author = author.trim();
    post.title = title.trim();
    post.content = content.trim();
    post.updatedAt = new Date();
  }

  res.redirect('/');
});

// Delete a post
app.delete('/posts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  posts = posts.filter(p => p.id !== id);
  res.redirect('/');
});

// ----- Start server -----
app.listen(PORT, () => {
  console.log(`Blog app running at http://localhost:${PORT}`);
});
