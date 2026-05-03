const express = require("express");
const app = express();
const cors = require("cors");
const userRoutes = require('./routes/userRoutes');
const { errorHandler } = require("./middleware/errorMiddleware");

// Middleware
app.use(cors());
app.use(express.json());

// Endpoint sederhana untuk memastikan API bisa diakses
app.get("/", (req, res) => {
    res.send("API is running and ready for lab work!");
});

// Nantinya, rute/routes dan error handler akan diletakkan di bawah sini
app.use('/api/users', userRoutes);

app.use((req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error);
});


app.use(errorHandler)

module.exports = app;