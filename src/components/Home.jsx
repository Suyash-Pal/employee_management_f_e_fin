import ActionCard from "./ActionCard";
import "./Home.css";

export default function Home({ setView }) {
  return (
    <div className="home-container">
      <ActionCard
        title="Employees"
        icon="👥"
        onClick={() => setView("employees")}
      />

      <ActionCard
        title="Attendance"
        icon="🕒"
        onClick={() => setView("attendance")}
      />

      <ActionCard
        title="Salary"
        icon="💰"
        onClick={() => setView("salary")}
      />
    </div>
  );
}
