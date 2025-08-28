import { BrowserRouter } from "react-router-dom";
import MenuLink from "./components/MenuLink";
import AppRoutes from "./Routes";
import Footer from "./components/Footer";
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App"> {/* unificado para A maiúsculo */}
        <header className="app-header">
          <MenuLink to="/" className="link">Início</MenuLink>
          <MenuLink to="/sobremim" className="link">Sobre mim</MenuLink>
          <MenuLink to="/projetos" className="link">Projetos</MenuLink>
        </header>

        <main className="conteudo">
          <AppRoutes />
        </main>

        <Footer /> {/* Footer sempre no final */}
      </div>
    </BrowserRouter>
  );
}

export default App;