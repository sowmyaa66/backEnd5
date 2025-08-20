import express from "express";

const app = express();
const PORT = 5000;
app.get("/", (req, res) => {
  res.send(" Hello World ");
});
app.get("/register", (req, res) => {
  res.json({ message: "This is a Register Page " });
});
app.get("/global", (req, res) => {
  res.json({ message: "This is a Global Page " });
});

app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});