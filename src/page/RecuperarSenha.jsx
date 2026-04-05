import "../style/RecuperarSenha.css";
import Input from "../components/Input";
import Button from "../components/Button";
import Form from "../components/Form";
import Label from "../components/Label";
import { useNavigate } from "react-router-dom";


function RecuperarSenha() {
    const navigate = useNavigate();
     navigate("/login");
    return (
        <Form className="recuperarSenha">
            <Label>Digite seu email ou número de telefone para recuperar sua senha</Label>
            <Input type="text" name="emailOuTelefone" placeholder="Email ou Telefone" />
            <Button type="submit">Enviar</Button>
            <div className="btn-voltar">
            <Button type="button" onClick={() => navigate("/recuperarSenha")}>Voltar</Button>
            </div>
        </Form>
    )
}
export default RecuperarSenha;