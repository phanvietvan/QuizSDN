const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const passport = require('passport');
const authenticate = require('./authenticate');

const quizRoutes = require("./routes/quizRoutes");
const questionRoutes = require("./routes/questionRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// connect DB
connectDB();

// routes
app.use("/users", userRoutes);
app.use("/", quizRoutes);
app.use("/", questionRoutes);

// error handler
app.use((err, req, res, next) => {
    res.status(err.status || 500).json({
        success: false,
        message: err.message
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
