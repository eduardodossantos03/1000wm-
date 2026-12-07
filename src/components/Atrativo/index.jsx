   
import Icon from "../Icons/Icons";
import "./styles.css";
import { Link } from "react-router-dom";


function Atrativo() {
    return(
       <section className="final-cta">
        <div className="container final-cta-content">
          <div>
            <span>1000 WATTS • MATERIAIS ELÉTRICOS</span>

            <h2>
              Para economizar, é preciso estar com os melhores.
            </h2>
          </div>

          <Link to="/contato" className="btn-primary">
            Fale com nossa equipe 
            <Icon name="arrow" size={18} />
          </Link>
        </div>
      </section>
    
    )

}

export default Atrativo;
   
