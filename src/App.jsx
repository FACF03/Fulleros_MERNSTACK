import Student_components from "./components/Student_components";
import Student_components2 from "./components/Student_components2";
import Student_components3 from "./components/Student_components3";

function App() {
  return (
    <div>
      <Student_components
        name="Fiona Adelaide C. Fulleros"
        age={19}
        section="BSIT 3-1"
        student_number="202401843"
        course="BS Information Technology"
      />

      <br />

      <Student_components2
        name="Leah C. Fulleros"
        age={19}
        section="BSIT 3-1"
        student_number="202401844"
        course="BS Information Technology"
      />

      <br />

      <Student_components3
        name="Frederick S. Fulleros"
        age={20}
        section="BSIT 3-1"
        student_number="202401845"
        course="BS Information Technology"
      />
    </div>
  );
}

export default App;