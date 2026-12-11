const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

function showPage(page) {
    return (req, res) => {
        res.sendFile(path.join(__dirname, "views", page));
    };
}

app.get("/", showPage("index.html"));
app.get("/about", showPage("about.html"));
app.get("/skills", showPage("skills.html"));
app.get("/hobbies", showPage("hobbies.html"));
app.get("/contact", showPage("contact.html"));

app.use((req, res) => {
    res.status(404).sendFile(
        path.join(__dirname, "views", "404.html")
    );
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server dang chay tai http://localhost:${PORT}`);
});