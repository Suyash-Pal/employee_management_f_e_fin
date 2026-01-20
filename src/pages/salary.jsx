import { useEffect, useState } from "react";
import "./salary.css";
import { getEmployees, getAttendanceSummary } from "../services/api";

function Salary() {
  const [employees, setEmployees] = useState([]);
  const [employeeId, setEmployeeId] = useState("");
  const [month, setMonth] = useState("");
  const [attendance, setAttendance] = useState(null);

  // Load employees once
  useEffect(() => {
    (async () => {
      const data = await getEmployees();
      setEmployees(data);
    })();
  }, []);

  // Load attendance only when inputs are valid
  useEffect(() => {
    if (!employeeId || !month) return;

    (async () => {
      const data = await getAttendanceSummary(employeeId, month);
      setAttendance(data);
    })();
  }, [employeeId, month]);

  const selectedEmployee = employees.find((e) => e._id === employeeId);

  const finalSalary =
    attendance && selectedEmployee
      ? Math.round(
          (selectedEmployee.fixedMonthlySalary / 30) *
            (attendance.presentDays + attendance.paidLeaves)
        )
      : null;

  return (
    <div className="page-container">
      <h2 className="page-title">Salary Calculation</h2>

      <div className="form-box">
        <select
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        >
          <option value="">Select Employee</option>
          {employees.map((emp) => (
            <option key={emp._id} value={emp._id}>
              {emp.name}
            </option>
          ))}
        </select>

        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
      </div>

      {attendance && (
        <div className="summary-box">
          <p>Present Days: {attendance.presentDays}</p>
          <p>Paid Leaves: {attendance.paidLeaves}</p>
          <p>Unpaid Leaves: {attendance.unpaidLeaves}</p>
        </div>
      )}

      {finalSalary !== null && (
        <div className="salary-box">
          Final Salary: ₹{finalSalary}
        </div>
      )}
    </div>
  );
}

export default Salary;
