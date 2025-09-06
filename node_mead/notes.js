const fs = require("fs");
const chalk = require("chalk");

const loadNotes = function () {
  try {
    const notesBuffer = fs.readFileSync("notes.json");
    const notesInString = notesBuffer.toString();
    return JSON.parse(notesInString);
  } catch (error) {
    return [];
  }
};

const notes = loadNotes();

const saveNotes = (notes) => {
  const notesInString = JSON.stringify(notes);
  fs.writeFileSync("notes.json", notesInString);
};

const addNotes = (title, body) => {
  // const notes = loadNotes();
  const duplicates = notes.find(
    (note) => note.title.toLowerCase() === title.toLowerCase()
  );

  debugger;

  if (!duplicates) {
    notes.push({
      title: title,
      body: body,
    });

    saveNotes(notes);
  } else {
    console.log("duplicates found: ", duplicates);
  }
};

const removeNote = (title) => {
  // const notes = loadNotes();
  console.log("note to remove: ", title);

  const filteredNotes = notes.filter((note) => note.title !== title);
  console.log("filter notes length: ", filteredNotes.length);

  if (filteredNotes.length < notes.length) {
    console.log(chalk.bgGreen("Note removed!"));
    saveNotes(filteredNotes);
  } else {
    console.log(chalk.bgRed("No note found!"));
  }
};

const listNotes = () => {
  const titles = notes.map((note) => note.title);

  console.log(chalk.inverse("Your notes"));

  for (let title of titles) console.log(title);
};

const readNote = (title) => {
  const note = notes.find(
    (note) => note.title.toLowerCase() === title.toLowerCase()
  );
  if (note) {
    console.log(chalk.inverse(note.title));
    console.log(note.body);
  } else {
    console.log(chalk.red.inverse("No note found!"));
  }
};

module.exports = {
  addNotes: addNotes,
  removeNote: removeNote,
  listNotes: listNotes,
  readNote: readNote,
};
