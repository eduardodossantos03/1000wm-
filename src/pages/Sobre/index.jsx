
import { Link } from "react-router-dom";
import "./styles.css";

const valores = [
  {
    numero: "01",
    titulo: "Honestidade",
    descricao:
      "Transparência e ética em todas as nossas relações e negociações.",
  },
  {
    numero: "02",
    titulo: "Qualidade",
    descricao:
      "Compromisso em oferecer produtos e soluções de qualidade.",
  },
  {
    numero: "03",
    titulo: "Eficiência",
    descricao:
      "Agilidade e conhecimento para encontrar as melhores soluções.",
  },
  {
    numero: "04",
    titulo: "Credibilidade",
    descricao:
      "Construímos relações sólidas com clientes e fornecedores.",
  },
];

function Sobre() {
  return (
    <div className="sobre-page">

      {/* BANNER */}
      <section className="sobre-hero">
        <div className="sobre-hero-content">
          <span className="sobre-tag">QUEM SOMOS</span>

          <h1>
            Somos a <span>1000 Watts.</span>
            <br />
            Energia que conecta
            <br />
            confiança e experiência.
          </h1>

          <p>
            Mais de 10 anos oferecendo soluções em materiais
            elétricos com qualidade, conhecimento e atendimento
            especializado.
          </p>

          <Link to="/contato" className="sobre-button">
            Fale com nossa equipe
          </Link>
        </div>
      </section>

      {/* HISTÓRIA */}
      <section className="sobre-historia">
        <div className="sobre-historia-image">
          <img
            src="https://static.wixstatic.com/media/85065f_b6947e1dd75c4a3d9cbfe7921be03b99~mv2.jpg/v1/fill/w_607,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/85065f_b6947e1dd75c4a3d9cbfe7921be03b99~mv2.jpg"
            alt="Profissional realizando manutenção elétrica"
          />
          <div className="sobre-image-label">
            <strong>10+</strong>
            <span>anos de experiência</span>
          </div>
        </div>

        <div className="sobre-historia-content">
          <span className="sobre-tag">NOSSA HISTÓRIA</span>

          <h2>
            Mais do que distribuir produtos,
            <span> entregamos soluções.</span>
          </h2>

          <p>
            Especializada em proporcionar uma experiência única
            e exclusiva na distribuição de materiais elétricos,
            a 1000 Watts Comércio de Materiais Elétricos construiu
            sua trajetória com base na qualidade, confiança e
            relacionamento com seus clientes.
          </p>

          <p>
            Com mais de 10 anos de experiência, contamos com um
            portfólio completo de produtos e parcerias com os
            principais fornecedores do mercado.
          </p>

          <p>
            Atendemos os segmentos industrial, comercial e
            residencial, além de instaladores, oferecendo
            conhecimento técnico, atendimento personalizado
            e soluções adequadas para cada necessidade.
          </p>

          <strong className="sobre-destaque">
            Somos apaixonados pelo que fazemos!
          </strong>
        </div>
      </section>

      {/* EXPERIÊNCIA */}
      <section className="sobre-experiencia">
        <div>
          <span className="sobre-tag">NOSSO DIFERENCIAL</span>
          <h2>
            Experiência que gera
            <span> confiança.</span>
          </h2>
          <p>
            Nossa história é construída diariamente por meio
            de parcerias, conhecimento e compromisso com cada
            cliente.
          </p>
        </div>

        <div className="sobre-experiencia-image">
          <img
            src="https://static.wixstatic.com/media/85065f_32544ad530984923a5630a6408ad746e~mv2.jpg/v1/fill/w_624,h_426,al_c,lg_1,q_80,enc_avif,quality_auto/85065f_32544ad530984923a5630a6408ad746e~mv2.jpg"
            alt="Equipe e ambiente da 1000 Watts"
          />
        </div>
      </section>

      {/* MISSÃO E VISÃO */}
      <section className="sobre-proposito">
        <div className="sobre-section-heading">
          <span className="sobre-tag">NOSSO PROPÓSITO</span>
          <h2>
            O que nos move
            <span> todos os dias.</span>
          </h2>
          <p>
            Nossos princípios orientam cada decisão e cada
            relacionamento construído ao longo da nossa trajetória.
          </p>
        </div>

        <div className="sobre-proposito-grid">
          <article className="sobre-proposito-card">
            <span className="sobre-card-number">01</span>
            <h3>Missão</h3>
            <p>
              Fornecer atendimento especializado, buscando
              soluções inteligentes e levando qualidade e
              credibilidade de acordo com a necessidade
              dos nossos clientes.
            </p>
          </article>

          <article className="sobre-proposito-card">
            <span className="sobre-card-number">02</span>
            <h3>Visão</h3>
            <p>
              Ser uma empresa referência que soluciona
              problemas e proporciona satisfação aos clientes,
              construindo relações duradouras e de confiança.
            </p>
          </article>
        </div>
      </section>

      {/* VALORES */}
      <section className="sobre-valores">
        <div className="sobre-section-heading">
          <span className="sobre-tag">NOSSOS VALORES</span>
          <h2>
            Princípios que fazem
            <span> a diferença.</span>
          </h2>
          <p>
            Nosso compromisso é entregar sempre o melhor,
            com responsabilidade e dedicação.
          </p>
        </div>

        <div className="sobre-valores-grid">
          {valores.map((valor) => (
            <article className="sobre-valor-card" key={valor.numero}>
              <span>{valor.numero}</span>
              <h3>{valor.titulo}</h3>
              <p>{valor.descricao}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CHAMADA FINAL */}
      <section className="sobre-cta">
        <span className="sobre-tag">CONTE COM A 1000 WATTS</span>

        <h2>
          Vamos construir
          <br />
          grandes soluções juntos?
        </h2>

        <p>
          Conte com nossa experiência para encontrar as
          melhores soluções em materiais elétricos.
        </p>

        <Link to="/contato" className="sobre-button">
          Entre em contato
        </Link>
      </section>

    </div>
  );
}

export default Sobre;
