//Definição do componente Footer
// function Footer() {
//   return (
//     <footer>
//       <p>© 2025 — Criado com React 💻</p>
//     </footer>
//   );
// }

// // Exporta para ser usado noutros ficheiros
// export default Footer;



import reactLogo from "./assets/react.svg";

function Footer({ year, madeWith }) {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src={reactLogo} alt="React" className="footer-logo" />
          <span className="footer-brand-text">Meu Projeto React</span>
        </div>
        <div className="footer-content">
          <p className="footer-text">© {year} — Criado com {madeWith} 💻</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
