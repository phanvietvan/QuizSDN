const express = require("express");
const connectDB = require("./config/db");

const quizRoutes = require("./routes/quizRoutes");
const questionRoutes = require("./routes/questionRoutes");

const app = express();

app.use(express.json());

// connect DB
connectDB();

// routes
app.use("/", quizRoutes);
app.use("/", questionRoutes);

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
