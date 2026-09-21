import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex gap-4 p-4 bg-gray-200">
      <Link to="/">Home</Link>
      <Link to="/students">Students</Link>
      <Link to="/add-student">Add Student</Link>
      <Link to="/teachers">Teachers</Link>
      <Link to="/add-teacher">Add Teacher</Link>
    </nav>
  );
}