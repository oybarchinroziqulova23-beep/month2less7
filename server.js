import express from "express"
import postsRouter from "./routes/posts.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Blog API ishlayapti ")
})

app.use("/posts", postsRouter)

app.listen(5000, () => console.log("Server 5000-portda ishlayapti"))
