import "./Cart.css";

export default function Cart({ cart, setCart }) {

    const increaseQty = (id) => {
        setCart(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decreaseQty = (id) => {
        setCart(prev =>
            prev
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    };

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return(
        <div className="cart-page">
            <h1>Your Cart 🛒</h1>

            {cart.length === 0 ? (
                <p className="empty">Your cart is empty</p>
            ) : (
                <>
                    <div className="cart-container">

                        <div className="cart-items">
                            {cart.map((item) => (
                                <div key={item.id} className="cart-item">
                                    
                                    <img src={item.image} alt={item.name} />

                                    <div className="item-info">
                                        <h2>{item.name}</h2>
                                        <p>£{item.price}</p>
                                    </div>

                                    {/* ✅ FIXED: quantity INSIDE map */}
                                    <div className="quantity">
                                        <button onClick={() => decreaseQty(item.id)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => increaseQty(item.id)}>+</button>
                                    </div>

                                </div>
                            ))}
                        </div>

                        {/* RIGHT SIDE */}
                        <div className="cart-summary">
                            <h2>Total: £{total}</h2>

                            <button className="checkout-btn">
                                Checkout
                            </button>

                            <button 
                                className="clear-btn"
                                onClick={() => setCart([])}
                            >
                                Clear Cart
                            </button>
                        </div>

                    </div>
                </>
            )}
        </div>
    );
}