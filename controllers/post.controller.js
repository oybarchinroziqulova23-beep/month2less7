import { readData, writeData } from "../utils/file.js";

export function createPost(req, res) {
  const posts = readData();
  const newPost = {
    id: posts.length ? posts[posts.length - 1].id + 1 : 1,
    ...req.body,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  posts.push(newPost);
  writeData(posts);
  res.status(201).json(newPost);
}

export function getAllPosts(req, res) {
  const { term } = req.query;
  let posts = readData();

  if (term) {
    posts = posts.filter(p =>
      p.title.toLowerCase().includes(term.toLowerCase()) ||
      p.content.toLowerCase().includes(term.toLowerCase()) ||
      p.category.toLowerCase().includes(term.toLowerCase())
    );
  }

  res.json(posts);
}

export function getPostById(req, res) {
  const posts = readData();
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ error: "Not found" });
  res.json(post);
}

export function updatePost(req, res) {
  const posts = readData();
  const index = posts.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Not found" });

  posts[index] = {
    ...posts[index],
    ...req.body,
    updatedAt: new Date()
  };
  writeData(posts);
  res.json(posts[index]);
}

export function deletePost(req, res) {
  let posts = readData();
  const index = posts.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Not found" });

  posts.splice(index, 1);
  writeData(posts);
  res.status(204).send();
}
