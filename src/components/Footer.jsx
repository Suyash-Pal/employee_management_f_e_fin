import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} Employee Management System. All rights reserved.
      </span>
      <span className="love">
        Made with <span className="heart">❤️</span> by <strong>Pal Brother&apos;s</strong>
      </span>
    </footer>
  );
}
