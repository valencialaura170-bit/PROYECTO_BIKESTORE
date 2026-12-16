const WA = '573172940328';
const WA_MSG = encodeURIComponent('Hola, quiero información sobre las bicicletas de PROELITE BIKE STORE');

export default function Footer() {
  return (
    <>
    <a className="wa-float" href={`https://wa.me/${WA}?text=${WA_MSG}`} target="_blank" rel="noreferrer" aria-label="Hablar con un asesor por WhatsApp">
      💬 Habla con un asesor
    </a>
    <footer className="footer">
      <div>
        <h4>Condiciones y garantías</h4>
        <p>Soporte y garantías de productos</p>
        <p>Términos del servicio</p>
        <p>Política de reembolso</p>
      </div>
      <div className="center"><div className="brand big">PRO<span>ELITE</span></div></div>
      <div>
        <h4>Acerca de Nosotros</h4>
        <p>Proelite Bike Store es una empresa 100% colombiana que nos apasiona el ciclismo y buscamos fomentarlo en el eje cafetero.</p>
        <h4 style={{ marginTop: '1rem' }}>¿Necesitas ayuda?</h4>
        <p><a href={`https://wa.me/${WA}?text=${WA_MSG}`} target="_blank" rel="noreferrer">WhatsApp asesor: 317 294 0328</a></p>
      </div>
      <div className="copy">© 2026, PROELITE BIKE STORE · Proyecto didáctico SENA ADSO</div>
    </footer>
    </>
  );
}
