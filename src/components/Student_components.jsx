function Student_components({ name, age, section, student_number, course }) {
  return (
    <div>
      <h1>Student Information</h1>

      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Section: {section}</p>
      <p>Student Number: {student_number}</p>
      <p>Course: {course}</p>
    </div>
  );
}

export default Student_components;