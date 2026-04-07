import { Link } from "react-router";
import "./Navbar.css";

export default function Navbar({ cartCount = 0 }){
    return(
        <nav className="navbar">
            <h1 className="logo">CraveCart</h1>
        
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/product">Product</Link>
                <Link to="/cart">Cart ({cartCount}) </Link>
            </div>

        </nav>
    );
}