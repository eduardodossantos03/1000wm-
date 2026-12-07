
import Icon from "../../components/Icons/Icons";
import "../Fornecedores/styles.css";
import { Link } from "react-router-dom";

function Fornecedores() {
  const logos = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqfFARDOkagOPRqx1XfVFtmCkjq7HfC6THSvxWzQI7vw&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkk_7QfnI7t85HaaSPHkzWpzAQFDG_q4niQ-hGt2wGJg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPufBAriTduuXsKJjvtIJG1dfir0sOro_IcfJti9oDbg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFAinmJE1khnIB7BNWWoP_XExmck42idsKpBNllxxWPQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYY_eyt2u5fzEdeZKpcl28Nuiyse2KFc--a5uudBcSSg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmYPWiIMTyj2zn6mYKQWicFXMDctxAKZSgJcug9OgEtg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq8OHsfDYp898ZfoD_CrHM60HXKEVJ4T6t9UrVKEfUAg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5sXGPv3aYUEf8v2DT-rz1nvGFQnZZdivfVS5MXOymOA&s=10",
    "https://axt.com.br/assets/site/images/logo-axt.png",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbTUCsqxsTAC13QlxYJtH6f2OxonPImOC8g76asbpxXw&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjgXGNyhIXHDQRDkf7qDfBkK1Umr4I6sOpjWTvuKKxlQ&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJI7mZ93U3UaGFxSCLg1keZrBOrmo6n_boKuYf6qaf9g&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeo-ZM5085tO0XH2hKYCyUhWFWMVU6gT8ngdzDbwLnvw&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmiquvrLfex0ny332oiuK7lR7KSOBvLphRIH4Cklz9&s=10",
     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMV9VvGr22zeYRc64nOJpnF-nkmuZBDpPMDmIQFcUzIQ&s=10"   
    ];

  return (
    <main className="suppliers-page">

      {/* APRESENTAÇÃO */}

      <section className="suppliers-hero">
        <div className="suppliers-hero-content">,
            ""
          <span className="section-label">
            NOSSA REDE DE PARCEIROS
          </span>

          <h1>
            Grandes marcas.
            <br />
            <span>Grandes parcerias.</span>
          </h1>

          <p>
            Trabalhamos ao lado de fabricantes e fornecedores
            reconhecidos no mercado elétrico, oferecendo qualidade,
            confiança e soluções completas para cada projeto.
          </p>

          <Link to="/contato" className="suppliers-button">
            Fale com nossa equipe
            <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </section>

      {/* FORNECEDORES */}

      <section className="suppliers-list-section">
        <div className="container">

          <div className="section-heading">
            <span className="section-label">
              NOSSAS PARCERIAS
            </span>

            <h2>
              Marcas que fazem parte da nossa história
            </h2>

            <p>
              Selecionamos parceiros comprometidos com inovação,
              tecnologia e qualidade para atender às necessidades
              dos nossos clientes.
            </p>
          </div>

          <div className="suppliers-grid">
            {/* Primeiro logotipo: mantenha aqui o seu primeiro
                <img> com a imagem original em base64. */}

            {logos.map((logo, index) => (
              <div className="supplier-logo-box" key={index}>
                <img
                  src={logo}
                  alt={`Fornecedor parceiro ${index + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* DESTAQUE */}

      <section className="suppliers-highlight">
        <div className="container suppliers-highlight-content">

          <div>
            <span className="section-label">
              1000 WATTS ELÉTRICA
            </span>

            <h2>
              Qualidade em cada conexão.
              Confiança em cada parceria.
            </h2>

            <p>
              Nosso compromisso é conectar você às melhores soluções
              em materiais elétricos, com atendimento especializado
              e fornecedores de confiança.
            </p>
          </div>

          <Link to="/contato" className="suppliers-button">
            Entre em contato
            <Icon name="arrow-right" size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}

export default Fornecedores;
