import Hero from "../../components/Hero";
import Beneficio from "../../components/Beneficios";
import SobreNos from "../../components/SobreNos";
import Diferenciais from "../../components/Diferenciais";
import Produtos from "../../components/Produtos";
import Atrativo from "../../components/Atrativo";

function Home() {
  return (
    <>
      <Hero />
      <SobreNos />
      <Diferenciais />
      <Produtos />
      <Atrativo />
    </>
  );
}

export default Home;