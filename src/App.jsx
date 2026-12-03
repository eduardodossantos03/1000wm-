
import { useState } from "react";
import Icon from "./components/Icons";
import "./App.css";

const categories = [
  {
    title: "Automação",
    description: "Soluções para automação industrial e comercial.",
    icon: "cpu",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=85"
  },
  {
    title: "Fios e cabos",
    description: "Variedade de fios e cabos para diferentes aplicações.",
    icon: "cable",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=85"
  },
  {
    title: "Eletrodutos e eletrocalhas",
    description: "Infraestrutura e organização para instalações elétricas.",
    icon: "wrench",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=85"
  },
  {
    title: "SPDA",
    description: "Materiais para proteção contra descargas atmosféricas.",
    icon: "shield",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=85"
  },
  {
    title: "Iluminação",
    description: "Produtos para projetos de iluminação residencial e comercial.",
    icon: "light",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85"
  }
];

const phone = "551125281266";
const email = "contato@1000wm.com.br";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const name = data.get("name");
    const telephone = data.get("telephone");
    const message = data.get("message");

    const subject = encodeURIComponent("Contato pelo site - 1000 Watts");

    const body = encodeURIComponent(
      `Nome: ${name}\nTelefone: ${telephone}\n\nMensagem:\n${message}`
    );

    window.location.href =
      `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <div className="container navbar">

          <a href="#inicio" className="brand" onClick={closeMenu}>
            <span className="brand-icon">
              <Icon name="zap" size={30} />
            </span>

            <span className="brand-text">
              <strong>1000 WATTS</strong>
              <small>MATERIAIS ELÉTRICOS</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>

          <nav className={menuOpen ? "nav-links active" : "nav-links"}>
            <a href="#inicio" onClick={closeMenu}>Início</a>
            <a href="#sobre" onClick={closeMenu}>Sobre nós</a>
            <a href="#categorias" onClick={closeMenu}>Produtos</a>
            <a href="#diferenciais" onClick={closeMenu}>Diferenciais</a>
            <a href="#contato" onClick={closeMenu}>Contato</a>

            <a href="#contato" className="nav-button" onClick={closeMenu}>
              Fale conosco <Icon name="arrow" size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main>

        {/* HERO */}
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
              <a href="#categorias" className="btn-primary">
                Conheça nossos produtos
                <Icon name="arrow" size={18} />
              </a>

              <a href="#sobre" className="btn-outline">
                Conheça a 1000 Watts
              </a>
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

        {/* BENEFÍCIOS */}
        <section className="trust-strip">
          <div className="container trust-content">
            <span>
              <Icon name="shield" />
              Qualidade e credibilidade
            </span>

            <span>
              <Icon name="zap" />
              Soluções inteligentes
            </span>

            <span>
              <Icon name="wrench" />
              Atendimento especializado
            </span>
          </div>
        </section>

        {/* SOBRE */}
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

              <a href="#contato" className="text-link">
                Entre em contato
                <Icon name="arrow" size={18} />
              </a>
            </div>

          </div>
        </section>

        {/* PRODUTOS */}
        <section className="categories section" id="categorias">
          <div className="container">

            <div className="section-heading">
              <span className="section-label">NOSSO PORTFÓLIO</span>

              <h2>Soluções completas para seus projetos</h2>

              <p>
                Encontre uma linha completa de materiais elétricos,
                máquinas e equipamentos para diferentes necessidades.
              </p>
            </div>

            <div className="category-grid">

              {categories.map((item) => (
                <article className="category-card" key={item.title}>

                  <div className="category-image">
                    <img src={item.image} alt={item.title} />

                    <span className="category-icon">
                      <Icon name={item.icon} size={25} />
                    </span>
                  </div>

                  <div className="category-info">
                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <a href="#contato">
                      Solicitar informações
                      <Icon name="chevron" size={17} />
                    </a>
                  </div>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section className="differentials section" id="diferenciais">
          <div className="container">

            <div className="section-heading light-heading">
              <span className="section-label">
                POR QUE ESCOLHER A GENTE?
              </span>

              <h2>Mais do que produtos, entregamos confiança.</h2>
            </div>

            <div className="differential-grid">

              <article>
                <div className="differential-icon">
                  <Icon name="clock" />
                </div>

                <h3>Experiência</h3>

                <p>
                  Mais de 30 anos de atuação no mercado de materiais elétricos.
                </p>
              </article>

              <article>
                <div className="differential-icon">
                  <Icon name="shield" />
                </div>

                <h3>Credibilidade</h3>

                <p>
                  Compromisso com qualidade, transparência e confiança.
                </p>
              </article>

              <article>
                <div className="differential-icon">
                  <Icon name="wrench" />
                </div>

                <h3>Especialização</h3>

                <p>
                  Atendimento personalizado para encontrar as melhores soluções.
                </p>
              </article>

              <article>
                <div className="differential-icon">
                  <Icon name="zap" />
                </div>

                <h3>Variedade</h3>

                <p>
                  Portfólio amplo para diferentes segmentos e aplicações.
                </p>
              </article>

            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section className="contact section" id="contato">
          <div className="container contact-grid">

            <div className="contact-content">
              <span className="section-label">FALE CONOSCO</span>

              <h2>
                Vamos encontrar a solução ideal para você?
              </h2>

              <p>
                Nossa equipe está pronta para atender você e ajudar
                a encontrar os materiais certos para seu projeto.
              </p>

              <div className="contact-item">
                <span><Icon name="phone" /></span>

                <div>
                  <small>Telefone</small>
                  <a href={`tel:+${phone}`}>(11) 2528-1266</a>
                </div>
              </div>

              <div className="contact-item">
                <span><Icon name="mail" /></span>

                <div>
                  <small>E-mail</small>
                  <a href={`mailto:${email}`}>{email}</a>
                </div>
              </div>

              <div className="contact-item">
                <span><Icon name="map" /></span>

                <div>
                  <small>Escritório</small>
                  <p>Rua dos Italianos, 620 - Bom Retiro, São Paulo - SP</p>
                </div>
              </div>

              <div className="contact-item">
                <span><Icon name="clock" /></span>

                <div>
                  <small>Horário de funcionamento</small>
                  <p>Segunda a sexta, das 8h15 às 18h</p>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Envie sua mensagem</h3>

              <p>
                Preencha os campos e fale com nossa equipe.
              </p>

              <label htmlFor="name">Nome completo</label>

              <input
                id="name"
                name="name"
                placeholder="Seu nome"
                required
              />

              <label htmlFor="telephone">Telefone</label>

              <input
                id="telephone"
                name="telephone"
                type="tel"
                placeholder="(11) 99999-9999"
                required
              />

              <label htmlFor="message">Como podemos ajudar?</label>

              <textarea
                id="message"
                name="message"
                placeholder="Escreva sua mensagem..."
                rows="5"
                required
              />

              <button className="btn-primary form-button" type="submit">
                Enviar mensagem
                <Icon name="arrow" size={18} />
              </button>

              <small className="form-note">
                Ao enviar, seu aplicativo de e-mail será aberto
                para concluir o contato.
              </small>
            </form>

          </div>
        </section>

        {/* CHAMADA FINAL */}
        <section className="final-cta">
          <div className="container final-cta-content">

            <div>
              <span>1000 WATTS • MATERIAIS ELÉTRICOS</span>

              <h2>
                Pra economizar, é preciso estar com os melhores.
              </h2>
            </div>

            <a href="#contato" className="btn-primary">
              Fale com nossa equipe
              <Icon name="arrow" size={18} />
            </a>

          </div>
        </section>

      </main>

      {/* FOOTER */}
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

      {/* WHATSAPP */}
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

export default App;
