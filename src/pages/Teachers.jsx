import { Link } from "react-router-dom";

export default function Teachers({ teachers }) {
  return (
    <div>
      <h1>Teachers</h1>

      {teachers.map((teacher) => (
        <div key={teacher.id}>
          <p><strong>Name:</strong> {teacher.name}</p>
          <p><strong>Specialization:</strong> {teacher.specialization}</p>
          <br></br>
        </div>
      ))}
    </div>
  );
}