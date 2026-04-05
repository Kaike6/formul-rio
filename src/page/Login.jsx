import "../style/authLogin.css";
import Form from "../components/Form";
import Label from "../components/Label";
import Input from "../components/Input";
import Button from "../components/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [senha, setSenha] = useState("");
  const [numeroTelefoneOuEmail, setNumeroTelefoneOuEmail] = useState("");
  const [erros, setErros] = useState({});

  function logar(e) {
    e.preventDefault();

    let novosErros = {};

    if (!numeroTelefoneOuEmail) novosErros.contato = true;
    if (!senha) novosErros.senha = true;

    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros);
      return;
    }

    setErros({});

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (!usuario) {
      alert("Usuário não encontrado, cadastre-se!");
      return;
    }

    if (
      usuario.numeroTelefoneOuEmail === numeroTelefoneOuEmail &&
      usuario.senha === senha
    ) {
      alert("Login realizado com sucesso!");
      navigate("/home"); // ou /home se tiver rota
    } else {
      alert("Dados incorretos!");
    }
  }

  return (
    <Form onSubmit={logar} className="login">
      <h3>Entrar no Facebook</h3>

      <Label>Número ou Email</Label>
      <Input
        type="text"
        placeholder="Digite seu número ou email"
        onChange={(e) => setNumeroTelefoneOuEmail(e.target.value)}
        className={erros.contato ? "input input-erro" : "input"}
      />

      <Label>Senha</Label>
      <Input
        type="password"
        placeholder="Digite sua senha"
        onChange={(e) => setSenha(e.target.value)}
        className={erros.senha ? "input input-erro" : "input"}
      />

      <div className="btnEntra">
        <Button type="submit">
          Entrar
        </Button>
      </div>

      <div className="btnEsqueceu">
        <Button type="button" onClick={() => navigate("/recuperarSenha")}>
          Esqueceu a senha?
        </Button>
      </div>

            <div className="btnCadastro">
        <Button type="button" onClick={() => navigate("/cadastro")}>
          Não tem uma conta? Cadastre-se
        </Button>
      </div>
    </Form>
  );
}

export default Login;