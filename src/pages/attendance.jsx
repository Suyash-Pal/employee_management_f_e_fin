import { useEffect, useState } from "react";
import "./attendance.css";
import { getEmployees, saveAttendance } from "../services/api";


function Attendance() {
  const [date, setDate] = useState("");
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState({});

  useEffect(() => {
    getEmployees().then(setEmployees);
  }, []);

  const handleSave = async () => {
    await saveAttendance({
      date,
      records: Object.keys(attendance).map((id) => ({
        employeeId: id,
        status: attendance[id],
      })),
    });
    alert("Attendance saved");
  };

  return (
    <div className="page-container">
      <h2 className="page-title">Attendance</h2>

      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Code</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.employeeCode}</td>
              <td>
                <select onChange={(e) => setAttendance({ ...attendance, [emp._id]: e.target.value })}>
                  <option value="">Select</option>
                  <option value="PRESENT">Present</option>
                  <option value="PAID_LEAVE">Paid Leave</option>
                  <option value="UNPAID_LEAVE">Unpaid Leave</option>
                  <option value="ABSENT">Absent</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="primary-btn" onClick={handleSave}>Save Attendance</button>
    </div>
  );
}

export default Attendance;
