const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

// Middleware configuration
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Route: Fetch all files from the directory and render the dashboard
app.get('/', function(req, res) {
    fs.readdir(`./files`, function(err, files) {
        res.render("index", { files: files });
    });
});

// Route: Read a specific file's content dynamically
// Note: Route path is '/file/:filename' as seen in your latest setup
app.get('/file/:filename', function(req, res) {
    fs.readFile(`./files/${req.params.filename}`, "utf-8", function(err, filedata) {
        res.render('show', { filename: req.params.filename, filedata: filedata });
    });
});

// Route: Handle task creation and create a clean text file
app.post('/create', function(req, res) {
    // Removing spaces from the title to make a clean file name
    const safeFileName = req.body.title.split(' ').join('') + '.txt';
    
    fs.writeFile(`./files/${safeFileName}`, req.body.details, function(err) {
        if (err) {
            return res.status(500).send("Failed to save task.");
        }
        res.redirect("/");
    });
});

// Start the local server
app.listen(3000, function() {
    console.log("Server running on port 3000");
});