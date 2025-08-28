import { Routes, Route } from "react-router-dom";
import Inicio from "./Pages/Inicio";
import Sobremim from "./Pages/sobreMim";
import Projetos from "./Pages/Projetos";
import NotFound from "./Pages/NaoEncontrado";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/sobremim" element={<Sobremim />} />
      <Route path="/projetos" element={<Projetos />} />
      

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}