// // Cria um novo componente chamado Header
// function Header() {
//   return <h2>Sou um Header em React 😎</h2>;
// }

// // Exporta o componente para poder ser usado noutros ficheiros
// export default Header;

import { Link } from "react-router-dom";
import reactLogo from "./assets/react.svg";

function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-brand">
          <Link to="/" className="brand-link">
            <img src={reactLogo} alt="React" className="react-logo" />
            <span className="brand-text">Meu Projeto React</span>
          </Link>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">Sobre</Link>
          <Link to="/contact" className="nav-link">Contacto</Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
