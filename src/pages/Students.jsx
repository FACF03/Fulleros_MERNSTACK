import StudentCard from "../components/StudentCard";

export default function Students({ information, counter }) {
  return (
    <div>
      <h1>Students</h1>

      <p>Counter: {counter}</p>

      {information.map((student) => (
        <StudentCard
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
