
import Icon from "../Icons/Icons";
import { href, Link } from "react-router-dom";
import "./styles.css";


const categories = [
  {
    title: "Eletrodutos",
    description:
      "Eletrodutos galvanizados, PVC, corrugados e acessórios em geral.",
    icon: "cpu",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXmMXYVfcRgMVuXZVOq9NrnVUlWrBl4JnuvgZU_hhLFw&s=10",
  },
  {
    title: "Fios e Cabos",
    description:
      "Ampla variedade de fios e cabos para instalações elétricas.",
    icon: "cable",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuA6LTuKXfL5ZgmzraMMk2HtaoMButCKce-ozl4S-aWQ&s=10",
  },
  {
    title: "Eletrocalhas",
    description:
      "Soluções para infraestrutura, distribuição e organização elétrica.",
    icon: "wrench",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8f6aa5TXigyont9HtItSHOO04RHTILQtp7A0BIRY33g&s=10",
  },
  {
    title: "SPDA",
    description:
      "Materiais e acessórios para sistemas de proteção contra descargas atmosféricas.",
    icon: "shield",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdIRgyXS3e6N4w29C1ePKI5RLCima7boHCpuVHL4AUQw&s=10",
  },
  {
    title: "Iluminação",
    description:
      "Produtos para projetos de iluminação residencial, comercial e industrial.",
    icon: "light",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP-PWAVUSuTM8yoixdzlIcOo15wNXUXLSMXYaOFrTipQ&s=10",
  },
  {
    title: "Disjuntores",
    description:
      "Dispositivos de proteção e segurança para instalações elétricas.",
    icon: "zap",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf6Yt2LKezSWUyAREPODApYoQBH-VyV-tTMnpvBsvdoA&s=10",
  },
  {
    title: "Quadros Elétricos",
    description:
      "Soluções para distribuição, proteção e controle de energia elétrica.",
    icon: "panels-top-left",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9TBJn1SUYmtX_-ZTf9YCHKD5hPjmVPQoTybVOwEr0ZQ&s=10",
  },
  {
    title: "Refletores, Painéis e Plafons LED",
    description:
      "Soluções em iluminação LED para ambientes residenciais e comerciais.",
    icon: "reflector",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR6aPlVUxgg6c8fhcXJExiDGyC7XO0ZCidN3P5NIutXA&s=10",
  },
  {
    title: "Conectores",
    description:
      "Conectores e acessórios para instalações elétricas seguras e eficientes.",
    icon: "connector",
    image: "/imagens/cn3.png",
  },
];

function Produtos() {
  return (
    <section className="categories section" id="categorias">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">NOSSO PORTFÓLIO</span>

          <h2>Soluções completas para seus projetos</h2>

          <p>
            Encontre uma linha completa de materiais elétricos,
            máquinas e equipamentos para atender às necessidades
            dos seus projetos.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((item) => (
            <article className="category-card" key={item.title}>
              <div className="category-image">
                <img src={item.image} alt={item.title} loading="lazy" />

                <span className="category-icon">
                  <Icon name={item.icon} size={25} />
                </span>
              </div>

              <div className="category-info">
                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link to="/contato">
                  Solicitar informações
                  <Icon name="chevron" size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Produtos;
