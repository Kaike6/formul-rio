import "../style/auth.css";
import Form from "../components/Form";
import Label from "../components/Label";
import Input from "../components/Input";
import Button from "../components/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Cadastro() {
  const navigate = useNavigate();

  const [nome, setName] = useState("");
  const [sobrenome, setSobrenome] = useState("");

  const [dia, setDia] = useState("");
  const [mes, setMes] = useState("");
  const [ano, setAno] = useState("");

  const [genero, setGenero] = useState("");
  const [numeroTelefoneOuEmail, setNumeroTelefoneOuEmail] = useState("");
  const [senha, setSenha] = useState("");

  const [erros, setErros] = useState({});

  function Cadastra(e) {
    e.preventDefault();

    let novosErros = {};

    if (!nome) novosErros.nome = true;
    if (!sobrenome) novosErros.sobrenome = true;
    if (!dia || !mes || !ano) {
      novosErros.dataNascimento = true;
    }
    if (!genero) novosErros.genero = true;
    if (!numeroTelefoneOuEmail) novosErros.contato = true;
    if (!senha) novosErros.senha = true;
    if (
      numeroTelefoneOuEmail &&
      !numeroTelefoneOuEmail.includes("@") &&
      numeroTelefoneOuEmail.length < 8
    ) {
      novosErros.contato = true;
    }
    if (
      genero &&
      genero.toLowerCase() !== "masculino" &&
      genero.toLowerCase() !== "feminino"
    ) {
      novosErros.genero = true;
    }

    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros);
      return;
    }

    const usuario = {
      nome,
      sobrenome,
      dataNascimento: `${dia}/${mes}/${ano}`,
      genero,
      numeroTelefoneOuEmail,
      senha,
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));

    alert("Usuário cadastrado com sucesso!");
    navigate("/login");
  }

  return (
    <div className="container">
      <Form onSubmit={Cadastra} className="cadastro">
        <h2>Comece a usar o Facebook</h2>

        <Label>Nome</Label>
        <div className="row">
          <Input
            type="text"
            placeholder="Nome"
            onChange={(e) => setName(e.target.value)}
            className={erros.nome ? "input input-erro" : "input"}
          />

          <Input
            type="text"
            placeholder="Sobrenome"
            onChange={(e) => setSobrenome(e.target.value)}
            className={erros.sobrenome ? "input input-erro" : "input"}
          />
        </div>

        <Label>Data de nascimento</Label>
        <div className="data-row">
          {/* DIA */}
          <select
            value={dia}
            onChange={(e) => setDia(e.target.value)}
            className={erros.dataNascimento ? "input input-erro" : "input"}
          >
            <option value="">Dia</option>
            {[...Array(31)].map((_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>

          {/* MÊS */}
          <select
            value={mes}
            onChange={(e) => setMes(e.target.value)}
            className={erros.dataNascimento ? "input input-erro" : "input"}
          >
            <option value="">Mês</option>
            <option value="Jan">Jan</option>
            <option value="Fev">Fev</option>
            <option value="Mar">Mar</option>
            <option value="Abr">Abr</option>
            <option value="Mai">Mai</option>
            <option value="Jun">Jun</option>
            <option value="Jul">Jul</option>
            <option value="Ago">Ago</option>
            <option value="Set">Set</option>
            <option value="Out">Out</option>
            <option value="Nov">Nov</option>
            <option value="Dez">Dez</option>
          </select>

          {/* ANO */}
          <select
            value={ano}
            onChange={(e) => setAno(e.target.value)}
            className={erros.dataNascimento ? "input input-erro" : "input"}
          >
            <option value="">Ano</option>
            {[...Array(50)].map((_, i) => (
              <option key={i} value={2025 - i}>
                {2025 - i}
              </option>
            ))}
          </select>
        </div>

        <Label>Gênero</Label>
        <div className="genero">
        <select
          value={genero}
          onChange={(e) => setGenero(e.target.value)}
          className={erros.genero ? "input input-erro" : "input"}
        >
          <option value="">Selecione o gênero</option>
          <option value="masculino">Masculino</option>
          <option value="feminino">Feminino</option>
          <option value="nao-binario">Não-binário</option>
          <option value="prefiro-nao-dizer">Prefiro não dizer</option>
          <option value="outro">Outros</option>
        </select>
        </div>

        <Label>Email ou telefone</Label>
        <Input
          type="text"
          placeholder="Digite seu email ou telefone"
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

        <div className="btn">
          <Button type="submit">Cadastrar</Button>
        </div>

        <div className="btn-logar">
          <Button type="button" onClick={() => navigate("/login")}>
            Já tem uma conta?
          </Button>
        </div>
      </Form>
    </div>
  );
}

export default Cadastro;