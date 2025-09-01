import express from "express";
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.json({ ok: true, msg: "Hello, Sara! Welcome to your first project with Docker + Node!"});
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});