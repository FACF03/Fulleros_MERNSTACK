import { Link, useParams } from "react-router-dom";
import students from "../data/students.json";

export default function StudentDetails() {
  const { id } = useParams();

  const student = students.find(
    (student) => student.id === parseInt(id)
  );

  if (!student) {
    return (
      <div>
        <h1>Student Not Found</h1>
        <Link to="/students">Back to Students</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Student Details</h1>

      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Student Number:</strong> {student.studentNumber}</p>
      <p><strong>Course:</strong> {student.course}</p>
      <p><strong>Year:</strong> {student.year}</p>
      <p><strong>Section:</strong> {student.section}</p>
      <p><strong>Age:</strong> {student.age}</p>
      <p><strong>Email:</strong> {student.email}</p>

      <Link to="/students">Back to Students</Link>
    </div>
  );
}