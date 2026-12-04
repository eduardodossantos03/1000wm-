import Header from "./components/Header/index.jsx";
import SobreNos from "./components/SobreNos/index.jsx";
import Produtos from "./components/Produtos/index.jsx";
import Fornecedores from "./components/Fornecedores/index.jsx";
import Contatos from "./components/Contatos/index.jsx";
import Footer from "./components/Footer/index.jsx";
import Diferenciais from "./components/Diferenciais/index.jsx";
import Hero from "./components/Hero/index.jsx";
import Beneficio from "./components/Beneficios/index.jsx";
import Atrativo from "./components/Atrativo/index.jsx";

import "./App.css";

function App() {
  return (
    <>
      {/* Header */}
      <Header />

      {/* main */}
      <main>
      
        {/* HERO */}
        <Hero />

        {/* COMPONENTE SOBRE */}
        <SobreNos />

        {/* BENEFÍCIOS */}
        <Beneficio />

        {/* COMPONENTE PRODUTOS */}
        <Produtos />

        {/* DIFERENCIAIS */}
        <Diferenciais/>

        {/* COMPONENTE FORNECEDORES */}
        <Fornecedores />

        {/* COMPONENTE FORNECEDORES */}
        <Atrativo />        

        {/* COMPONENTE CONTATOS */}
        <Contatos />
 
      </main>

      {/* COMPONENTE FOOTER */}
      <Footer />
    </>
  );
}

export default App;