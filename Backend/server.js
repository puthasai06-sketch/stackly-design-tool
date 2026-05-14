const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");

const notificationRoutes = require("./routes/dashboard/notificationRoutes");
const designRoutes = require("./routes/dashboard/designRoutes");
const trashRoutes = require("./routes/dashboard/trashRoutes");

const projectsRoutes = require("./routes/dashboard/projectsRoutes");
const templateRoutes = require("./routes/dashboard/templateRoutes");
const searchRoutes = require("./routes/dashboard/searchRoutes");
const profileRoutes = require("./routes/dashboard/profileRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/designs", designRoutes);
app.use("/api/trash", trashRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/templates", templateRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/profile", profileRoutes);

app.get("/", (req, res) => {
  res.send("Graphic Design Backend Running");
});

app.use(errorHandler);

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
