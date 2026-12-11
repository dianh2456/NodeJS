const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Su dung thu muc public de chua CSS
app.use(express.static(path.join(__dirname, "public")));

// Ham hien thi trang HTML
function showPage(page) {
    return (req, res) => {
        res.sendFile(path.join(__dirname, "views", page));
    };
}

// Khai bao cac Route
app.get("/", showPage("index.html"));

app.get("/about", showPage("about.html"));

app.get("/skills", showPage("skills.html"));

app.get("/hobbies", showPage("hobbies.html"));

app.get("/contact", showPage("contact.html"));

// Xu ly loi 404
app.use((req, res) => {
    res.status(404).sendFile(
        path.join(__dirname, "views", "404.html")
    );
});

// Khoi dong Server
app.listen(PORT, () => {
    console.log(`Server dang chay tai http://localhost:${PORT}`);
});