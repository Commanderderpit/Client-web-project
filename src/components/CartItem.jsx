export default function CartItem({ item, onIncrease, onDecrease, onRemove }) {
    return (
        <div className="cart-item">
            <img src={item.thumbnail} alt={item.title}/>
            <div className="cart-item-info">
                <h4>{item.title}</h4>
                <p>${item.price.toFixed(2)}</p>

                <div className="quantity">
                    <button onClick={() => onDecrease(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onIncrease(item.id)}>+</button>
                </div>

                <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
                <button className="remove" onClick={() => onRemove(item.id)}>Remove</button>
            </div>   
        </div>
    );
}