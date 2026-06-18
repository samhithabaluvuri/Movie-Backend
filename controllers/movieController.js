const Movie = require("../models/movieModel");

// CREATE
const addMovie = async (req, res) => {
    try {
        const movie = await Movie.create({
            title: req.body.title,
            genre: req.body.genre,
            rating: req.body.rating,
            image: req.file ? req.file.filename : ""
        });

        res.json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// READ
const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find();
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE
const updateMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: "after" }
        );

        res.json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE
const deleteMovie = async (req, res) => {
    try {
        await Movie.findByIdAndDelete(req.params.id);

        res.json({
            message: "Movie Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addMovie,
    getMovies,
    updateMovie,
    deleteMovie
};