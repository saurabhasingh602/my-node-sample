const fs = require("fs");

const dataBuffer = fs.readFileSync("1-json.json");
const dataString = dataBuffer.toString();

const dataJson = JSON.parse(dataString);

dataJson.name = "Saurabha Patalsingh";
dataJson.age = 32;

console.log(dataJson);

fs.writeFileSync("1-json.json", JSON.stringify(dataJson));
