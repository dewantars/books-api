require("dotenv").config();

const express = require("express");
const app = express();
const bookRoutes = require("./routes/bookRoutes");

app.use(express.json());
app.use("/books", bookRoutes);

app.get("/", (req, res) => {
  res.send("Express berjalan!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
