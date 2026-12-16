import ProductCard from "./ProductCard";

export default function ProductList({ products, onAddToCart, onViewDetails }) {
    if (products.length === 0) {
        return <p className="message">No products found.</p>;
    }

    return (
        <div className="product-grid">
            {products.map((product) => (
            <productCard 
        key={product.id}
        product={product}
    onAddToCart={onAddToCart}
    onViewDetails={onViewDetails}
/>        
))}
        </div>
    );
}