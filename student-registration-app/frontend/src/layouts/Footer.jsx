import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <span>© {year} Student Registration Portal</span>
      <span className="footer__muted">Built with React + Spring Boot + PostgreSQL</span>
    </footer>
  );
}
