const fs = require("fs");

const { addNote, listNotes, countNotes } = require("./noteModule");

fs.writeFileSync("./data/notes.txt", "Learn Node.js\n");

console.log("Initial Notes:", listNotes());

addNote("Prepare for MERN exam");

console.log("Updated Notes:", listNotes());

console.log("Total Notes:", countNotes());
const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.writeHead(200, {"Content-Type": "text/html"});
        res.end("<h1>Welcome to Notes App</h1>");
    }

    else if (req.url === "/api/notes") {
        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify(listNotes()));
    }

    else {
        res.writeHead(404, {"Content-Type": "text/plain"});
        res.end("Page Not Found");
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});