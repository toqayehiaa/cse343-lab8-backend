const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

let posts = [];
let comments = [];
let nextId = 1;

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id == req.params.id);
  if (!post) return res.status(404).end();
  res.json(post);
});

app.post("/posts", (req, res) => {
  const post = {
    id: nextId++,
    name: req.body["name"],
    content: req.body["content"],
  };
  posts.push(post);
  res.status(201).json(post);
});

app.put("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id == req.params.id);
  if (!post) return res.status(404).end();
  post.name = req.body["name"];
  post.content = req.body["content"];
  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  posts = posts.filter((p) => p.id != req.params.id);
  comments = comments.filter((c) => c.postId != req.params.id);
  res.status(204).end();
});

app.get("/posts/:id/comments", (req, res) => {
  res.json(comments.filter((c) => c.postId == req.params.id));
});

app.post("/posts/:id/comments", (req, res) => {
  const comment = {
    postId: Number(req.params.id),
    comment: req.body["comment"],
  };
  comments.push(comment);
  res.status(201).json(comment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
