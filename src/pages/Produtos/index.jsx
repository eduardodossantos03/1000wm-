
import { Link } from "react-router-dom";
import "./styles.css";

const produtos = [
  {
    numero: "01",
    titulo: "Eletrodutos e Acessórios",
    descricao:
      "Eletrodutos galvanizados, PVC, corrugados e acessórios em geral.",
    categoria: "Infraestrutura elétrica",
  },
  {
    numero: "02",
    titulo: "Eletrocalhas",
    descricao:
      "Eletrocalhas e acessórios para organização e distribuição de instalações elétricas.",
    categoria: "Infraestrutura elétrica",
  },
  {
    numero: "03",
    titulo: "Conduletes",
    descricao:
      "Conduletes e acessórios em geral para instalações elétricas seguras e eficientes.",
    categoria: "Instalações elétricas",
  },
  {
    numero: "04",
    titulo: "SPDA e Conectores",
    descricao:
      "Soluções e componentes para sistemas de proteção contra descargas atmosféricas.",
    categoria: "Proteção elétrica",
  },
  {
    numero: "05",
    titulo: "Fios e Cabos Elétricos",
    descricao:
      "Variedade de fios e cabos elétricos para aplicações residenciais, comerciais e industriais.",
    categoria: "Condutores elétricos",
  },
  {
    numero: "06",
    titulo: "Seal Tubo e Acessórios",
    descricao:
      "Tubos e acessórios para proteção e organização de instalações elétricas.",
    categoria: "Infraestrutura elétrica",
  },
  {
    numero: "07",
    titulo: "Plugues e Tomadas Industriais",
    descricao:
      "Componentes para conexões elétricas em ambientes industriais e aplicações profissionais.",
    categoria: "Conexões elétricas",
  },
  {
    numero: "08",
    titulo: "Tomadas e Interruptores",
    descricao:
      "Produtos para instalações elétricas residenciais, comerciais e profissionais.",
    categoria: "Instalações elétricas",
  },
  {
    numero: "09",
    titulo: "Disjuntores e Painéis",
    descricao:
      "Soluções para proteção, comando e distribuição de energia elétrica.",
    categoria: "Proteção e distribuição",
  },
  {
    numero: "10",
    titulo: "Iluminação LED",
    descricao:
      "Painéis, plafons e refletores LED para diferentes projetos e ambientes.",
    categoria: "Iluminação",
  },
  {
    numero: "11",
    titulo: "Iluminação Pública, Residencial e Industrial",
    descricao:
      "Soluções de iluminação para ruas, residências, empresas e ambientes industriais.",
    categoria: "Iluminação",
  },
];

function Produtos() {
  return (
    <div className="produtos-page">

      {/* BANNER PRINCIPAL */}
      <section className="produtos-hero">
        <div className="produtos-hero-content">
          <span className="produtos-tag">
            CONHEÇA A 1000 WATTS
          </span>

          <h1>
            Soluções completas
            <br />
            em <span>materiais elétricos.</span>
          </h1>

          <p>
            Um portfólio completo de produtos para atender
            projetos residenciais, comerciais e industriais,
            sempre com qualidade e confiança.
          </p>

          <Link to="/contato" className="produtos-button">
            Solicitar orçamento
          </Link>
        </div>
      </section>

      {/* INTRODUÇÃO */}
      <section className="produtos-intro">
        <span className="produtos-tag">
          NOSSO PORTFÓLIO
        </span>

        <h2>
          Conheça nossa linha
          <span> de produtos.</span>
        </h2>

        <p>
          Trabalhamos com uma ampla variedade de materiais
          elétricos, oferecendo soluções para diferentes
          necessidades e segmentos do mercado.
        </p>
      </section>

      {/* CATEGORIAS */}
      <section className="produtos-catalogo">

        <div className="produtos-grid">
          {produtos.map((produto) => (
            <article
              className="produto-card"
              key={produto.numero}
            >
              <div className="produto-card-top">
                <span className="produto-numero">
                  {produto.numero}
                </span>

                <span className="produto-detalhe">
                  1000W
                </span>
              </div>

              <div className="produto-card-content">
                <span className="produto-categoria">
                  {produto.categoria}
                </span>

                <h3>{produto.titulo}</h3>

                <p>{produto.descricao}</p>

                <Link
                  to="/contato"
                  className="produto-link"
                  aria-label={`Solicitar informações sobre ${produto.titulo}`}
                >
                  Consulte nossa equipe
                  <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

      </section>

      {/* DIFERENCIAL */}
      <section className="produtos-diferencial">
        <div className="produtos-diferencial-content">
          <span className="produtos-tag">
            QUALIDADE E CONFIANÇA
          </span>

          <h2>
            O produto certo
            <br />
            para cada <span>projeto.</span>
          </h2>

          <p>
            Com mais de 10 anos de experiência, oferecemos
            um portfólio completo e trabalhamos em parceria
            com os principais fornecedores do mercado.
            Nossa equipe está preparada para ajudar você
            a encontrar a solução ideal.
          </p>

          <Link to="/contato" className="produtos-button">
            Fale com um especialista
          </Link>
        </div>

        <div className="produtos-diferencial-info">
          <strong>10+</strong>
          <span>anos de experiência</span>
          <div className="produtos-info-line" />
          <p>
            Conhecimento, parceria e atendimento especializado
            para levar as melhores soluções até você.
          </p>
        </div>
      </section>

      {/* CHAMADA FINAL */}
      <section className="produtos-cta">
        <span className="produtos-tag">
          ESTAMOS À DISPOSIÇÃO
        </span>

        <h2>
          Precisa de materiais
          <br />
          para seu próximo projeto?
        </h2>

        <p>
          Entre em contato com nossa equipe e encontre
          as soluções ideais para sua necessidade.
        </p>

        <Link to="/contato" className="produtos-button">
          Entre em contato
        </Link>
      </section>

    </div>
  );
}

export default Produtos;
