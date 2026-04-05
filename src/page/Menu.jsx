import "../style/menu.css";
import {Link} from "react-router-dom";  
function Menu() {
    return(
        <div className="menu">
            <Link to="/cadastro">voltar</Link>
            
        </div>
    )
}
export default Menu;
