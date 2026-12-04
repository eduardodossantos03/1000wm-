import Icon from "../Icons/Icons";
import "../Footer/styles.css"

const phone = "551125281266";
const email = "contato@1000wm.com.br";

function Footer() {
  return (
    <>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#inicio" className="brand">
              <span className="brand-icon">
                <Icon name="zap" size={30} />
              </span>

              <span className="brand-text">
                <strong>1000 WATTS</strong>
                <small>MATERIAIS ELÉTRICOS</small>
              </span>
            </a>

            <p>
              Uma experiência única e exclusiva em materiais elétricos.
              Qualidade, conhecimento e confiança há mais de 30 anos.
            </p>
          </div>

          <div>
            <h4>Navegação</h4>
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre nós</a>
            <a href="#categorias">Produtos</a>
            <a href="#fornecedores">Fornecedores</a>
            <a href="#contato">Contato</a>
          </div>

          <div>
            <h4>Contato</h4>
            <a href={`tel:+${phone}`}>(11) 2528-1266</a>
            <a href={`mailto:${email}`}>{email}</a>
            <p>Rua dos Italianos, 620 - Bom Retiro</p>
            <p>São Paulo - SP</p>
          </div>

          <div>
            <h4>Entrega e retirada</h4>
            <p>Rua dos Italianos, 574</p>
            <p>Bom Retiro - São Paulo - SP</p>
            <p>Segunda a sexta: 8h15 às 18h</p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <p>
              © {new Date().getFullYear()} 1000 Watts Comércio de
              Materiais Elétricos. Todos os direitos reservados.
            </p>

            <span>CNPJ: 28.593.552/0001-70</span>
          </div>
        </div>
      </footer>

      <a
        href={`https://wa.me/${phone}?text=${encodeURIComponent(
          "Olá! Gostaria de informações sobre os produtos da 1000 Watts."
        )}`}
        className="whatsapp-button"
        target="_blank"
        rel="noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
      >
        <Icon name="phone" size={25} />
      </a>
    </>
  );
}

export default Footer;