import "./ActionCard.css";

export default function ActionCard({ title, onClick, icon }) {
  return (
    <div className="action-card" onClick={onClick}>
      <div className="icon">{icon}</div>
      <h2>{title}</h2>
    </div>
  );
}
