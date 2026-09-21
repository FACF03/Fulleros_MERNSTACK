import { Link } from "react-router-dom";

export default function StudentCard({
  id,
  name,
  studentNumber,
  course,
  year,
  section
}) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Student Number: {studentNumber}</p>
      <p>Course: {course}</p>
      <p>Year: {year}</p>
      <p>Section: {section}</p>

      <Link to={`/students/${id}`}>
        View Details
      </Link>
    </div>
  );
}
