import Hero from "../../components/Hero";
import Beneficio from "../../components/Beneficios";
import SobreNos from "../../components/SobreNos";
import Diferenciais from "../../components/Diferenciais";
import Produtos from "../../components/Produtos";
import Fornecedores from "../../components/Fornecedores";
import Atrativo from "../../components/Atrativo";

function Home() {
  return (
    <>
      <Hero />
      <SobreNos />
      <Diferenciais />
      <Produtos />
      <Beneficio />
      <Fornecedores />
      <Atrativo />
    </>
  );
}

export default Home;