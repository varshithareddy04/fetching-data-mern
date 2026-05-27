const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const students = [
  {
    id: 1,
    name: "Varshitha",
    course: "MERN Stack"
  },
  {
    id: 2,
    name: "Rithika",
    course: "Python"
  },
  {
    id: 3,
    name: "Udayini",
    course: "Java"
  }
];

app.get("/students", (req, res) => {
  res.json(students);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});