const express = require("express");
const router = express.Router();

const multer = require("multer");

const {
    addMovie,
    getMovies,
    updateMovie,
    deleteMovie
} = require("../controllers/movieController");

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads");
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+"-"+file.originalname);
    }
});

const upload = multer({storage});

router.post("/",upload.single("image"),addMovie);

router.get("/",getMovies);

router.put("/:id",updateMovie);

router.delete("/:id",deleteMovie);

module.exports = router;