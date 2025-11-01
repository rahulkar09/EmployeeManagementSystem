import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";

const API_URL = "http://localhost:4000/api/employees";

function App() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    salary: "",
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch all employees
  const fetchEmployees = async () => {
    try {
      const res = await fetch(`${API_URL}/fetchAll`);
      const data = await res.json();
      setEmployees(data.data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Create / Update employee
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let res;
      if (editingId) {
        res = await fetch(`${API_URL}/update/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      } else {
        res = await fetch(`${API_URL}/create`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      }

      await res.json();
      setEditingId(null);
      setFormData({ name: "", email: "", phone: "", department: "", salary: "" });
      fetchEmployees();
    } catch (err) {
      console.error("Error saving employee:", err);
    }
  };

  // Delete employee
  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/delete/${id}`, { method: "DELETE" });
      fetchEmployees();
    } catch (err) {
      console.error("Error deleting employee:", err);
    }
  };

  // Edit employee
  const handleEdit = (emp) => {
    setFormData(emp);
    setEditingId(emp._id);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar />
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-stone-700">
        Employee Management
      </h1>

      {/* Employee Form */}
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
          {editingId ? "Update Employee" : "Add New Employee"}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border p-2 rounded-md focus:ring focus:ring-blue-300"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="border p-2 rounded-md focus:ring focus:ring-blue-300"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="border p-2 rounded-md focus:ring focus:ring-blue-300"
          />
          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
            required
            className="border p-2 rounded-md focus:ring focus:ring-blue-300"
          />
          <input
            type="number"
            name="salary"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleChange}
            required
            className="border p-2 rounded-md focus:ring focus:ring-blue-300"
          />

          <button
            type="submit"
            className="col-span-2 bg-stone-700 text-white py-2 rounded-lg hover:bg-stone-500 transition"
          >
            {editingId ? "Update Employee" : "Add Employee"}
          </button>
        </form>
      </div>

      {/* Employee List */}
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
          Employee List
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2">Name</th>
                <th className="p-2">Email</th>
                <th className="p-2">Phone</th>
                <th className="p-2">Department</th>
                <th className="p-2">Salary</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees?.map((emp) => (
                <tr key={emp._id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{emp.name}</td>
                  <td className="p-2">{emp.email}</td>
                  <td className="p-2">{emp.phone}</td>
                  <td className="p-2">{emp.department}</td>
                  <td className="p-2">{emp.salary}</td>
                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(emp)}
                      className="bg-yellow-400 px-3 py-1 rounded-lg hover:bg-yellow-500 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(emp._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {employees?.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-500">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    </div>
  );
}

export default App;
