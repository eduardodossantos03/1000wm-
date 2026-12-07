
import { useState } from "react";
import emailjs from "@emailjs/browser";

import Icon from "../Icons/Icons";
import "./styles.css";

const phone = "5511997246058";
const email = "eduardo.santos@1000wm.com.br";

// Configurações do EmailJS
const SERVICE_ID = "service_z6mhn1n";
const TEMPLATE_ID = "template_xpesf8f";
const PUBLIC_KEY = "oWP0ehb2gZGA-OugE";

function Contatos() {
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const templateParams = {
      nome: data.get("name"),
      email: data.get("email"),
      telefone: data.get("telephone"),
      mensagem: data.get("message"),
    };

    try {
      setEnviando(true);
      setStatus("");

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        { publicKey: PUBLIC_KEY }
      );

      setStatus("Mensagem enviada com sucesso! Em breve entraremos em contato.");
      form.reset();
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
      setStatus("Não foi possível enviar sua mensagem. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="contact section" id="contato">
      <div className="container contact-grid">
        <div className="contact-content">
          <span className="section-label">FALE CONOSCO</span>

          <h2>Vamos encontrar a solução ideal para você?</h2>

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
              <small>E-ail</small>
              <p>Contato@1000wm.com.br</p>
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

          <p>Preencha os campos e fale com nossa equipe.</p>

          <label htmlFor="name">Nome completo</label>
          <input
            id="name"
            name="name"
            placeholder="Seu nome"
            required
          />

          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="seuemail@exemplo.com"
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

          <button
            className="btn-primary form-button"
            type="submit"
            disabled={enviando}
          >
            {enviando ? "Enviando..." : "Enviar mensagem"}
            {!enviando && <Icon name="arrow" size={18} />}
          </button>

          {status && (
            <small className="form-note" role="status">
              {status}
            </small>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contatos;
