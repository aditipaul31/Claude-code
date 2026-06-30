import { Link } from 'react-router-dom';
import Button from '../components/Button/Button';
import Card from '../components/Card/Card';

export default function NotFound() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '2rem' }}>
      <Card className="auth-card">
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', margin: 0 }}>404</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Page not found.</p>
          <Link to="/"><Button variant="primary">Back to Home</Button></Link>
        </div>
      </Card>
    </div>
  );
}
