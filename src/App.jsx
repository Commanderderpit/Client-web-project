import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";

function App() {
  const [products, setProducts] = useState([]);       
  const [loading, setLoading] = useState(true);       
  const [error, setError] = useState(null);           
  const [search, setSearch] = useState("");           
  const [selectedProduct, setSelectedProduct] = useState(null); 
  const [cart, setCart] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) throw new Error("Falied to get products");
        const data = await repsonse.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  function increaseQuantity(id){
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decreaseQuantity(id){
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
  .filter((item) => item.quantity > 0)
  );
  }

  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  }

  const filteredProducts = products.filter((product) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <h1>My Store</h1>
        <span className="cart-badge">🛒 {totalItems} items</span>
      </header>

        <main>
          <SearchBar search={search} onSearchChange={setSearch} />

          {loading && <p className="message">Loading products...</p>}
          {error && <p className="message error">Error : {error}</p>}
          {!loading && !error && (
            <ProductList
            products={filteredProducts}
            onAddToCart={addToCart}
            onViewDetails={setSelectedProduct}
            />
          )}


          <aside className="cart-section">
            <Cart
              cart={cart}
              onIncreaseQuantity={increaseQuantity}
              onDecreaseQuantity={decreaseQuantity}
              onRemoveFromCart={removeFromCart}
            />
          </aside>
        </main>

        {selectedProduct && (
          <ProductDetails
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={addToCart}
            />
        )}
      </div>
  );
}
