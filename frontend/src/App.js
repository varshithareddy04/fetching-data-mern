import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:5000/students")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  return (
    <div className="container">

      <h1>Student List</h1>

      <div className="card-container">

        {students.map((student) => (
          <div className="card" key={student.id}>

            <h2>{student.name}</h2>

            <p>{student.course}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;