export default function ProductCard( {product, setCart}){

    const handleAddToCart = () => {
        setCart(prevCart => {
            const existingItem = prevCart.find(
                item => item.id === product.id
            );

            if (existingItem) {
                //increasing the quantity instead of duplicating
                return prevCart.map( item => 
                    item.id === product.id
                        ? {...item, quantity: item.quantity + 1}
                        : item
                );
            }else {
                // adding new item with quantyti one
                return [...prevCart, {...product, quantity: 1}];
            }
        });
    };

    return(
        <div className="product-card">
            <img src={product.image} alt={product.name} />
            <h2>{product.name}</h2>
            <p>£{product.price}</p>
            <button onClick={handleAddToCart} >
                Add to Cart
            </button>
        </div>
    );

}