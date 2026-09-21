import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddTeacher({ teachers, setTeachers }) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTeacher = {
      id: teachers.length + 1,
      name: name,
      specialization: specialization,
    };

    setTeachers([...teachers, newTeacher]);

    setName("");
    setSpecialization("");

    navigate("/teachers");
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Add Teacher</h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 w-80"
      >
        <input
          className="border p-2"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Teacher Name"
          required
        />

        <input
          className="border p-2"
          type="text"
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
          placeholder="Specialization"
          required
        />

        <button
          className="bg-green-500 hover:bg-green-700 text-white font-bold p-2 rounded"
          type="submit"
        >
          Add Teacher
        </button>
      </form>
    </div>
  );
}