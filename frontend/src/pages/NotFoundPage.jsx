import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="container">
      <h1>Página no encontrada</h1>
      <p><Link to="/">Volver al inicio</Link></p>
    </section>
  );
}
