const express = require("express");
const logger = require("./middleware/logger");
const profileRoutes = require("./routes/profileRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

app.use("/api/profiles", profileRoutes);

app.use((req, res, next) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log("Server is running on http://localhost:" + PORT);
});