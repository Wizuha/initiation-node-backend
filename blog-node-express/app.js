const express = require("express");
const path = require("path");

const messageRoutes = require("./routes/messageRoutes");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use("/", messageRoutes);
app.use((req, res) => {
  res.status(404).send("<h1>404 - Page non trouvée</h1>");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
