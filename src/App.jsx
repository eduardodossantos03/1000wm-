
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  useLocation,
} from "react-router-dom";

import { AnimatePresence, motion } from "framer-motion";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Fornecedores from "./pages/Fornecedores";


import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contatos";

import "./App.css";

function TransicaoPagina() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{
          duration: 0.35,
          ease: "easeInOut",
        }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
}

function Layout() {
  return (
    <>
      <Header />

      <main>
        <TransicaoPagina />
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="/fornecedores" element={<Fornecedores />} />
          <Route path="contato" element={<Contato />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
