import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [student, setStudent] = useState({
    name: "",
    city: "",
    contact: "",
    address: "",
    country: "",
    grid: "",
  });

  const [students, setStudents] = useState([]);

  // Load data from localStorage when component mounts
  useEffect(() => {
    const savedStudents =
      JSON.parse(localStorage.getItem("students")) || [];
    setStudents(savedStudents);
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedStudents = [...students, student];

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    alert("Student Added Successfully!");

    // Clear form
    setStudent({
      name: "",
      city: "",
      contact: "",
      address: "",
      country: "",
      grid: "",
    });
  };

  return (
    <div className="container">
      <h1>Student Information System</h1>

      <form className="student-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={student.city}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="contact"
          placeholder="Contact Number"
          value={student.contact}
          onChange={handleChange}
          required
        />

        <textarea
          name="address"
          placeholder="Address"
          value={student.address}
          onChange={handleChange}
          required
        ></textarea>

        <input
          type="text"
          name="country"
          placeholder="Country"
          value={student.country}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="grid"
          placeholder="GR ID"
          value={student.grid}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Student</button>
      </form>

      <h2>Student Records</h2>

      <div className="student-list">
        {students.length === 0 ? (
          <p>No Students Added Yet</p>
        ) : (
          students.map((stu, index) => (
            <div className="card" key={index}>
              <h3>{stu.name}</h3>
              <p>
                <strong>GR ID:</strong> {stu.grid}
              </p>
              <p>
                <strong>City:</strong> {stu.city}
              </p>
              <p>
                <strong>Country:</strong> {stu.country}
              </p>
              <p>
                <strong>Contact:</strong> {stu.contact}
              </p>
              <p>
                <strong>Address:</strong> {stu.address}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;