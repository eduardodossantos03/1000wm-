import Icon from "../Icons/Icons";
import "./styles.css";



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

        
  
      <div className="Fornecedores">
        <img src="data:image/jpeg;base64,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" alt="" />-
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqfFARDOkagOPRqx1XfVFtmCkjq7HfC6THSvxWzQI7vw&s=10" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkk_7QfnI7t85HaaSPHkzWpzAQFDG_q4niQ-hGt2wGJg&s=10" alt= ""/>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPufBAriTduuXsKJjvtIJG1dfir0sOro_IcfJti9oDbg&s=10" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFAinmJE1khnIB7BNWWoP_XExmck42idsKpBNllxxWPQ&s=10" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYY_eyt2u5fzEdeZKpcl28Nuiyse2KFc--a5uudBcSSg&s=10" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmYPWiIMTyj2zn6mYKQWicFXMDctxAKZSgJcug9OgEtg&s=10" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq8OHsfDYp898ZfoD_CrHM60HXKEVJ4T6t9UrVKEfUAg&s=10" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5sXGPv3aYUEf8v2DT-rz1nvGFQnZZdivfVS5MXOymOA&s=10" alt="" />
        <img src="https://axt.com.br/assets/site/images/logo-axt.png" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbTUCsqxsTAC13QlxYJtH6f2OxonPImOC8g76asbpxXw&s=10" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjgXGNyhIXHDQRDkf7qDfBkK1Umr4I6sOpjWTvuKKxlQ&s=10" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXlpdm1r1Dsg1Pxs5OTpeUFDpS9QGAY_47ReGh5b3zFQ&s" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeo-ZM5085tO0XH2hKYCyUhWFWMVU6gT8ngdzDbwLnvw&s=10" alt="" />
       
        </div>
      </div>
    </section>
  );
}

export default Fornecedores;