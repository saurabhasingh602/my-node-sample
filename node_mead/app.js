// const validator = require("validator");
const chalk = require("chalk");
const notes = require("./notes.js");
const yargs = require("yargs");

// const name = "Saurabha";
const chalkText = "Success!";

// console.log("app.js");
// console.log(`sum: ${add(2, -1)}`);

// console.log(notes());
// console.log(validator.isEmail("example.com"));
// console.log(validator.isURL("https/www.example.com"));
// console.log(chalk.green(chalkText));
// console.log(chalk.green.bold.inverse(chalkText));

// create add command
yargs.command({
  command: "add",
  describe: "Add a new note",
  builder: {
    title: {
      describe: "Note title",
      demandOption: true,
      type: "string",
    },
    body: {
      describe: "Note Body",
      demandOption: true,
      type: "string",
    },
  },
  handler(argv) {
    // console.log("notes title is: ", argv.title);
    // console.log("notes body is: ", argv.body);
    notes.addNotes(argv.title, argv.body);
  },
});

//create remove command
yargs.command({
  command: "remove",
  describe: "Remove a note",
  builder: {
    title: {
      describe: "Remove note title",
      demandOption: true,
      type: "string",
    },
  },
  handler(argv) {
    console.log("Removing the note");
    notes.removeNote(argv.title);
  },
});

//setup list command
yargs.command({
  command: "List",
  describe: "Show all notes in a list",
  handler() {
    notes.listNotes();
  },
});

//setup read command
yargs.command({
  command: "Read",
  describe: "Read a note",
  builder: {
    title: {
      describe: "Read a Note",
      demandOption: true,
      type: "string",
    },
  },
  handler(argv) {
    notes.readNote(argv.title);
  },
});

// console.log(process.argv);
yargs.parse();
