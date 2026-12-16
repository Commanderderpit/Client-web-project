export default function ProductCard({ products, onAddToCart, onViewDetails }) {
    return (
        <div className="card">
            <img src={products.thumbnail} alt={products.title} />
            <h3>{products.title}</h3>
            <p className="category">{products.category}</p>
            <p className="price">${products.price.toFixed(2)}</p>
            <p className="rating"> {products.rating} stars</p>

            <div className="card-buttons">
                <button onClick={() => onViewDetails(product)}>View Details</button>
                <button className="primary" onClick={() => onAddToCart(products)}>
                    Add to Cart
                </button>
            </div>
        </div>
    );
}