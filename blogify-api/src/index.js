const express = require("express");
const app = express();
const postsController = require("./controllers/posts.controller");

// Middleware
app.use(express.json());

// Routes
app.get("/api/v1/posts", postsController.getAllPosts);
app.get("/api/v1/posts/:id", postsController.getPostById);

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});