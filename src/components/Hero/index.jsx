import Icon from "../Icons/Icons";
import "./styles.css";
import { Link } from "react-router-dom";


function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-overlay"></div>

      <div className="container hero-content">
        <span className="eyebrow">
          <Icon name="zap" size={16} />
          O MELHOR EM MATERIAIS ELÉTRICOS
        </span>

        <h1>
          Energia para seus projetos.
          <span> Confiança para sua empresa.</span>
        </h1>

        <p>
          Há mais de 30 anos oferecendo soluções em materiais
          elétricos com qualidade, conhecimento e atendimento
          especializado.
        </p>


        <div className="hero-actions">
          <Link to="/produtos" className="btn-primary">
            Conheça nossos produtos
            <Icon name="arrow" size={18} />
          </Link>

          <Link to="/sobre" className="btn-outline">
            Conheça a 1000 Watts
          </Link>
        </div>

        <div className="hero-stats">
          <div>
            <strong>30+</strong>
            <span>Anos de experiência</span>
          </div>

          <div>
            <strong>100%</strong>
            <span>Compromisso com qualidade</span>
          </div>

          <div>
            <strong>5</strong>
            <span>Grandes categorias</span>
          </div>
        </div>
      </div>
    </section>
  );
}


export default Hero;