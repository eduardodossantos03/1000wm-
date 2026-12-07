import Icon from "../Icons/Icons";
import "../SobreNos/styles.css"
import { Link } from "react-router-dom";

function SobreNos() {
  return (
    <section className="about section" id="sobre">
      <div className="container about-grid">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=85"
            alt="Profissional trabalhando com materiais elétricos"
          />

          <div className="experience-card">
            <strong>30+</strong>
            <span>anos de história</span>
          </div>
        </div>

        <div className="about-content">
          <span className="section-label">QUEM SOMOS</span>

          <h2>Materiais elétricos é com a gente!</h2>

          <p>
            Somos apaixonados pelo que fazemos. A 1000 Watts
            Comércio de Materiais Elétricos construiu uma
            trajetória sólida, reunindo experiência, qualidade
            e compromisso com cada cliente.
          </p>

          <p>
            Com mais de 30 anos de experiência, trabalhamos
            em parceria com os principais fornecedores do
            mercado, oferecendo uma ampla linha de produtos
            e atendimento personalizado.
          </p>

          <p>
            Atendemos clientes dos segmentos industrial,
            comercial, residencial e profissionais instaladores.
          </p>

          <Link to="/contato" className="text-link">
            Entre em contato
            <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default SobreNos;