import burgerImg from '../assets/OIP.jpeg';
import wrapImg from '../assets/OIP (1).jpeg';
import friesImg from '../assets/OIP (2).jpeg';
import milkshakeImg from '../assets/OIP (3).jpeg';
import chickenFriesImg from '../assets/OIP (4).jpeg';
import pizzaImg from '../assets/OIP (5).jpeg';
import dessertImg from '../assets/OIP (6).jpeg';




import Product from "./product";
import ProductCard from '../components/ProductCard';
export default function Home( {setCart}){

    const products = [
    { id: 1, name: "burger", price: 30, image: burgerImg },
    { id: 2, name: "chicken wrap", price: 20, image: wrapImg },
    { id: 3, name: "fries", price: 10, image: friesImg },
    { id: 4, name: "milkshake", price: 15, image: milkshakeImg },
    { id: 5, name: "chicken fries", price: 20, image: chickenFriesImg },
    { id: 6, name: "pizza", price: 40, image: pizzaImg },
    { id: 7, name: "dessert", price: 25, image: dessertImg }
];

    return(
       <div className='home'>
            <h1>Our Menu</h1>

            <div className='products-grid'>
            {products.map( (product) =>(
                <ProductCard key={product.id} product={product} setCart={setCart}/> 
            ))}
            </div>
       </div>
    );
}