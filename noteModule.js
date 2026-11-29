const fs = require("fs");

const file = "./data/notes.txt";

function addNote(note) {
    fs.appendFileSync(file, note + "\n");
}

function listNotes() {
    if (!fs.existsSync(file)) {
        return [];
    }

    return fs.readFileSync(file, "utf8")
        .split("\n").filter(Boolean);
}

function countNotes() {
    return listNotes().length;
}

module.exports = { addNote, listNotes, countNotes };