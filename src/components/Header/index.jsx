  import { useState } from "react";
  import Icon from "../Icons/Icons";
  import "./styles.css";

  function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    function closeMenu() {
      setMenuOpen(false);
    }

    return (
      <header className="header">
        <div className="container navbar">
          <a href="#inicio" className="brand" onClick={closeMenu}>

            <span className="brand-text">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgmv31uyof2TxANnUB6Q16bu5tz1bzDtMjQlQImxnBFw&s=10" alt="" />
            </span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>

          <nav className={menuOpen ? "nav-links active" : "nav-links"}>
            <a href="#inicio" onClick={closeMenu}>Início</a>
            <a href="#sobre" onClick={closeMenu}>Sobre nós</a>
            <a href="#categorias" onClick={closeMenu}>Produtos</a>
            <a href="#fornecedores" onClick={closeMenu}>Fornecedores</a>

            <a href="#contato" className="nav-button" onClick={closeMenu}>
              Fale conosco <Icon name="arrow" size={16} />
            </a>
          </nav>
        </div>
      </header>
    );
  }

  export default Header;