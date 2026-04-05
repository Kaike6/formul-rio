import Cadastro from "./page/cadastro";
import Home from "./page/Home";
import Login from "./page/Login";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Menu from "./page/Menu";
import RecuperarSenha from "./page/RecuperarSenha";

function App() {
  return (
    <Router>
      <Menu />
      <Routes>

        {/* 🔥 ROTA INICIAL */}
        <Route path="/" element={<Navigate to="/cadastro" />} />

        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/recuperarSenha" element={<RecuperarSenha />} />

      </Routes>
    </Router>
  );
}

export default App;