require("dotenv").config();
const cors = require("cors");
const express = require("express");
const pool = require("./db");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const subscriptionRoutes = require("./routes/subscription.routes");
const postRoutes = require("./routes/post.routes");
const commentRoutes =
  require('./routes/comment.routes');

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

// Проверка API
app.get("/", (req, res) => {
  res.send("Blog API is running");
});

// Проверка подключения к БД
app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database connection error" });
  }
});

// Получить пользователей
app.get("/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT id, username, email FROM users");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching users");
  }
});

// Маршруты
app.use("/auth", authRoutes);
app.use("/user", userRoutes);

// Посты
app.use("/posts", postRoutes);
// подписки
app.use("/subscriptions", subscriptionRoutes);

//comments
app.use(
  '/comments',
  commentRoutes
);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API started on port ${PORT}`);
});
