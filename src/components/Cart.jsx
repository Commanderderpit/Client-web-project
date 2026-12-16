import CartItem from "./CartItem";

export default function Cart({
    cart,
    totalItems,
    subtotal,
    onIncrease,
    onDecrease,
    onRemove,
}) {
    return (
        <div className="cart">
            <h2>Your Cart</h2>
            {cart.length === 0 ? (
        <p className="message">Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
              onRemove={onRemove}
            />
          ))}
          <hr />
          <p>Total items: <strong>{totalItems}</strong></p>
          <p>Subtotal: <strong>${subtotal.toFixed(2)}</strong></p>
        </>
      )}
    </div>
    );
}