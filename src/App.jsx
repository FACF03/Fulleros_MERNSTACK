import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import StudentForm from "./pages/StudentForm";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";

import AddTeacher from "./pages/AddTeacher";
import Teachers from "./pages/Teachers";

import StudentData from "./data/students.json";
import TeacherData from "./data/Teachers.json";

export default function App() {
  const [counter, setCounter] = useState(0);
  const [information, setInformation] = useState(StudentData);
  const [teachers, setTeachers] = useState(TeacherData);

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <div className="p-5">
              <h1 className="text-2xl font-bold mb-4">
                My App
              </h1>

              <p className="mb-3">
                Counter: {counter}
              </p>

              <button
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold p-2 rounded"
                onClick={() => setCounter(counter + 1)}
              >
                Increase Counter
              </button>
            </div>
          }
        />

        <Route
          path="/students"
          element={
            <Students
              information={information}
              counter={counter}
            />
          }
        />

        <Route
          path="/add-student"
          element={
            <StudentForm
              information={information}
              setInformation={setInformation}
            />
          }
        />

        <Route
          path="/students/:id"
          element={
            <StudentDetails
              information={information}
            />
          }
        />

        <Route
          path="/teachers"
          element={
            <Teachers
              teachers={teachers}
            />
          }
        />

        <Route
          path="/add-teacher"
          element={
            <AddTeacher
              teachers={teachers}
              setTeachers={setTeachers}
            />
          }
        />
      </Routes>
    </>
  );
}