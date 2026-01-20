import "./Sidebar.css";

function Sidebar({ setView }) {
  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">Dashboard</h3>

      <button onClick={() => setView("employees")}>👥 Employees</button>
      <button onClick={() => setView("attendance")}>🕒 Attendance</button>
      <button onClick={() => setView("salary")}>💰 Salary</button>
      <hr />
      <button onClick={() => setView("home")} className="logout">
        ⬅ Home
      </button>
    </aside>
  );
}

export default Sidebar;
