import { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    grade: "",
  });

  const [students, setStudents] = useState([]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.age || !form.grade) return;

    setStudents([...students, form]);
    setForm({ name: "", age: "", grade: "" });
  };

  const handleClear = () => {
    setForm({ name: "", age: "", grade: "" });
  };

  const handleRemove = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  return (
    <div className="container">
      <div className="card">
      <h1>Student Entry Form</h1>
      <p>Add students and review the list below.</p>

      <form onSubmit={handleSubmit}>
        <div>
        <label>Name</label>
        <input
          name="name"
          placeholder="e.g. MS Dhoni"
          value={form.name}
          onChange={handleChange}
        />
        </div>
        <div>
        <label>Age</label>
        <input
          name="age"
          placeholder="e.g. 14"
          value={form.age}
          onChange={handleChange}
        />
        </div>

      <div>
        <label>Grade</label>
        <select
          name="grade"
          value={form.grade}
          onChange={handleChange}
        >
          <option value="">Select grade</option>
          {[1,2,3,4,5,6,7,8,9,10].map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        </div>

        <div className="actions">
          <button type="submit">Add Student</button>
          <button type="button" onClick={handleClear}>Clear</button>
        </div>
      </form>

      <div className="list">
        {students.length === 0 ? (
          <p>No students added yet.</p>
        ) : (
          students.map((s, index) => (
            <div key={index} className="student">
              <span>{s.name}</span>
              <span>{s.age}</span>
              <span>Class {s.grade}</span>
              <button onClick={() => handleRemove(index)}>Remove</button>
            </div>
          ))
        )}
      </div>
      </div>
    </div>
  );
}
