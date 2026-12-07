import "./styles.css";

// Coloque aqui todos os seus logotipos atuais.
// Mantenha os mesmos src que você já utiliza.
function ListaLogos() {
  return (
    <div className="Fornecedores">
      {/* MANTENHA AQUI TODAS AS SUAS IMAGENS ATUAIS */}


      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqfFARDOkagOPRqx1XfVFtmCkjq7HfC6THSvxWzQI7vw&s=10" alt="Fornecedor" />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkk_7QfnI7t85HaaSPHkzWpzAQFDG_q4niQ-hGt2wGJg&s=10" alt="Fornecedor" />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPufBAriTduuXsKJjvtIJG1dfir0sOro_IcfJti9oDbg&s=10" alt="Fornecedor" />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFAinmJE1khnIB7BNWWoP_XExmck42idsKpBNllxxWPQ&s=10" alt="Fornecedor" />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYY_eyt2u5fzEdeZKpcl28Nuiyse2KFc--a5uudBcSSg&s=10" alt="Fornecedor" />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmYPWiIMTyj2zn6mYKQWicFXMDctxAKZSgJcug9OgEtg&s=10" alt="Fornecedor" />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq8OHsfDYp898ZfoD_CrHM60HXKEVJ4T6t9UrVKEfUAg&s=10" alt="Fornecedor" />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5sXGPv3aYUEf8v2DT-rz1nvGFQnZZdivfVS5MXOymOA&s=10" alt="Fornecedor" />

      <img src="https://axt.com.br/assets/site/images/logo-axt.png" alt="AXT" />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbTUCsqxsTAC13QlxYJtH6f2OxonPImOC8g76asbpxXw&s=10" alt="Fornecedor" />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjgXGNyhIXHDQRDkf7qDfBkK1Umr4I6sOpjWTvuKKxlQ&s=10" alt="Fornecedor" />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXlpdm1r1Dsg1Pxs5OTpeUFDpS9QGAY_47ReGh5b3zFQ&s" alt="Fornecedor" />

      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeo-ZM5085tO0XH2hKYCyUhWFWMVU6gT8ngdzDbwLnvw&s=10" alt="Fornecedor" />
    </div>
  );
}

function Fornecedores() {
  return (
    <section className="section suppliers" id="fornecedores">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">
            NOSSAS PARCERIAS
          </span>

          <h2>Parcerias que geram confiança</h2>

          <p>
            Trabalhamos em parceria com fornecedores do mercado
            elétrico para oferecer qualidade, variedade e soluções
            para diferentes projetos.
          </p>
        </div>
      </div>

      <div className="supplier-marquee">
        <div className="supplier-track">
          <div className="supplier-group">
            <ListaLogos />
          </div>

          <div className="supplier-group" aria-hidden="true">
            <ListaLogos />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Fornecedores;