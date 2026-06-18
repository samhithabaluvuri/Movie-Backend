const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    title:String,
    genre:String,
    rating:Number,
    image:String
});

module.exports = mongoose.model("Movie",movieSchema);