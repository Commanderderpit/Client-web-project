export default function ProductCard({ products, onClose, onAddToCart, onViewDetails }) {

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>X</button>
                <img src={products.thumbnail} alt={products.title} />
                <h2>{products.title}</h2>
                <p>{products.description}</p>
                <p className="price">${products.price.toFixed(2)}</p>
                <p className="rating">{products.rating} stars</p>
                <button className="primary" onClick={() => onAddToCart(products)}>
                    Add to Cart
                </button>
            </div>
        </div>
    );
}