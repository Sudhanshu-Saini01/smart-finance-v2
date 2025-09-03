// server/index.js
import express from "express";
const app = express();
const PORT = process.env.PORT || 3001;

app.get("/", (req, res) => {
  res.json({ message: "Hello from the server! Your backend is live!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
