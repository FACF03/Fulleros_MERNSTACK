import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentForm({ information, setInformation }) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [studentNumber, setStudentNumber] = useState("");
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");
  const [section, setSection] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newStudent = {
      id: information.length + 1,
      name: name,
      studentNumber: studentNumber,
      course: course,
      year: year,
      section: section,
    };

    setInformation([...information, newStudent]);

    setName("");
    setStudentNumber("");
    setCourse("");
    setYear("");
    setSection("");

    navigate("/students");
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Add Student</h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 w-80"
      >
        <input
          className="border p-2"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Student Name"
          required
        />

        <input
          className="border p-2"
          type="text"
          value={studentNumber}
          onChange={(e) => setStudentNumber(e.target.value)}
          placeholder="Student Number"
          required
        />

        <input
          className="border p-2"
          type="text"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          placeholder="Course"
          required
        />

        <input
          className="border p-2"
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          placeholder="Year"
          required
        />

        <input
          className="border p-2"
          type="text"
          value={section}
          onChange={(e) => setSection(e.target.value)}
          placeholder="Section"
          required
        />

        <button
          className="bg-green-500 hover:bg-green-700 text-white font-bold p-2 rounded"
          type="submit"
        >
          Add Student
        </button>
      </form>
    </div>
  );
}
