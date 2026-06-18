const express = require("express");
const mongoose = require("mongoose");

const movieRoutes = require("./routes/movieRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(express.json());

app.use("/movie", movieRoutes);
app.use("/auth", authRoutes);
mongoose.connect("mongodb+srv://samhithabaluvuri06_db_user:g63IsRVm0fExtPJr@cluster0.smkxyf2.mongodb.net/?appName=Cluster0")

.then(() => {
    console.log("MongoDB Connected");
});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});