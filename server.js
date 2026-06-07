const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/profile", (req, res) => {
  const { name, bio, image } = req.body;

  res.json({
    name,
    bio,
    image
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});