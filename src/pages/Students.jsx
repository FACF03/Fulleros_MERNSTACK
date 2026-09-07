import students from "../data/students.json";
import Student from "../components/Student";

export default function Students() {
  return (
    <div>
      <h1>Students</h1>

      {students.map((student) => (
        <Student
          key={student.id}
          id={student.id}
          name={student.name}
          studentNumber={student.studentNumber}
          course={student.course}
          year={student.year}
          section={student.section}
        />
      ))}
    </div>
  );
}