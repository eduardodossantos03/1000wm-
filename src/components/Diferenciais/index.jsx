
import Icon from "../Icons/Icons";
import "../Diferenciais/styles.css";

function Diferenciais() {
  return (
    <section className="differentials section" id="diferenciais">
      <div className="container">
        <div className="section-heading light-heading">
          <span className="section-label">
            POR QUE ESCOLHER A GENTE?
          </span>

          <h2>
            Mais do que produtos, entregamos confiança.
          </h2>
        </div>

        <div className="differential-grid">
          <article>
            <div className="differential-icon">
              <Icon name="clock" />
            </div>
            <h3>Experiência</h3>
            <p>
              Mais de 10 anos de atuação no mercado de materiais elétricos.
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
  );
}

export default Diferenciais;
