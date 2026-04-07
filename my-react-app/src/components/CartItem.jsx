export default function CartItem( {item}){

    return(
        <div>
            <h2>{item.name}</h2>
            <p>£{item.price}</p>
        </div>
    )
}