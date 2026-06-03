const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Public Folder
app.use(express.static("public"));

// Uploads Folder
app.use("/uploads", express.static("uploads"));

// Multer Storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },

    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({
    storage: storage
});

// Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Submit Page
app.get("/submit.html", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "submit.html"));
});

// Reviews Page
app.get("/reviews.html", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "reviews.html"));
});

// Dashboard Page
app.get("/dashboard.html", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "dashboard.html"));
});

// About Page
app.get("/about.html", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "about.html"));
});

// Contact Page
app.get("/contact.html", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// Success Page
app.get("/success.html", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "success.html"));
});

// Submit Review
app.post("/submit", upload.single("image"), (req, res) => {

    const reviewData = {
        name: req.body.name,
        review: req.body.review,
        rating: req.body.rating,
        image: req.file ? req.file.filename : "No Image"
    };

    const filePath = path.join(
        __dirname,
        "data",
        "reviews.json"
    );

    let reviews = [];

    if (fs.existsSync(filePath)) {

        const data = fs.readFileSync(
            filePath,
            "utf8"
        );

        reviews = data ? JSON.parse(data) : [];
    }

    reviews.push(reviewData);

    fs.writeFileSync(
        filePath,
        JSON.stringify(reviews, null, 2)
    );

    res.redirect("/success.html");
});

// Start Server
app.listen(PORT, () => {

    console.log(
        `Server running on http://localhost:${PORT}`
    );

});