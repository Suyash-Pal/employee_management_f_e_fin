import { useEffect, useState } from "react";
import "./Employees.css";
import { createEmployee, getEmployees, deleteEmployee } from "../services/api";

function Employees({ setView }) {
  const [name, setName] = useState("");
  const [employeeCode, setEmployeeCode] = useState("");
  const [salary, setSalary] = useState("");
  const [employees, setEmployees] = useState([]);

  // Load employees initially
  useEffect(() => {
    (async () => {
      const data = await getEmployees();
      setEmployees(data);
    })();
  }, []);

  // ✅ ADD EMPLOYEE (instant UI update)
  const handleSubmit = async () => {
    if (!name || !employeeCode || !salary) {
      alert("All fields required");
      return;
    }

    const newEmployee = {
      name,
      employeeCode,
      fixedMonthlySalary: salary,
    };

    const savedEmployee = await createEmployee(newEmployee);

    // ✅ instant UI update
    setEmployees((prev) => [...prev, savedEmployee]);

    setName("");
    setEmployeeCode("");
    setSalary("");
  };

  // ✅ DELETE EMPLOYEE (instant UI update)
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    await deleteEmployee(id);

    // ✅ instant UI update
    setEmployees((prev) => prev.filter((emp) => emp._id !== id));
  };

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => setView("home")}>
        ← Back to Home
      </button>

      <h2 className="page-title">Employees</h2>

      {/* Add Employee */}
      <div className="form-box">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Employee Code"
          value={employeeCode}
          onChange={(e) => setEmployeeCode(e.target.value)}
        />
        <input
          type="number"
          placeholder="Monthly Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
        <button onClick={handleSubmit}>Add</button>
      </div>

      {/* Employee Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Code</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.employeeCode}</td>
              <td>₹{emp.fixedMonthlySalary}</td>
              <td>
                <button
                  className="danger-btn"
                  onClick={() => handleDelete(emp._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {employees.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Employees;
