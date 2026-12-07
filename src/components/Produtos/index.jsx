
import { useEffect, useRef } from "react";
import Icon from "../Icons/Icons";
import "./styles.css";
import { Link } from "react-router-dom";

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

function Produtos() {
  const carouselRef = useRef(null);
  const pausedRef = useRef(false);


useEffect(() => {
  const carousel = carouselRef.current;
  if (!carousel) return;

  let animationFrame;
  let previousTime = 0;

  const speed = 40; // Velocidade em pixels por segundo

  function animate(time) {
    if (!previousTime) previousTime = time;

    const delta = Math.min((time - previousTime) / 1000, 0.05);
    previousTime = time;

    const firstTrack = carousel.querySelector(".category-track");

    if (firstTrack && !pausedRef.current) {
      // Largura real do primeiro grupo, incluindo espaçamentos
      const loopWidth = firstTrack.getBoundingClientRect().width;

      if (loopWidth > 0) {
        const nextPosition = carousel.scrollLeft + speed * delta;

        // Ao terminar o primeiro grupo, volta ao início
        // preservando o deslocamento excedente
        carousel.scrollLeft = nextPosition >= loopWidth
          ? nextPosition % loopWidth
          : nextPosition;
      }
    }

    animationFrame = requestAnimationFrame(animate);
  }

  animationFrame = requestAnimationFrame(animate);

  return () => {
    cancelAnimationFrame(animationFrame);
  };
}, []);


  return (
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
      </div>

      <div
        className="category-carousel"
        ref={carouselRef}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            pausedRef.current = true;
          }
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") {
            pausedRef.current = false;
          }
        }}
        onTouchStart={() => {
          pausedRef.current = true;
        }}
        onTouchEnd={() => {
          pausedRef.current = false;
        }}
        onTouchCancel={() => {
          pausedRef.current = false;
        }}
      >
        {[0, 1].map((copy) => (
          <div
            className="category-track"
            key={copy}
            aria-hidden={copy === 1}
          >
            {categories.map((item) => (
              <article className="category-card" key={item.title}>
                <div className="category-image">
                  <img
                    src={item.image}
                    alt={copy === 0 ? item.title : ""}
                  />

                  <span className="category-icon">
                    <Icon name={item.icon} size={25} />
                  </span>
                </div>

                <div className="category-info">
                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <Link
                    to="/contato"
                    tabIndex={copy === 1 ? -1 : 0}
                  >
                    Solicitar informações
                    <Icon name="chevron" size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Produtos;
