import { Routes, Route } from "react-router"

import Navbar from "./components/navbar";
import Home from "./pages/home";
import Cart from "./pages/cart";
import { useState } from "react";

export default function App(){

    const [cart, setCart] = useState([]);

    return(
        <div>
            <Navbar cartCount={cart.length}/>
            <Routes>
                <Route path="/" element={<Home setCart={setCart}/>} />
                <Route path="/cart" element={<Cart cart={cart} setCart={setCart}/>} />
            </Routes>
        </div>
    )
}